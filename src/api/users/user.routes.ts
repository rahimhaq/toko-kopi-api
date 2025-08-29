// Rute untuk endpoint User.
// =================================================================
import { Router } from 'express';
import { authenticate } from '../../middlewares/auth.middleware';
import { validate } from '../../middlewares/validator.middleware';
import { getProfile, transfer, uploadProfilePicture } from './user.controller';
import { transferPointsSchema } from './user.schema';
import { uploadProfile } from '../../config/multer';

const router = Router();

// All routes in this file require authentication
router.use(authenticate);

router.get('/profile', getProfile);
router.post('/points/transfer', validate(transferPointsSchema), transfer);
router.post('/profile/upload', uploadProfile.single('profile'), uploadProfilePicture);

export default router;