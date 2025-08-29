// Rute untuk endpoint Order.
// =================================================================
import { Router } from 'express';
import { authenticate, isAdmin } from '../../middlewares/auth.middleware';
import { validate } from '../../middlewares/validator.middleware';
import { create, getMy, getAll, getAllGrouped, getByUserId } from './order.controller';
import { createOrderSchema } from './order.schema';


const router = Router();

// All routes in this file require authentication
router.use(authenticate);

router.post('/', validate(createOrderSchema), create);
router.get('/my-orders', getMy);
router.get('/all', isAdmin, getAll);
router.get('/all/grouped', isAdmin, getAllGrouped);
router.get('/by-user/:userId', isAdmin, getByUserId);

export default router;