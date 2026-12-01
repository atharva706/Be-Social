import multer from "multer";

const storage = multer.memoryStorage();

// Vercel Serverless Functions enforce a 4.5 MB request body limit
const maxFileSizeBytes = process.env.VERCEL
    ? Math.floor(4.5 * 1024 * 1024)
    : 25 * 1024 * 1024;

export const upload = multer({
    storage,
    limits: {
        fileSize: maxFileSizeBytes,
    },
});