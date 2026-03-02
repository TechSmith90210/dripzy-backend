import express from "express";
import { createProduct, deleteProduct, editProduct, getAllProducts, getProduct } from "../../controllers/admin/product.controller.js";

const router = express.Router();

//create
router.post('/create', createProduct);

//read
router.get("/list", getAllProducts);
router.get("/:id",getProduct);

//update
router.patch('/edit/:id', editProduct);

//delete
router.delete("/delete/:id", deleteProduct);

export default router;