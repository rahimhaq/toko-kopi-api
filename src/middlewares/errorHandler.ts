// Middleware untuk menangani error secara terpusat.
// =================================================================
import { type Request, type Response, type NextFunction } from 'express';
import { ZodError, type ZodIssue } from 'zod';
import { Prisma } from '@prisma/client';
import { sendError } from '../utils/apiResponse';

export const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
  console.error(err);
  if (err instanceof ZodError) {
    const validationErrors = err.issues.map((issue: ZodIssue) => ({ path: issue.path.join('.'), message: issue.message }));
    return sendError(res, 'Validation failed', 400, validationErrors);
  }
  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    if (err.code === 'P2002') return sendError(res, `Unique constraint failed on the field: ${(err.meta?.target as string[])?.join(', ')}`, 409);
    if (err.code === 'P2025') return sendError(res, (err.meta?.cause as string) || 'Record not found', 404);
  }
  if (err.name === 'PrismaClientValidationError') return sendError(res, 'Invalid data provided. Please check your input.', 400);
  if (err.message === 'Insufficient points') return sendError(res, err.message, 400);
  return sendError(res, err.message || 'Internal Server Error', 500);
};