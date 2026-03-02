import express from "express";
import { getProductById, listProducts } from "../controllers/app/product.controller.js";
const router = express.Router();

//get all products
router.get('/list', listProducts);

//get single product data
router.get('/:id', getProductById);

export default router;