import { Request, Response } from "express";
import { CustomRequest } from "../../middlewares/auth.middleware";
import Wishlist, { IWishlist } from "../../models/app/wishlist.model";

export const getWishlist = async (req: CustomRequest, res: Response) => {
    const userId = req.userId;

    if (!userId) {
        return res.status(401).json({
            message: "User Id Required to access the wishlist"
        });
    }

    try {
        console.log(`fetching wishlist for the user: ${userId}`);

        const wishlist = await Wishlist.findOneAndUpdate(
            { user_id: userId },
            {},
            { upsert: true, new: true }
        ).populate("items");

        res.status(200).json({
            success:true,
            wishlist: wishlist
        });

    } catch (error: unknown) {
        if (error instanceof Error) {
            console.error(error.message);
            return res.status(500).json({
                message: error.message,
            });
        }

        return res.status(500).json({
            message: "Something went wrong",
        });
    }
}