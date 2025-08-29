// Controller untuk handle request/response Order.
// =================================================================
import { type Response, type NextFunction } from 'express';
import { type AuthRequest } from '../../middlewares/auth.middleware';
import * as orderService from './order.service';
import { sendSuccess } from '../../utils/apiResponse';

export const create = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
        const order = await orderService.createOrder(req.user!.id, req.body.items);
        sendSuccess(res, order, 'Order created', 201);
    } catch (error) {
        next(error);
    }
};

export const getMy = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
        const orders = await orderService.getMyOrders(req.user!.id);
        sendSuccess(res, orders, 'Your orders retrieved');
    } catch (error) {
        next(error);
    }
};

export const getAll = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
        const orders = await orderService.getAllOrders();
        sendSuccess(res, orders, 'All orders retrieved');
    } catch (error) {
        next(error);
    }
};

export const getAllGrouped = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
        const orders = await orderService.getOrdersGroupedByUser();
        sendSuccess(res, orders, 'All orders retrieved and grouped by user');
    } catch (error) {
        next(error);
    }
};

export const getByUserId = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
        const { userId } = req.params; // Ambil userId dari parameter URL
        const orders = await orderService.getOrdersByUserId(userId);
        if (orders.length === 0) {
            return sendSuccess(res, [], 'No orders found for this user.');
        }
        sendSuccess(res, orders, `Orders for user ${userId} retrieved successfully`);
    } catch (error) {
        next(error);
    }
};