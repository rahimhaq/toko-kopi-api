// File untuk menggabungkan semua router menjadi satu.
// =================================================================
import { Router } from 'express';
import authRouter from './auth/auth.routes';
import productRouter from './products/product.routes';
import orderRouter from './orders/order.routes';
import userRouter from './users/user.routes';
const mainRouter = Router();
mainRouter.use('/auth', authRouter);
mainRouter.use('/products', productRouter);
mainRouter.use('/orders', orderRouter);
mainRouter.use('/users', userRouter);
export default mainRouter;