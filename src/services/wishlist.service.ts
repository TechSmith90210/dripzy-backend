import mongoose from "mongoose";
import Wishlist from "../models/app/wishlist.model";

export const getWishlist = async ({ userId }: { userId: string }) => {
    console.log(`fetching wishlist for the user: ${userId}`);
    //if exists return wishlist, else create and return it
    const wishlist = await Wishlist.findOneAndUpdate(
        { user_id: userId },
        {},
        { upsert: true, new: true }
    ).populate("items");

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
        return await Wishlist.create({
            user_id: userId,
            items: [productObjectId],
        });
    }

    const alreadyExists = wishlist.items.some((item) =>
        item.equals(productObjectId)
    );

    if (!alreadyExists) {
        wishlist.items.push(productObjectId);
        await wishlist.save();
    } else {
        throw new Error("Product already added to wishlist");
    }

    return wishlist;
};

export const removeFromWishlist = async ({ userId, productId }: { userId: string, productId: string }) => {
    if (!mongoose.isValidObjectId(productId)) {
        throw new Error("invalid productId");
    }

    const wishlist = await Wishlist.findOneAndUpdate({
        user_id: userId,
        items: productId
    }, { $pull: { items: productId } }, { new: true });

    if (!wishlist) {
        throw new Error("product to delete doesnt exist");
    }
}