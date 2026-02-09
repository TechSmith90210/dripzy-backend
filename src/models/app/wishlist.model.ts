import mongoose, { model, Document, Schema, Model } from "mongoose";

export interface IWishlist extends Document {
    user_id: mongoose.Types.ObjectId;
    items: mongoose.Types.ObjectId[];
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
            type: Schema.Types.ObjectId,
            ref: "Product"
        }
    ]
},
    { timestamps: true }
);

//export the mongoose model
const Wishlist : Model<IWishlist> = model<IWishlist>("Wishlist", wishlistSchema);
export default Wishlist;