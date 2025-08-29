// Controller untuk handle request/response User.
// =================================================================
import { type Response, type NextFunction } from 'express';
import { type AuthRequest } from '../../middlewares/auth.middleware';
import * as userService from './user.service';
import { sendSuccess, sendError } from '../../utils/apiResponse';

export const transfer = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
        const result = await userService.transferPoints(req.user!.id, req.body.recipientEmail, req.body.amount);
        sendSuccess(res, result, 'Points transferred');
    } catch (error) {
        next(error);
    }
};

export const uploadProfilePicture = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
        if (!req.file) return sendError(res, 'No file uploaded.', 400);
        const filePath = `/${req.file.path.replace(/\\/g, '/')}`;
        const user = await userService.updateUserProfilePicture(req.user!.id, filePath);
        sendSuccess(res, { profilePicture: user.profilePicture }, 'Profile picture updated');
    } catch (error) {
        next(error);
    }
};

export const getProfile = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
        const profile = await userService.getMyProfile(req.user!.id);
        sendSuccess(res, profile, 'Profile retrieved');
    } catch (error) {
        next(error);
    }
};