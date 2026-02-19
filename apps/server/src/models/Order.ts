import mongoose, { Schema, Document } from 'mongoose';

export interface IOrderItem {
    productId: string; // or mongoose.Types.ObjectId
    name: string;
    price: number;
    qty: number;
    image?: string;
}

export interface IOrder extends Document {
    userId: mongoose.Types.ObjectId;
    items: IOrderItem[];
    subtotal: number;
    tax: number;
    shippingCost: number;
    discount: number;
    total: number;
    currency: string;
    status: 'pending' | 'paid' | 'failed';
    razorpayOrderId: string;
    razorpayPaymentId?: string;
    shippingAddress: {
        firstName: string;
        lastName: string;
        phone: string;
        street: string;
        city: string;
        state: string;
        zip: string;
        country: string;
    };
    receiptUrl?: string;
    createdAt: Date;
    updatedAt: Date;
}

const OrderSchema: Schema = new Schema({
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    items: [{
        productId: { type: String, required: true },
        name: { type: String, required: true },
        price: { type: Number, required: true },
        qty: { type: Number, required: true },
        image: { type: String }
    }],
    subtotal: { type: Number, required: true },
    tax: { type: Number, default: 0 },
    shippingCost: { type: Number, default: 0 },
    discount: { type: Number, default: 0 },
    total: { type: Number, required: true },
    currency: { type: String, default: 'USD' },
    status: { type: String, enum: ['pending', 'paid', 'failed'], default: 'pending' },
    razorpayOrderId: { type: String, required: true },
    razorpayPaymentId: { type: String },
    shippingAddress: {
        firstName: String,
        lastName: String,
        phone: String,
        street: String,
        city: String,
        state: String,
        zip: String,
        country: String
    },
    receiptUrl: { type: String },
}, { timestamps: true });

export default mongoose.model<IOrder>('Order', OrderSchema);
