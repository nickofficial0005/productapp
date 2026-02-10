import { Schema, model, Document } from 'mongoose';
const ProductSchema = new Schema({
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    description: { type: String, default: '' },
    images: { type: [String], default: [] },
    price: { type: Number },
    tags: { type: [String], default: [] },
    isFeatured: { type: Boolean, default: false },
}, { timestamps: true });
export default model('Product', ProductSchema);
//# sourceMappingURL=Product.js.map