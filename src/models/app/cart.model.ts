import mongoose, { Document, Schema, Types, Model, model } from "mongoose";

// Each product item in the cart
export interface ICartProduct {
  productId: Types.ObjectId; // Will reference Product
  quantity: number;
  size: string;
}

// Cart interface
export interface ICart extends Document {
  userId: Types.ObjectId; // References User
  products: ICartProduct[];
  createdAt: Date;
  updatedAt: Date;
}

export interface IProduct extends Document {
  _id: Types.ObjectId;
  name: string;
  price: number;
}

export interface ICartProductPopulated {
  productId: IProduct;   // <-- KEY LINE
  quantity: number;
  size: string;
}

export interface ICartPopulated extends Document {
  userId: Types.ObjectId;
  products: ICartProductPopulated[];
}

// Mongoose Schema
const CartSchema: Schema<ICart> = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      required: true,
      unique: true,
      ref: "User",
    },
    products: [
      {
        productId: {
          type: Schema.Types.ObjectId,
          ref: "Product",
          required: true,
        },
        quantity: { type: Number, required: true, default: 1 },
        size: { type: String, required: true },
      },
    ],
  },
  {
    timestamps: true,
  }
);

// Export Mongoose model
const Cart: Model<ICart> = model<ICart>("Cart", CartSchema);
export default Cart;
