import { Request, Response } from "express";
import Product from "../../models/product.model.js";

//create
export const createProduct = async (req: Request, res: Response) => {
    try {
        const productData = req.body;
        const newProduct = new Product(productData);
        await newProduct.save();

        res.status(201).json({ message: "Product created successfully", product: newProduct });

    } catch (error) {
        console.error(`Error is : ${error}`);
        res.status(500).json({ message: "Internal Server Error" });
    }
}

//read methods
export const getAllProducts = async (req: Request, res: Response) => {
    try {
        const allProducts = await Product.find({});

        res.status(200).json({
            message: "Found all products",
            products: allProducts
        })
    } catch (error) {
        console.error(`Error getting products : ${error}`);
        res.status(500).json({ message: `Error getting products : ${error}` });
    }
}

export const getProduct = async (req: Request, res: Response) => {
    try {
        const id = req.params.id;
        const product = await Product.findById(id);
        if (!product) return res.status(404).json({ message: "Product not found" });
        res.json({ message: "Product found", product: product });
    } catch (error) {
        console.error(`Error getting single product : ${error}`);
        res.status(500).json({ message: `Error getting single product : ${error}` });
    }
}

//update
export const editProduct = async (req: Request, res: Response) => {
    try {
        const id = req.params.id;
        const updatedProduct = await Product.findByIdAndUpdate(
            id,
            { $set: req.body },
            { new: true, runValidators: true }
        );

        res.status(200).json({ message: "Product updated Successfully", product: updatedProduct });
    } catch (error) {
        console.error(`Error updating product : ${error}`);
        res.status(500).json({ message: `Error updating product : ${error}` });
    }
};

//delete
export const deleteProduct = async (req: Request, res: Response) => {
    try {
        const id = req.params.id;
        const deletedProduct = await Product.findByIdAndDelete(id);

        if (!deletedProduct) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.status(200).json({ message: "Product deleted successfully" });
    } catch (error) {
        console.error(`Error deleting product: ${error}`);
        res.status(500).json({ message: `Error deleting product: ${error}` });
    }
};