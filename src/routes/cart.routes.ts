import express from "express";
import { addItemToCart, clearCart, removeItemFromCart, getCart, getCartProduct, updateItem } from "../controllers/app/cart.controller.js";
import { verifyToken } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.get('/getCart', verifyToken, getCart);

router.get('/getCartItem', verifyToken, getCartProduct);

router.post('/addItem', verifyToken, addItemToCart);

router.patch('/updateItem', verifyToken, updateItem);

router.delete('/removeItem', verifyToken, removeItemFromCart);

router.delete('/clearCart', verifyToken, clearCart);

export default router;