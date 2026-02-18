import React, { createContext, useContext, useState, useEffect } from 'react';
import type { WishlistItem, Product } from '../types';
import toast from 'react-hot-toast';

interface WishlistContextType {
    wishlistItems: WishlistItem[];
    addToWishlist: (product: Product) => void;
    removeFromWishlist: (productId: string) => void;
    isInWishlist: (productId: string) => boolean;
    toggleWishlist: (product: Product) => void;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export const WishlistProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [wishlistItems, setWishlistItems] = useState<WishlistItem[]>(() => {
        const savedWishlist = localStorage.getItem('productadd_wishlist');
        return savedWishlist ? JSON.parse(savedWishlist) : [];
    });

    useEffect(() => {
        localStorage.setItem('productadd_wishlist', JSON.stringify(wishlistItems));
    }, [wishlistItems]);

    const addToWishlist = (product: Product) => {
        setWishlistItems((prevItems) => {
            if (prevItems.some((item) => item.productId === product._id)) return prevItems;

            return [
                ...prevItems,
                {
                    productId: product._id,
                    name: product.name,
                    price: product.price || 0,
                    image: product.images[0],
                    slug: product.slug,
                },
            ];
        });
    };

    const removeFromWishlist = (productId: string) => {
        setWishlistItems((prevItems) => prevItems.filter((item) => item.productId !== productId));
    };

    const toggleWishlist = (product: Product) => {
        const exists = wishlistItems.some((item) => item.productId === product._id);
        if (exists) {
            removeFromWishlist(product._id);
            toast.success('Removed from wishlist');
        } else {
            addToWishlist(product);
            toast.success('Added to wishlist');
        }
    };

    const isInWishlist = (productId: string) => {
        return wishlistItems.some((item) => item.productId === productId);
    };

    return (
        <WishlistContext.Provider
            value={{
                wishlistItems,
                addToWishlist,
                removeFromWishlist,
                isInWishlist,
                toggleWishlist,
            }}
        >
            {children}
        </WishlistContext.Provider>
    );
};

export const useWishlist = () => {
    const context = useContext(WishlistContext);
    if (!context) {
        throw new Error('useWishlist must be used within a WishlistProvider');
    }
    return context;
};
