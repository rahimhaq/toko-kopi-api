// Rute untuk endpoint Produk.
// =================================================================
import { Router } from 'express';
import { authenticate, isAdmin } from '../../middlewares/auth.middleware';
import { validate } from '../../middlewares/validator.middleware';
import { 
    create, 
    getAll, 
    getById, 
    update, 
    softDelete, 
    restore 
} from './product.controller';
import { 
    createProductSchema, 
    updateProductSchema, 
    productQuerySchema 
} from './product.schema';
import { uploadProduct } from '../../config/multer';

const router = Router();

router.get('/', validate(productQuerySchema), getAll);
router.get('/:id', getById);

router.post('/', authenticate, isAdmin, uploadProduct.single('image'), validate(createProductSchema), create);
router.patch('/:id', authenticate, isAdmin, uploadProduct.single('image'), validate(updateProductSchema), update);
router.delete('/:id', authenticate, isAdmin, softDelete);
router.patch('/:id/restore', authenticate, isAdmin, restore);

export default router;