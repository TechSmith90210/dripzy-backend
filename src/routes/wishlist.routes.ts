import express from "express";
import { verifyToken } from "../middlewares/auth.middleware.js";
import { addToWishlist, getWishlist, removeFromWishlist } from "../controllers/app/wishlist.controller.js";

const router = express.Router();

//paths start here

//GET THE WISHLIST
router.get('/', verifyToken, getWishlist);

//ADD PRODUCT TO THE WISHLIST
router.post('/', verifyToken, addToWishlist);

//REMOVE FROM WISHLIST
router.delete('/:productId', verifyToken,removeFromWishlist);


export default router;