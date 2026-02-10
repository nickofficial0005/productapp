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

export interface AuthResponse {
    token: string;
}
