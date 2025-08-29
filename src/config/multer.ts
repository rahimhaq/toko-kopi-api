// Konfigurasi Multer untuk menangani upload file.
// =================================================================
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { type Request } from 'express';
import { type AuthRequest } from '../middlewares/auth.middleware';

const allowedMimeTypes = ['image/jpeg', 'image/png', 'image/gif'];

const ensureDirectoryExistence = (filePath: string) => {
  const dirname = path.dirname(filePath);
  if (!fs.existsSync(dirname)) {
    fs.mkdirSync(dirname, { recursive: true });
  }
};

const profileStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadPath = 'uploads/profiles/';
    ensureDirectoryExistence(uploadPath);
    cb(null, uploadPath);
  },
  filename: (req: AuthRequest, file, cb) => {
    const uniqueSuffix = req.user!.id + '-' + Date.now();
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  },
});

const productStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadPath = 'uploads/products/';
    ensureDirectoryExistence(uploadPath);
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  },
});

const fileFilter = (req: Request, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
  if (allowedMimeTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Invalid file type. Only JPEG, PNG, and GIF are allowed.'));
  }
};

export const uploadProfile = multer({ storage: profileStorage, fileFilter, limits: { fileSize: 1024 * 1024 * 2 } });
export const uploadProduct = multer({ storage: productStorage, fileFilter, limits: { fileSize: 1024 * 1024 * 5 } });