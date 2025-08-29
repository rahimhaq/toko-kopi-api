// Middleware untuk proteksi route dan otorisasi role.
// =================================================================
import { type Request, type Response, type NextFunction } from 'express';
import { type Role } from '@prisma/client';
import { sendError } from '../utils/apiResponse';
import { verifyToken } from '../utils/jwt';

export interface AuthRequest extends Request { user?: { id: string; role: Role }; }
export const authenticate = (req: AuthRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) return sendError(res, 'Authentication token required.', 401);
  const token = authHeader.split(' ')[1];
  const decoded = verifyToken(token);
  if (!decoded) return sendError(res, 'Invalid or expired token.', 401);
  req.user = decoded;
  next();
};
export const isAdmin = (req: AuthRequest, res: Response, next: NextFunction) => {
  if (req.user?.role !== 'ADMIN') return sendError(res, 'Forbidden: Admins only.', 403);
  next();
};