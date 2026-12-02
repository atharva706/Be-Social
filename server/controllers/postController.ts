
import { Response } from "express";
import { AuthRequest } from "../middlewares/authMiddleware.js";
import { GoogleGenAI } from "@google/genai";
import { cloudinary } from "../config/cloudinary.js";
import getZernio from "../config/Zernio.js";
import { Generation } from "../models/Generation.js";
import { Post } from "../models/Post.js";
import {
    buildZernioPostBody,
    extractZernioFailureMessage,
    findConnectedZernioAccounts,
    recordPublishedActivity,
    syncUserDuePosts,
} from "../services/schedulerService.js";

const ZERNIO_MEDIA_TYPES = new Set([
    "image/jpeg",
    "image/jpg",
    "image/png",
    "image/webp",
    "image/gif",
    "video/mp4",
    "video/mpeg",
    "video/quicktime",
    "video/avi",
    "video/x-msvideo",
    "video/webm",
    "video/x-m4v",
]);

const normalizeMediaContentType = (mimetype: string): string => {
    const lower = (mimetype || "").toLowerCase().trim();
    if (lower === "image/jfif" || lower === "image/pjpeg") return "image/jpeg";
    return lower;
};

interface MediaUploadInput {
    buffer: Buffer;
    mimetype: string;
    originalname?: string;
    size?: number;
}

const uploadToCloudinary = async (
    buffer: Buffer,
    folder = "social-scheduler"
): Promise<{ mediaUrl: string; mediaType: "image" | "video" }> => {
    const result = await new Promise<any>((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
            { resource_type: "auto", folder },
            (error, result) => {
                if (error) reject(error);
                else resolve(result);
            }
        );
        stream.end(buffer);
    });

    return {
        mediaUrl: result.secure_url,
        mediaType: result.resource_type === "video" ? "video" : "image",
    };
};

const uploadToZernio = async (file: MediaUploadInput): Promise<{ mediaUrl: string; mediaType: "image" | "video" }> => {
    const contentType = normalizeMediaContentType(file.mimetype);
    if (!ZERNIO_MEDIA_TYPES.has(contentType)) {
        throw new Error(`Unsupported media format: ${file.mimetype}`);
    }

    const isVideo = contentType.startsWith("video/");
    const safeName = (file.originalname || (isVideo ? "upload.mp4" : "upload.jpg")).replace(/[^a-zA-Z0-9._-]/g, "_");

    const zernio = getZernio();
    const presignRes = await zernio.media.getMediaPresignedUrl({
        body: {
            filename: safeName,
            contentType: contentType as any,
            size: file.size ?? file.buffer.length,
        },
    });

    if (presignRes.error || !presignRes.data?.uploadUrl || !presignRes.data?.publicUrl) {
        const errDetail = (presignRes.error as any)?.error || (presignRes.error as any)?.message || "Failed to get media upload URL";
        throw new Error(errDetail);
    }

    const putRes = await fetch(presignRes.data.uploadUrl, {
        method: "PUT",
        headers: {
            "Content-Type": contentType,
        },
        body: new Uint8Array(file.buffer),
    });

    if (!putRes.ok) {
        throw new Error(`Media upload failed with status ${putRes.status}`);
    }

    return {
        mediaUrl: presignRes.data.publicUrl,
        mediaType: isVideo ? "video" : "image",
    };
};

const uploadMediaFile = async (
    file: MediaUploadInput,
    folder = "social-scheduler"
): Promise<{ mediaUrl: string; mediaType: "image" | "video" }> => {
    const hasCloudinary =
        Boolean(process.env.CLOUDINARY_CLOUD_NAME) &&
        Boolean(process.env.CLOUDINARY_API_KEY) &&
        Boolean(process.env.CLOUDINARY_API_SECRET || process.env.CLOUDINARY_API_SECRETE);

    if (hasCloudinary) {
        try {
            return await uploadToCloudinary(file.buffer, folder);
        } catch (err: any) {
            console.warn("Cloudinary upload failed, falling back to Zernio media storage:", err?.message || err);
        }
    }

    return await uploadToZernio(file);
};

const GEMINI_TEXT_MODELS = [
    "gemini-3.5-flash-lite",
    "gemini-3.1-flash-lite",
    "gemini-3-flash-preview",
];

const generatePostText = async (
    ai: GoogleGenAI,
    prompt: string,
    tone: string
): Promise<{ content: string; imagePrompt: string }> => {
    const contents = `Generate a social media post based on this prompt: "${prompt}".
Tone: ${tone}. Include relevant hashtags. Format the response as JSON with "content" and "imagePrompt" fields.
The "imagePrompt" should be a highly descriptive prompt for an image generator that complements the post.`;

    let lastError: unknown;
    for (const model of GEMINI_TEXT_MODELS) {
        try {
            const textResponse = await ai.models.generateContent({
                model,
                contents,
                config: {
                    responseMimeType: "application/json",
                    httpOptions: { timeout: 12000 },
                },
            });

            const rawText = textResponse.text || "";
            if (!rawText.trim()) continue;

            try {
                const jsonMatch = rawText.match(/\{[\s\S]*\}/);
                const data = jsonMatch ? JSON.parse(jsonMatch[0]) : JSON.parse(rawText);
                return {
                    content: data.content || rawText,
                    imagePrompt: data.imagePrompt || prompt,
                };
            } catch {
                return { content: rawText, imagePrompt: prompt };
            }
        } catch (error: any) {
            lastError = error;
            console.warn(`Gemini model ${model} failed, trying next fallback:`, error?.message || error);
        }
    }

    throw lastError || new Error("All Gemini text models failed");
};

const CLOUDFLARE_IMAGE_MODELS = [
    "@cf/black-forest-labs/flux-1-schnell",
    "@cf/black-forest-labs/flux-2-klein-4b",
    "@cf/leonardo/lucid-origin",
];

const GEMINI_IMAGE_MODELS = [
    "gemini-3.1-flash-lite-image",
    "gemini-3.1-flash-image",
    "gemini-2.5-flash-image",
];

const generateCloudflareImage = async (
    accountId: string,
    apiToken: string,
    imagePrompt: string
): Promise<{ buffer: Buffer; mimetype: string }> => {
    let lastError: unknown;
    for (const model of CLOUDFLARE_IMAGE_MODELS) {
        try {
            const response = await fetch(
                `https://api.cloudflare.com/client/v4/accounts/${accountId}/ai/run/${model}`,
                {
                    method: "POST",
                    headers: {
                        Authorization: `Bearer ${apiToken}`,
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({ prompt: imagePrompt }),
                    signal: AbortSignal.timeout(25000),
                }
            );

            const contentType = (response.headers.get("content-type") || "").toLowerCase();
            if (!response.ok) {
                const errText = await response.text();
                throw new Error(`Cloudflare ${model} returned ${response.status}: ${errText}`);
            }

            if (contentType.includes("application/json")) {
                const data = (await response.json()) as {
                    success?: boolean;
                    result?: { image?: string };
                    errors?: Array<{ message?: string }>;
                };
                if (!data?.result?.image) {
                    const errMsg = data?.errors?.[0]?.message || JSON.stringify(data);
                    throw new Error(`Cloudflare ${model} did not return image data: ${errMsg}`);
                }
                return {
                    buffer: Buffer.from(data.result.image, "base64"),
                    mimetype: "image/jpeg",
                };
            }

            const buffer = Buffer.from(await response.arrayBuffer());
            if (!buffer.length) {
                throw new Error(`Cloudflare ${model} returned an empty image`);
            }
            return {
                buffer,
                mimetype: contentType.startsWith("image/") ? contentType.split(";")[0] : "image/png",
            };
        } catch (error: any) {
            lastError = error;
            console.warn(`Cloudflare image model ${model} failed, trying next fallback:`, error?.message || error);
        }
    }

    throw lastError || new Error("All Cloudflare image models failed");
};

const generateGeminiImage = async (
    ai: GoogleGenAI,
    imagePrompt: string
): Promise<{ buffer: Buffer; mimetype: string }> => {
    let lastError: unknown;
    for (const model of GEMINI_IMAGE_MODELS) {
        try {
            const response = await ai.models.generateContent({
                model,
                contents: imagePrompt,
                config: {
                    responseModalities: ["IMAGE"],
                    httpOptions: { timeout: 25000 },
                },
            });

            const parts = response.candidates?.[0]?.content?.parts || [];
            const imgPart = parts.find((part) => part.inlineData?.data);
            if (!imgPart?.inlineData?.data) {
                throw new Error(`Model ${model} did not return image data`);
            }

            return {
                buffer: Buffer.from(imgPart.inlineData.data, "base64"),
                mimetype: imgPart.inlineData.mimeType || "image/png",
            };
        } catch (error: any) {
            lastError = error;
            console.warn(`Gemini image model ${model} failed, trying next fallback:`, error?.message || error);
        }
    }

    throw lastError || new Error("All Gemini image models failed");
};

const generatePostImage = async (
    ai: GoogleGenAI,
    imagePrompt: string
): Promise<{ buffer: Buffer; mimetype: string }> => {
    const cfAccountId = process.env.CLOUDFLARE_ACCOUNT_ID?.trim();
    const cfApiToken = process.env.CLOUDFLARE_API_TOKEN?.trim();

    if (cfAccountId && cfApiToken) {
        try {
            return await generateCloudflareImage(cfAccountId, cfApiToken, imagePrompt);
        } catch (error: any) {
            console.warn("Cloudflare image generation failed, falling back to Gemini:", error?.message || error);
        }
    }

    return await generateGeminiImage(ai, imagePrompt);
};

const formatImageErrorMessage = (error: any): string => {
    const raw = String(error?.message || error || "");
    if (raw.includes("429") || raw.includes("RESOURCE_EXHAUSTED") || raw.includes("quota")) {
        return "Gemini image quota exceeded (enable billing on your Google AI project for image generation).";
    }
    return raw || "Image generation failed.";
};

// Generate post
// POST /api/posts/generate
export const generatePost = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { prompt, tone, generateImage } = req.body;

        if (!prompt || !String(prompt).trim()) {
            res.status(400).json({ message: "Prompt is required" });
            return;
        }

        const apiKey = process.env.GEMINI_API_KEY;

        if (!apiKey) {
            res.status(400).json({ message: 'Gemini api key is missing please add it to your server/.env file' });
            return;
        }

        const ai = new GoogleGenAI({ apiKey, apiVersion: "v1beta" });

        const { content, imagePrompt } = await generatePostText(ai, String(prompt), String(tone || "Professional"));

        if (!content || !content.trim()) {
            res.status(502).json({ message: "Failed to generate post content" });
            return;
        }

        let mediaUrl = "";
        let imageError = "";
        if (generateImage) {
            try {
                const { buffer, mimetype } = await generatePostImage(ai, imagePrompt);
                const ext = mimetype.split("/")[1]?.replace(/[^a-z0-9]/gi, "") || "png";
                const uploaded = await uploadMediaFile(
                    {
                        buffer,
                        mimetype,
                        originalname: `ai-generation.${ext}`,
                        size: buffer.length,
                    },
                    "ai-generations"
                );
                mediaUrl = uploaded.mediaUrl;
            } catch (error: any) {
                imageError = formatImageErrorMessage(error);
                console.error("Image generation failed:", error?.response?.data || error?.message || error);
            }
        }

        // save generation to db
        const generations = await Generation.create({
            user: req.user._id,
            prompt,
            content,
            mediaUrl,
            mediaType: mediaUrl ? "image" : undefined,
            tone
        })

        res.json(imageError ? { ...generations.toObject(), imageError } : generations)


    }
    catch (error: any) {
        res.status(500).json({ message: error?.message || "Server error" })
    }
}




// get generations
// GET /api/posts/generations
export const getGenerations = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const generations = await Generation.find({ user: req.user._id }).sort({ createdAt: -1 })
        res.json(generations)
    } catch (error: any) {
        res.status(500).json({ message: error?.message || "Server error" })
    }
}

// get post
// GET /api/posts
export const getPosts = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        try {
            await syncUserDuePosts(req.user._id);
        } catch (syncError: any) {
            console.warn("syncUserDuePosts error during getPosts:", syncError?.message || syncError);
        }

        const post = await Post.find({ user: req.user._id }).sort({ scheduledFor: 1 })
        res.json(post)
    } catch (error: any) {
        console.error("getPosts error:", error.message, error.stack);
        res.status(500).json({ message: error?.message || "Server error" });
    }
}

// schedule post
// POST /api/posts
export const schedulePosts = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { content, platforms, scheduledFor, status } = req.body;

        // parse platforms if it comes as a stringified array from FormData
        let parsedPlatform = platforms;

        if (typeof platforms === "string") {
            try {
                parsedPlatform = JSON.parse(platforms);
            } catch (e) {
                parsedPlatform = platforms.split(",").map((p: string) => p.trim()).filter(Boolean);
            }
        }

        if (!content || !String(content).trim()) {
            res.status(400).json({ message: "Post content is required" });
            return;
        }
        if (!Array.isArray(parsedPlatform) || parsedPlatform.length === 0) {
            res.status(400).json({ message: "Select at least one platform" });
            return;
        }
        const scheduledDate = new Date(scheduledFor);
        if (!scheduledFor || isNaN(scheduledDate.getTime())) {
            res.status(400).json({ message: "Valid scheduled date and time are required" });
            return;
        }

        let mediaUrl: string | undefined = req.body.mediaUrl || undefined;
        let mediaType: "image" | "video" | undefined = req.body.mediaType || undefined;

        if (req.file) {
            const uploaded = await uploadMediaFile(req.file);
            mediaUrl = uploaded.mediaUrl;
            mediaType = uploaded.mediaType;
        }

        let finalStatus = status || "scheduled";
        let zernioPostId: string | undefined;
        let publishedPlatforms: string[] = [];

        if (finalStatus === "scheduled") {
            const accounts = await findConnectedZernioAccounts(req.user._id, parsedPlatform);

            if (accounts.length > 0) {
                const payload = buildZernioPostBody({
                    content,
                    accounts,
                    mediaUrl,
                    mediaType,
                    scheduledFor: scheduledDate,
                });

                const zernio = getZernio();
                const response = await zernio.posts.createPost({
                    body: payload as any,
                });

                if ((response as any).error) {
                    const errMsg = extractZernioFailureMessage(response);
                    res.status(502).json({ message: `Zernio scheduling failed: ${errMsg}` });
                    return;
                }

                const remotePost = (response.data as any)?.post || response.data;
                zernioPostId = remotePost?._id || remotePost?.id;

                if (remotePost?.status === "failed") {
                    const errMsg = extractZernioFailureMessage(
                        response.data,
                        extractZernioFailureMessage(remotePost)
                    );
                    res.status(502).json({ message: `Zernio publishing failed: ${errMsg}` });
                    return;
                }

                if (remotePost?.status === "published" || remotePost?.status === "partial") {
                    finalStatus = "published";
                    publishedPlatforms = accounts.map((a) => a.platform);
                }
            }
        }

        const post = await Post.create({
            user: req.user._id,
            content,
            platforms: parsedPlatform,
            mediaUrl,
            mediaType,
            scheduledFor: scheduledDate,
            status: finalStatus,
            zernioPostId,
        });

        if (finalStatus === "published") {
            await recordPublishedActivity(
                req.user._id,
                post._id,
                publishedPlatforms.length > 0 ? publishedPlatforms : parsedPlatform
            );
        }

        res.status(201).json(post);
    } catch (error: any) {
        console.error("schedulePosts error:", error?.message || error, error?.stack);
        res.status(500).json({ message: error?.message || "Server error" });
    }
}

