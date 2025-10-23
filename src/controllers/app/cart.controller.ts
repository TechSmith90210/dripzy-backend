import { Response } from "express";
import { CustomRequest } from "../../middlewares/auth.middleware";
import Cart from "../../models/app/cart.model";
export const getCart = async (req: CustomRequest, res: Response) => {
    const userId = req.userId;

    if (!userId) {
        return res
            .status(403)
            .json({ message: "authentication required to access cart" });
    }

    try {
        console.log(`fetching cart for user id: ${userId}}`);

        const cart = await Cart.findOne({ userId: userId })
            .populate({ path: "products.productId" })
            .exec();

        if (!cart) {
            return res.status(404).json({ message: "No cart found" });
        }

        console.log(cart);

        return res.status(200).json({
            message: "Cart Fetched Successfully",
            cart,
        });
    } catch (error) {
        console.error("Error fetching cart:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

export const getCartProduct = async (req: CustomRequest, res: Response) => {
    const userId = req.userId;

    if (!userId) {
        return res.status(403).json({
            message: "Authentication required to access cart",
            success: false,
        });
    }

    const { productId, size } = req.body;

    if (!productId || !size) {
        return res.status(400).json({
            message: "Missing productId or size",
            success: false,
        });
    }

    try {
        const cart = await Cart.findOne({ userId })
            .populate("products.productId")
            .exec();

        if (!cart) {
            return res.status(404).json({
                message: "Cart not found",
                success: false,
            });
        }

        const product = cart.products.find(
            (p) =>
                p.productId._id.toString() === productId.toString() && p.size === size
        );

        if (!product) {
            return res.status(404).json({
                message: "No product found like this in cart",
                success: false,
            });
        }

        return res.status(200).json({
            message: "Product found",
            quantity: product.quantity,
            success: true,
        });
    } catch (error) {
        console.error("Error fetching cart product:", error);
        return res.status(500).json({
            message: "Internal Server Error",
            success: false,
        });
    }
};

export const addItemToCart = async (req: CustomRequest, res: Response) => {
    const userId = req.userId;
    if (!userId) return res.status(403).json({ message: "authentication required" });

    const { productId, size } = req.body;
    if (!productId || !size) return res.status(400).json({ message: "Missing productId or size" });

    try {
        const existingCart = await Cart.findOne({ userId });
        if (!existingCart) {
            const newCart = await Cart.create({ userId, products: [{ productId, size, quantity: 1 }] });
            return res.status(201).json({ message: "Item added", cart: newCart });
        }

        const alreadyInCart = existingCart.products.find(
            (p) => p.productId.toString() === productId && p.size === size
        );

        if (alreadyInCart) {
            return res.status(409).json({ message: "Item already in cart" });
        }

        existingCart.products.push({ productId, size, quantity: 1 });
        await existingCart.save();

        return res.status(201).json({ message: "Item added", cart: existingCart });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "failed to add to cart" });
    }
};

export const updateItem = async (req: CustomRequest, res: Response) => {
    const userId = req.userId;
    if (!userId) return res.status(403).json({ message: "authentication required" });

    const { productId, size, quantity } = req.body;

    if (!productId || !size || quantity === undefined || typeof quantity !== 'number' || quantity < 1) {
        return res.status(400).json({
            message: "Invalid or missing product ID, size, or quantity (must be 1 or more)",
            success: false,
        });
    }

    try {
        const cart = await Cart.findOne({ userId }).exec();

        const productToUpdate = cart?.products.find(
            p => p.productId.toString() === productId && p.size === size
        );

        if (!productToUpdate) {
            return res.status(404).json({
                message: "Product variant not found in cart",
                success: false,
            });
        };

        productToUpdate.quantity = quantity;

        await cart?.save();

        return res.status(200).json({
            message: "Item quantity updated successfully",
            success: true,
            quantity: productToUpdate.quantity,
            cart: cart
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Error updating item" })
    }

}

export const removeItemFromCart = async (req: CustomRequest, res: Response) => {
    const userId = req.userId;
    if (!userId) {
        return res.status(403).json({
            message: "Authentication required",
            success: false
        });
    }

    const { productId, size } = req.body;

    // 1. Input Validation
    if (!productId || !size) {
        return res.status(400).json({
            message: "Missing productId or size",
            success: false
        });
    }

    try {
        // Use findOneAndUpdate with $pull to remove the item efficiently
        const updatedCart = await Cart.findOneAndUpdate(
            { userId: userId }, // Find the user's cart
            {
                $pull: {
                    products: { // Pull an element from the 'products' array
                        productId: productId, // where the productId matches
                        size: size          // AND the size matches
                    }
                }
            },
            { new: true } // Return the updated document
        ).exec();

        // Check if the cart was found and updated
        if (!updatedCart) {
            return res.status(404).json({
                message: "Cart not found for this user",
                success: false,
            });
        }

        return res.status(200).json({
            message: "Item removed from cart successfully",
            success: true,
            cart: updatedCart, // Return the cart reflecting the deletion
        });

    } catch (error) {
        console.error("Error deleting item:", error);
        return res.status(500).json({
            message: "Internal Server Error during item deletion",
            success: false
        });
    }
};


export const clearCart = async (req: CustomRequest, res: Response) => {
    const userId = req.userId;
    if (!userId) {
        return res.status(403).json({
            message: "Authentication required",
            success: false
        });
    }

    try {
        const clearedCart = await Cart.findOneAndUpdate(
            {
                userId
            },
            { $set: { products: [] } },
            {
                new: true,
                runValidators: true
            }
        );

        if (!clearedCart) {
            // The user's cart wasnt found
            return res.status(404).json({
                message: "Cart not found for this user",
                success: false,
            });
        }

        return res.status(200).json({
            message: "Cart cleared successfully",
            success: true,
            cart: clearedCart,
        });
    } catch (error) {
        console.error("Error deleting item:", error);
        return res.status(500).json({
            message: "Internal Server Error during cart clearance",
            success: false
        });
    }
}