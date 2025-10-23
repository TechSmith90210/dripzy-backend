import express from "express";
import { addItemToCart, clearCart, removeItemFromCart, getCart, getCartProduct, updateItem } from "../controllers/app/cart.controller";

const router = express.Router();

router.get('/getCart', getCart);

router.get('/getCartItem', getCartProduct);

router.post('/addItem', addItemToCart);

router.patch('/updateItem', updateItem);

router.delete('/removeItem', removeItemFromCart);

router.delete('/clearCart', clearCart);

export default router;