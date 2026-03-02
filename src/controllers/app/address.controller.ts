import { Response } from "express";
import { CustomRequest } from "../../middlewares/auth.middleware.js";
import Address from "../../models/app/address.model.js";

export const getAddresses = async (req: CustomRequest, res: Response) => {
    const userId = req.userId!;

    try {
        const addresses = await Address.find({ user_id: userId })
            .sort({ is_default: -1, createdAt: -1 });

        console.log("addresses found:", addresses);

        return res.status(200).json({
            success: true,
            addresses
        });

    } catch (e: unknown) {
        console.error(e);
        return res.status(500).json({
            message: "Something went wrong"
        });
    }
}

export const addAddress = async (req: CustomRequest, res: Response) => {
    const userId = req.userId!;

    try {

        const {
            label,
            receiver_name,
            phone,
            line1,
            line2,
            postal_code,
            is_default
        }: {
            label: string,
            receiver_name: string,
            phone: string,
            line1: string,
            line2?: string,
            postal_code: string,
            is_default: boolean
        } = req.body;

        const addressCount = await Address.countDocuments({ user_id: userId });
        const isFirstAddress = addressCount === 0;

        const shouldBeDefault = isFirstAddress || is_default === true;

        //if default is true we set all other addresses to not default
        if (shouldBeDefault) {
            await Address.updateMany(
                { user_id: userId, is_default: true }, // Optimization: Only find the one that IS default
                { $set: { is_default: false } }
            );
        }

        const newAddress = await Address.create({
            user_id: userId,
            is_default: shouldBeDefault,
            label,
            receiver_name,
            phone,
            line1,
            line2,
            postal_code
        });

        return res.status(200).json({
            success: true,
            newAddress
        });

    } catch (e: unknown) {
        console.error(e);
        return res.status(500).json({
            message: "Something went wrong",
        });
    }
}

export const updateAddress = async (req: CustomRequest, res: Response) => {
    const userId = req.userId!;

    try {
        const { addressId } = req.params;
        const updateData = req.body;

        if (updateData.is_default == true) {
            await Address.updateMany({
                user_id: userId, _id: { $ne: addressId }
            }, { is_default: false });
        }

        //update the address
        const updatedAddress = await Address.findOneAndUpdate({
            user_id: userId, _id: addressId,
        }, { $set: updateData }, { new: true, runValidators: true });


        if (!updatedAddress) {
            return res.status(404).json({ message: "Address not found" });
        }

        res.status(200).json({
            success: true,
            address: updatedAddress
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

export const setDefaultAddress = async (req: CustomRequest, res: Response) => {
    const userId = req.userId!;
    try {
        const { addressId } = req.params;

        //check if address exists
        const address = await Address.findOne({ user_id: userId, _id: addressId });

        if (!address) {
            return res.status(404).json({ message: "address not found", success: false });
        }

        await Address.updateMany(
            { user_id: userId, _id: { $ne: addressId } },
            { $set: { is_default: false } }
        );

        address.is_default = true;
        await address.save();

        return res.status(201).json({
            message: "successfully set address to default",
            success: true,
            address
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


export const deleteAddress = async (req: CustomRequest, res: Response) => {
    const userId = req.userId!;
    try {
        const { addressId } = req.params;

        if (!addressId) {
            return res.status(404).json({
                message: "provide an addressId"
            });
        }

        // Find the address first to check if it was the default one
        const addressToDelete = await Address.findOne({ _id: addressId, user_id: userId });

        if (!addressToDelete) {
            return res.status(404).json({ message: "Address not found" });
        }

        const wasDefault = addressToDelete.is_default;

        await Address.deleteOne({ _id: addressId, user_id: userId });

        // Logic: If we deleted the default, make the most recently updated address the new default
        if (wasDefault) {
            const nextAvailable = await Address.findOne({ user_id: userId }).sort({ updatedAt: -1 });
            if (nextAvailable) {
                nextAvailable.is_default = true;
                await nextAvailable.save();
            }
        }
        return res.status(200).json({
            message: "deleted address successfully",
            success: true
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