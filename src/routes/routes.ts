import express from 'express';
import authRoutes from './auth.routes.js';
import adminAuthRoutes from "./admin/auth.routes.js";
import productRoutes from "./admin/product.routes.js";
import appProductRoutes from "./product.routes.js";
import cartRoutes from "./cart.routes.js";
import wishlistRoutes from "./wishlist.routes.js";
import addressRoutes from "./address.routes.js";
import paymentRoutes from "./payment.routes.js";
import { verifyToken } from '../middlewares/auth.middleware.js';

const router = express.Router();

//app routes
// Use auth routes
router.use('/auth', authRoutes);
router.use('/products', verifyToken, appProductRoutes);
router.use('/cart', verifyToken, cartRoutes);
router.use('/wishlist', verifyToken, wishlistRoutes);
router.use('/address', verifyToken, addressRoutes);
router.use('/payment', verifyToken, paymentRoutes);

//admin routes
router.use('/admin/auth', adminAuthRoutes);
router.use("/admin/products", productRoutes);

export default router;