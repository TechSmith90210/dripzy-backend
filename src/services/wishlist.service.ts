import mongoose from "mongoose";
import Wishlist from "../models/app/wishlist.model.js";

export const getWishlist = async ({ userId }: { userId: string }) => {
    console.log(`fetching wishlist for the user: ${userId}`);
    //if exists return wishlist, else create and return it
    const wishlist = await Wishlist.findOneAndUpdate(
        { user_id: userId },
        {},
        { upsert: true, new: true }
    ).populate("items.product");

    return wishlist;
}

export const addToWishlist = async ({
    userId,
    productId,
}: {
    userId: string;
    productId: string;
}) => {
    if (!productId || productId.trim() === "") {
        throw new Error("productId is required");
    }

    if (!mongoose.isValidObjectId(productId)) {
        throw new Error("Invalid productId");
    }

    const productObjectId = new mongoose.Types.ObjectId(productId);

    let wishlist = await Wishlist.findOne({ user_id: userId });

    if (!wishlist) {
        wishlist = await Wishlist.create({
            user_id: userId,
            items: [{ product: productObjectId }],
        });
        await wishlist.populate("items.product");
        return wishlist.items[wishlist.items.length - 1];
    }

    const alreadyExists = wishlist.items.some((item) =>
        item.product.equals(productObjectId)
    );

    if (!alreadyExists) {
        wishlist.items.push({
            product: productObjectId,
        });
        await wishlist.save();
        await wishlist.populate("items.product");
        return wishlist.items[wishlist.items.length - 1];
    } else {
        throw new Error("Product already added to wishlist");
    }
};

export const removeFromWishlist = async ({ userId, productId }: { userId: string, productId: string }) => {
    if (!mongoose.isValidObjectId(productId)) {
        throw new Error("invalid productId");
    }

    let wishlist = await Wishlist.findOneAndUpdate({
        user_id: userId,
    }, { $pull: { items: { product: productId } } }, { new: true });

    if (!wishlist) {
        throw new Error("product to delete doesnt exist");
    }

    return wishlist.populate("items.product");
}