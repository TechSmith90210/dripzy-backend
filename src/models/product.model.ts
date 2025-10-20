import mongoose, { Document } from "mongoose";

export interface IProduct extends Document {
    name: string;
    description: string;
    price: number;
    images: string[];
    colors: string[];
    category?: string;
    sizes: string[];
    availableStock: number;
    status: "active" | "inactive" | "archived";
    isFeatured?: boolean;
    tags?: string[];
    views?: number;
    gender?: "men" | "women" | "unisex" | "kids";
}

const productSchema = new mongoose.Schema<IProduct>(
    {
        name: { type: String, required: true },
        description: { type: String, required: true },
        price: { type: Number, required: true },
        images: {
            type: [String],
            required: true,
            validate: {
                validator: (arr: string[]) => arr.length > 0,
                message: "At least one image is required"
            },
        }, colors: { type: [String], required: true },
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
            enum: ["men", "women", "unisex", "kids"],
            default: "unisex"
        }
    },
    { timestamps: true }
);

const Product = mongoose.model<IProduct>("Product", productSchema);

export default Product;
