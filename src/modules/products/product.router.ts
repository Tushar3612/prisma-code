import express from 'express';
import * as ProductController  from './product.controller.js';
import { requireAuth } from '../../middleware/auth.middleware.js';
import { createLimiter } from '../../middleware/limiter.middleware.js';
const productRouter = express.Router();

productRouter.get(
    "/",
    createLimiter(1,100),
    requireAuth,
    ProductController.getProducts
);

export default productRouter;