// Controller untuk handle request/response Produk.
// =================================================================
import { type Request, type Response, type NextFunction } from 'express';
import * as productService from './product.service';
import { sendSuccess, sendError } from '../../utils/apiResponse';

export const create = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const imageUrl = req.file ? `/${req.file.path.replace(/\\/g, '/')}` : undefined;
        const product = await productService.createProduct(req.body, imageUrl);
        sendSuccess(res, product, 'Product created', 201);
    } catch (error) {
        next(error);
    }
};

export const update = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const imageUrl = req.file ? `/${req.file.path.replace(/\\/g, '/')}` : undefined;
        const product = await productService.updateProduct(req.params.id, req.body, imageUrl);
        sendSuccess(res, product, 'Product updated');
    } catch (error) {
        next(error);
    }
};

export const getAll = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { products, total, page, limit } = await productService.getAllProducts(req.query);
        const meta = { total, page, limit, totalPages: Math.ceil(total / limit) };
        sendSuccess(res, products, 'Products retrieved', 200, meta);
    } catch (error) {
        next(error);
    }
};

export const getById = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const product = await productService.getProductById(req.params.id);
        if (!product) return sendError(res, 'Product not found', 404);
        sendSuccess(res, product, 'Product retrieved');
    } catch (error) {
        next(error);
    }
};

export const softDelete = async (req: Request, res: Response, next: NextFunction) => {
    try {
        await productService.softDeleteProduct(req.params.id);
        sendSuccess(res, null, 'Product soft deleted');
    } catch (error) {
        next(error);
    }
};

export const restore = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const product = await productService.restoreProduct(req.params.id);
        sendSuccess(res, product, 'Product restored');
    } catch (error) {
        next(error);
    }
};