import express from "express";
import { verifyToken } from "../middlewares/auth.middleware";

const router = express.Router();

//paths start here

//GET THE WISHLIST
router.get('/', verifyToken, );

//ADD PRODUCT TO THE WISHLIST
router.post('/', verifyToken,);

//REMOVE FROM WISHLIST
router.delete('/:productId', verifyToken, );


//CHECK IF PRODUCT IS IN THE USER WISHLIST
router.get('/:productId', verifyToken,);