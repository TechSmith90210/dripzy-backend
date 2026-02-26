import mongoose, { model, Document, Schema, Model } from "mongoose";

export interface IAddress extends Document {
    user_id: mongoose.Types.ObjectId;
    is_default: boolean,
    label: string,
    receiver_name: string,
    phone: string,
    line1: string,
    line2?: string,
    postal_code: string
}

const addressSchema = new mongoose.Schema<IAddress>({
    user_id: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true,
        index: true
    },

    is_default: {
        type: Schema.Types.Boolean,
        default: false,
    },

    label: {
        type: Schema.Types.String,
        required: true,
    },

    receiver_name: {
        type: Schema.Types.String,
    },

    phone: {
        type: Schema.Types.String,
        required: true
    },

    line1: {
        type: Schema.Types.String,
        required: true
    },

    line2: {
        type: Schema.Types.String,
        required: false
    },

    postal_code: {
        type: Schema.Types.String,
        required: true
    },
}, {
    timestamps: true
});

//export the mongoose model
const Address: Model<IAddress> = model<IAddress>("Address", addressSchema);
export default Address;