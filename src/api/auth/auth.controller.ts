// Controller untuk handle request/response Auth.
// =================================================================
import { type Request, type Response, type NextFunction } from 'express';
import * as authService from './auth.service';
import { sendSuccess, sendError } from '../../utils/apiResponse';

export const register = async (req: Request, res: Response, next: NextFunction) => { try { const user = await authService.registerUser(req.body); sendSuccess(res, user, 'User registered', 201); } catch (error) { next(error); } };
export const login = async (req: Request, res: Response, next: NextFunction) => { try { const result = await authService.loginUser(req.body); if (!result) return sendError(res, 'Invalid credentials', 401); sendSuccess(res, result, 'Login successful'); } catch (error) { next(error); } };