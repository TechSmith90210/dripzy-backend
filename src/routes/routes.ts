import express from 'express';
import authRoutes from './authRoutes.js';
import adminAuthRoutes from "./admin/adminAuthRoutes.js";

const router = express.Router();

//app routes
// Use auth routes
router.use('/auth', authRoutes);

//admin routes
router.use('/admin/auth', adminAuthRoutes);

export default router;