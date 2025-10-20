import express from "express";

const router = express.Router();

//get user cart
router.get('/cart');

//add to cart
router.post('/cart/add');

//update cart
router.patch('/cart/update');

//remove from cart
router.delete('/cart/remove');

export default router;