import { type Request, type Response, type NextFunction } from 'express';
import { type ZodObject } from 'zod';

// PENJELASAN: Versi ini adalah yang paling stabil.
// Middleware ini HANYA bertugas untuk memvalidasi. Jika valid, lanjut. Jika tidak, lempar error.
// Ia tidak mencoba mengubah objek `req` (seperti req.query), karena itulah yang menyebabkan error "has only a getter".
export const validate = (schema: ZodObject) => async (req: Request, res: Response, next: NextFunction) => {
  try {
    await schema.parseAsync({
      body: req.body,
      query: req.query,
      params: req.params,
    });
    return next();
  } catch (error) {
    next(error);
  }
};