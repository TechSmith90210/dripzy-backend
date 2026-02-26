import mongoose, { model, Document, Schema, Model } from "mongoose";

export interface IWishlistItem {
    product: mongoose.Types.ObjectId;
    addedAt?: Date;
}

export interface IWishlist extends Document {
    user_id: mongoose.Types.ObjectId;
    items: IWishlistItem[];
    createdAt: Date;
    updatedAt: Date;
}

const wishlistSchema = new mongoose.Schema<IWishlist>({
    user_id: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true,
        unique: true
    },
    items: [
        {
            product: {
                type: Schema.Types.ObjectId,
                ref: "Product"
            },
            addedAt: {
                type: Date,
                default: Date.now
            }
        }
    ]
},
    { timestamps: true }
);

//export the mongoose model
const Wishlist: Model<IWishlist> = model<IWishlist>("Wishlist", wishlistSchema);
export default Wishlist;