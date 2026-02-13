import { Response } from "express";
import { CustomRequest } from "../../middlewares/auth.middleware";
import * as wishlistService from "../../services/wishlist.service";

export const getWishlist = async (req: CustomRequest, res: Response) => {
    const userId = req.userId!;

    try {
        const wishlist = await wishlistService.getWishlist({
            userId: userId
        });

        return res.status(200).json({
            success: true,
            wishlist
        });

    } catch (error: unknown) {
        console.error(error);
        return res.status(500).json({
            message: "Something went wrong",
        });
    }
}

export const addToWishlist = async (req: CustomRequest, res: Response) => {
    const userId = req.userId!;
    try {
        const { productId }: { productId: string } = req.body;
        const wishlist = await wishlistService.addToWishlist({ userId: userId, productId: productId });

        return res.status(200).json({
            success: true,
            wishlist
        });

    } catch (error) {
        console.error(error);
        if (error instanceof Error) {
            return res.status(400).json({
                message: error.message,
            });
        }
        return res.status(500).json({
            message: "Something went wrong",
        });
    }
}

export const removeFromWishlist = async (req: CustomRequest, res: Response) => {
    const userId = req.userId!;
    try {
        const { productId } = req.params;
        //call wishlist service to remove an item
        const wishlist = await wishlistService.removeFromWishlist({ userId: userId, productId: productId });

        return res.status(204).json({
            message: "successfully removed",
            success: true,
            wishlist
        });
    } catch (error) {
        console.error(error);
        if (error instanceof Error) {
            return res.status(400).json({
                message: error.message,
            });
        }
        return res.status(500).json({
            message: "Something went wrong",
        });
    }
}