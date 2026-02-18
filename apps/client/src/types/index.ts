export interface Product {
    _id: string;
    name: string;
    slug: string;
    description: string;
    images: string[];
    price?: number;
    tags?: string[];
    isFeatured?: boolean;
    createdAt: string;
    updatedAt: string;
}

export interface CartItem {
    productId: string;
    name: string;
    price: number;
    qty: number;
    image?: string;
    slug: string;
}

export interface WishlistItem {
    productId: string;
    name: string;
    price: number;
    image?: string;
    slug: string;
}

export type DiscountType = 'percentage' | 'fixed' | 'free_shipping';

export interface Coupon {
    code: string;
    title?: string;
    description?: string;
    type: DiscountType;
    value: number;
    maxDiscount?: number;
    minOrderAmount?: number;
    startsAt?: string;
    expiresAt?: string;
    active: boolean;
}

export interface AuthResponse {
    token: string;
}
