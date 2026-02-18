import { Schema, model, Document } from 'mongoose';

export type DiscountType = 'percentage' | 'fixed' | 'free_shipping';

export interface ICoupon extends Document {
    code: string;
    title?: string;
    description?: string;
    type: DiscountType;
    value: number;
    maxDiscount?: number;
    minOrderAmount?: number;
    startsAt?: Date;
    expiresAt?: Date;
    usageLimit?: number;
    singleUsePerUser?: boolean;
    active: boolean;
    createdAt: Date;
    updatedAt: Date;
}

const CouponSchema = new Schema<ICoupon>({
    code: { type: String, required: true, unique: true, uppercase: true, trim: true },
    title: { type: String },
    description: { type: String },
    type: { type: String, enum: ['percentage', 'fixed', 'free_shipping'], required: true },
    value: { type: Number, required: true, min: 0 },
    maxDiscount: { type: Number },
    minOrderAmount: { type: Number },
    startsAt: { type: Date },
    expiresAt: { type: Date },
    usageLimit: { type: Number },
    singleUsePerUser: { type: Boolean, default: false },
    active: { type: Boolean, default: true },
}, { timestamps: true });

export default model<ICoupon>('Coupon', CouponSchema);
