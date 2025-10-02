import mongoose, { Document } from "mongoose";

interface IProduct extends Document {
    productName: string;
    productDesc: string;
    price: number;
    image: string;
    gallery?: string[];
    colors: string[];
    category?: string;
    sizes: string[];
    availableStock: number;
    status: "active" | "inactive" | "archived";
    isFeatured?: boolean;
    tags?: string[];
    views?: number;
    gender?: "male" | "female" | "unisex" | "kids";
}

const productSchema = new mongoose.Schema<IProduct>(
    {
        productName: { type: String, required: true },
        productDesc: { type: String, required: true },
        price: { type: Number, required: true },
        image: { type: String, required: true },
        gallery: { type: [String], default: [] },
        colors: { type: [String], required: true },
        category: { type: String },
        sizes: { type: [String], required: true },
        availableStock: { type: Number, required: true, default: 0 },
        status: {
            type: String,
            enum: ["active", "inactive", "archived"],
            default: "active",
        },
        isFeatured: { type: Boolean, default: false },
        tags: { type: [String], default: [] },
        views: { type: Number, default: 0 },
        gender: {
            type: String,
            enum: ["male", "female", "unisex", "kids"],
            default: "unisex"
        }
    },
    { timestamps: true }
);

const Product = mongoose.model<IProduct>("Product", productSchema);

export default Product;
