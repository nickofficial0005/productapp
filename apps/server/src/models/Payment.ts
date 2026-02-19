import mongoose, { Schema, Document } from 'mongoose';

export interface IPayment extends Document {
    orderId: mongoose.Types.ObjectId;
    razorpayOrderId: string;
    razorpayPaymentId: string;
    razorpaySignature: string;
    amount: number;
    currency: string;
    status: string;
    method?: string;
    captured: boolean;
    createdAt: Date;
}

const PaymentSchema: Schema = new Schema({
    orderId: { type: Schema.Types.ObjectId, ref: 'Order', required: true },
    razorpayOrderId: { type: String, required: true },
    razorpayPaymentId: { type: String, required: true },
    razorpaySignature: { type: String, required: true },
    amount: { type: Number, required: true },
    currency: { type: String, required: true },
    status: { type: String, default: 'success' },
    method: { type: String },
    captured: { type: Boolean, default: false },
}, { timestamps: true });

export default mongoose.model<IPayment>('Payment', PaymentSchema);
