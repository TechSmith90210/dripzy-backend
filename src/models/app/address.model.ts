import mongoose, { model, Schema, Document, Model } from "mongoose";

export interface IAddress extends Document {
    user_id: mongoose.Types.ObjectId;
    is_default: boolean;
    label: string;
    receiver_name?: string; // Made optional in interface to match schema
    phone: string;
    line1: string;
    line2?: string;
    postal_code: string;
    createdAt: Date;
    updatedAt: Date;
}

const addressSchema = new Schema<IAddress>({
    user_id: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: [true, "User ID is required"],
        index: true
    },
    is_default: {
        type: Boolean,
        default: false,
    },
    label: {
        type: String,
        required: [true, "Address label is required"],
        trim: true,
        uppercase: true // Keeps data consistent (HOME, OFFICE)
    },
    receiver_name: {
        type: String,
        trim: true, // Prevents " John Doe "
    },
    phone: {
        type: String,
        required: [true, "Phone number is required"],
        trim: true,
        // Optional: Add regex for 10 digits if not storing prefix
        // match: [/^[0-9]{10}$/, 'Please fill a valid 10-digit phone number']
    },
    line1: {
        type: String,
        required: [true, "Address line 1 is required"],
        trim: true
    },
    line2: {
        type: String,
        trim: true,
        required: false
    },
    postal_code: {
        type: String,
        required: [true, "Postal code is required"],
        trim: true,
        uppercase: true
    },
}, {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
});

// Compound Indexes
// 1. One user cannot have two addresses with the same label
addressSchema.index({ user_id: 1, label: 1 }, { unique: true });

// 2. Prevent exact duplicate addresses for the same user
addressSchema.index({ user_id: 1, line1: 1, postal_code: 1 }, { unique: true });

const Address: Model<IAddress> = model<IAddress>("Address", addressSchema);
export default Address;