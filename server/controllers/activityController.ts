import {Response} from "express";
import { AuthRequest } from "../middlewares/authMiddleware.js";
import { ActivityLog } from "../models/ActivityLog.js";
import { syncUserDuePosts } from "../services/schedulerService.js";

// get all activity
//GET /api/activity

export const getActivity = async (req: AuthRequest , res : Response): Promise<void> => {
    try {
        try {
            await syncUserDuePosts(req.user._id);
        } catch (syncError: any) {
            console.warn("syncUserDuePosts error during getActivity:", syncError?.message || syncError);
        }

        const activity = await ActivityLog.find({user: req.user._id}).sort({createdAt: -1}).limit(10).populate("relatedPost" , "content");
        res.json(activity)
    } catch (error : any) {
        res.status(500).json({message : error?.message || "Server error"});
    }
}