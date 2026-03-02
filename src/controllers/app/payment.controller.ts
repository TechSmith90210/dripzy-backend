import { Response } from "express";
import { CustomRequest } from "../../middlewares/auth.middleware.js";
import Address from "../../models/app/address.model.js";
import Order from "../../models/app/order.model.js";

/**
 * @desc    Create a Mock Order (Hassle-Free Checkout)
 * @route   POST /api/payments/mock-checkout
 */
export const createMockOrder = async (req: CustomRequest, res: Response) => {
    const userId = req.userId!;

    try {
        const { 
            address_id, 
            items, 
            total_amount, 
            shipping_fee = 0 
        } = req.body;

        // 1. Basic Validation
        if (!address_id || !items || items.length === 0) {
            return res.status(400).json({ 
                success: false, 
                message: "Missing required order details" 
            });
        }

        // 2. Verify the address exists and belongs to the user
        const deliveryAddress = await Address.findOne({ _id: address_id, user_id: userId });
        if (!deliveryAddress) {
            return res.status(404).json({ 
                success: false, 
                message: "Delivery address not found" 
            });
        }

        // 3. Create the Order in 'Completed' status (Mocking successful payment)
        const newOrder = await Order.create({
            user_id: userId,
            address_id: address_id,
            items: items, // Expecting { product_id, quantity, price }
            total_amount: total_amount,
            shipping_fee: shipping_fee,
            payment_status: 'completed', // The "Mock" magic
            order_status: 'placed',
            payment_method: 'mock_test',
        });

        // 4. Populate the order with address details for the response
        const populatedOrder = await newOrder.populate('address_id');

        return res.status(201).json({
            success: true,
            message: "Order placed successfully!",
            order: populatedOrder
        });

    } catch (error: any) {
        console.error("Order Creation Error:", error);
        return res.status(500).json({ 
            success: false, 
            message: "Failed to process order", 
            error: error.message 
        });
    }
};

/**
 * @desc    Get Order History for the User
 * @route   GET /api/payments/orders
 */
export const getOrderHistory = async (req: CustomRequest, res: Response) => {
    try {
        const orders = await Order.find({ user_id: req.userId })
            .populate('address_id')
            .sort({ createdAt: -1 }); // Newest first

        return res.status(200).json({
            success: true,
            count: orders.length,
            orders
        });
    } catch (error) {
        return res.status(500).json({ message: "Error fetching orders" });
    }
};

/**
 * @desc    Get Specific Order Details
 * @route   GET /api/payments/orders/:orderId
 */
export const getOrderDetails = async (req: CustomRequest, res: Response) => {
    try {
        const { orderId } = req.params;

        // Ensure the order belongs to the requesting user
        const order = await Order.findOne({ 
            _id: orderId, 
            user_id: req.userId 
        })
        .populate('address_id')
        .populate('items.product_id', 'name images price'); // Also pull product details!

        if (!order) {
            return res.status(404).json({ 
                success: false, 
                message: "Order not found" 
            });
        }

        return res.status(200).json({
            success: true,
            order
        });
    } catch (error: any) {
        return res.status(500).json({ 
            success: false, 
            message: "Error fetching order details" 
        });
    }
};