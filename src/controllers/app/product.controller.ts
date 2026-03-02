import { Request, Response } from "express";
import Product, { IProduct } from "../../models/product.model.js";

function shuffleArray<T>(array: T[]): T[] {
  const arr = [...array]; // copy to avoid mutating original
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export const listProducts = async (req: Request, res: Response) => {
    try {
        //fetch product docs from db
        const products: IProduct[] = await Product
            .find({ status: "active" })
            .select('_id name price images category');

        //check if they are empty
        if (products.length == 0) {
            return res.status(404).json({ message: "No Products Found" });
        }
        //print them
        console.log("products : ", products);
        const shuffledProducts = shuffleArray(products);


        ///on success return them to frontend
        return res.status(200).json({
            message: "Found All Products!", products:shuffledProducts
        });

    } catch (error) {
        console.error('Listing Products Failed:', error);
        res.status(500).json({ message: 'Error listing products', error });
    }
};

export const getProductById = async (req: Request, res: Response) => {
    try {
        const productId = req.params.id;
        if (!productId) {
            return res.status(400).json({ message: "please give id of product first!" });
        }
        const product: IProduct | null = await Product.findByIdAndUpdate(
            productId,
            { $inc: { views: 1 } },
            { new: true, select: '-__v -createdAt -updatedAt' }
        );
        if (!product) {
            return res.status(404).json({ message: "No Product Found" });
        }

        return res.status(200).json({ message: "Product Found", product });
    } catch (error) {
        console.error('getting single product failed:', error);
        res.status(500).json({ message: 'Error getting product', error });
    }
}