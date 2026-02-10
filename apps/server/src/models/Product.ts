import { Schema, model, Document } from 'mongoose';

export interface IProduct extends Document {
    name: string;
    slug: string;
    description: string;
    images: string[]; // URLs or file paths relative to /uploads
    price?: number;
    tags?: string[];
    isFeatured?: boolean;
    createdAt: Date;
    updatedAt: Date;
}

const ProductSchema = new Schema<IProduct>({
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    description: { type: String, default: '' },
    images: { type: [String], default: [] },
    price: { type: Number },
    tags: { type: [String], default: [] },
    isFeatured: { type: Boolean, default: false },
}, { timestamps: true });

export default model<IProduct>('Product', ProductSchema);
