import express from 'express';
import authRoutes from './auth.routes.js';
import adminAuthRoutes from "./admin/auth.routes.js";
import productRoutes from "./admin/product.routes.js";

const router = express.Router();

//app routes
// Use auth routes
router.use('/auth', authRoutes);

//admin routes
router.use('/admin/auth', adminAuthRoutes);
router.use("/admin/products", productRoutes);

export default router;