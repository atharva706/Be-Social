import { Response } from "express";
import getZernio from "../config/Zernio.js";
import { AuthRequest } from "../middlewares/authMiddleware.js";
import { getPrimaryClientUrl } from "../utils/authUtils.js";
import {
    ensureUserZernioProfile,
    SUPPORTED_OAUTH_PLATFORMS,
    syncUserZernioAccounts,
} from "../services/zernioProfileService.js";

// Generate OAuth authorization URL
// GET /api/oauth/:platform/url

export const generateAuthUrl = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const rawPlatform = String(req.params.platform || "").toLowerCase().trim();
        if (!SUPPORTED_OAUTH_PLATFORMS.includes(rawPlatform as any)) {
            res.status(400).json({ message: `Unsupported platform: ${rawPlatform}` });
            return;
        }

        const profileId = await ensureUserZernioProfile(req.user, {
            verifyOnZernio: true,
        });

        const origin = (req.headers.origin || getPrimaryClientUrl()).replace(/\/+$/, "");
        const redirectUrl = `${origin}/accounts`;

        const zernio = getZernio();
        const result = await zernio.connect.getConnectUrl({
            path: { platform: rawPlatform as any },
            query: {
                profileId,
                redirectUrl: redirectUrl,
            },
        });

        if ((result as any)?.error) {
            const errObj = (result as any).error;
            throw new Error(
                errObj?.error || errObj?.message || "Failed to generate OAuth URL"
            );
        }

        const data = result.data as any;
        const authUrl = data?.authUrl;

        if (!authUrl) {
            throw new Error(`Zernio returned no authUrl. Full response: ${JSON.stringify(data)}`);
        }

        res.json({ url: authUrl });
    } catch (error: any) {
        res.status(500).json({ message: error?.message || "Server error" });
    }
};

// Sync connected accounts from Zernio into MongoDB
// GET /api/oauth/sync

export const syncAccounts = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const syncedAccounts = await syncUserZernioAccounts(req.user);
        res.json(syncedAccounts);
    } catch (error: any) {
        res.status(500).json({ message: error?.message || "Server error" });
    }
};
