import express from "express";
import { createProduct, deleteProduct, editProduct, getAllProducts } from "../../controllers/admin/product.controller";

const router = express.Router();

//create
router.post('/create', createProduct);

//read
router.get("/list", getAllProducts);

//update
router.patch('/edit/:id', editProduct);

//delete
router.delete("/delete/:id", deleteProduct);

export default router;