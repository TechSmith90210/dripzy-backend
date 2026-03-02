import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IOrderItem {
    product_id: mongoose.Types.ObjectId;
    quantity: number;
    price: number; // Snapshot of price at time of purchase
    variant?: string; // e.g., 'XL', 'Red'
}

export interface IOrder extends Document {
    user_id: mongoose.Types.ObjectId;
    address_id: mongoose.Types.ObjectId;
    items: IOrderItem[];
    total_amount: number;
    shipping_fee: number;
    payment_status: 'pending' | 'completed' | 'failed' | 'refunded';
    order_status: 'placed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
    payment_method: string;
    razorpay_order_id?: string; // Optional: Keep placeholders for the future
    payment_id?: string;
    createdAt: Date;
    updatedAt: Date;
}

const orderSchema = new Schema<IOrder>({
    user_id: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        index: true
    },
    address_id: {
        type: Schema.Types.ObjectId,
        ref: 'Address',
        required: true
    },
    items: [{
        product_id: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
        quantity: { type: Number, required: true, min: 1 },
        price: { type: Number, required: true },
        variant: { type: String }
    }],
    total_amount: { type: Number, required: true },
    shipping_fee: { type: Number, default: 0 },
    payment_status: {
        type: String,
        enum: ['pending', 'completed', 'failed', 'refunded'],
        default: 'pending'
    },
    order_status: {
        type: String,
        enum: ['placed', 'processing', 'shipped', 'delivered', 'cancelled'],
        default: 'placed'
    },
    payment_method: { type: String, required: true }, // e.g., 'UPI', 'CARD', 'MOCK'
    razorpay_order_id: { type: String },
    payment_id: { type: String },
}, { timestamps: true });

// Index for faster lookups in "My Orders" screen
orderSchema.index({ user_id: 1, createdAt: -1 });

const Order: Model<IOrder> = mongoose.model<IOrder>('Order', orderSchema);
export default Order;