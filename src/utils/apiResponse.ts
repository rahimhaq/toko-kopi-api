import { type Response } from 'express';
interface PaginationMeta { total: number; page: number; limit: number; totalPages: number; }
export const sendSuccess = <T>(res: Response, data: T, message = 'Success', statusCode = 200, meta?: PaginationMeta) => res.status(statusCode).json({ success: true, message, data, meta });
export const sendError = (res: Response, message = 'An error occurred', statusCode = 500, errors: any = null) => res.status(statusCode).json({ success: false, message, errors });