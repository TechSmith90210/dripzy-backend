import { Router } from 'express';
import { createMockOrder, getOrderDetails, getOrderHistory } from '../controllers/app/payment.controller.js';

const router = Router();

/**
 * @route   POST /api/payments/mock-checkout
 * @desc    Process a checkout without a real gateway (Hassle-Free)
 * @access  Private
 */
router.post('/mock-checkout', createMockOrder);

/**
 * @route   GET /api/payments/orders
 * @desc    Get all orders for the logged-in user
 * @access  Private
 */
router.get('/orders', getOrderHistory);

/**
 * @route   GET /api/payments/orders/:orderId
 * @desc    Get specific order details (including the Address)
 * @access  Private
 */
router.get('/orders/:orderId', getOrderDetails);

export default router;