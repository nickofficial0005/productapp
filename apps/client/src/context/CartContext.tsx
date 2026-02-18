import React, { createContext, useContext, useState, useEffect } from 'react';
import type { CartItem, Product, Coupon } from '../types';
import toast from 'react-hot-toast';

interface CartContextType {
    cartItems: CartItem[];
    addToCart: (product: Product) => void;
    removeFromCart: (productId: string) => void;
    updateQuantity: (productId: string, qty: number) => void;
    clearCart: () => void;
    totalAmount: number;
    totalItems: number;
    applyCoupon: (code: string) => Promise<{ success: boolean; message: string }>;
    removeCoupon: () => void;
    coupon: Coupon | null;
    discountAmount: number;
    finalTotal: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [cartItems, setCartItems] = useState<CartItem[]>(() => {
        const savedCart = localStorage.getItem('productadd_cart');
        return savedCart ? JSON.parse(savedCart) : [];
    });

    const [coupon, setCoupon] = useState<Coupon | null>(() => {
        const savedCoupon = localStorage.getItem('productadd_coupon');
        return savedCoupon ? JSON.parse(savedCoupon) : null;
    });

    useEffect(() => {
        localStorage.setItem('productadd_cart', JSON.stringify(cartItems));
    }, [cartItems]);

    useEffect(() => {
        if (coupon) {
            localStorage.setItem('productadd_coupon', JSON.stringify(coupon));
        } else {
            localStorage.removeItem('productadd_coupon');
        }
    }, [coupon]);

    const addToCart = (product: Product) => {
        const existingItem = cartItems.find((item) => item.productId === product._id);

        if (existingItem) {
            setCartItems((prevItems) =>
                prevItems.map((item) =>
                    item.productId === product._id ? { ...item, qty: item.qty + 1 } : item
                )
            );
            toast.success('Quantity updated in cart');
        } else {
            setCartItems((prevItems) => [
                ...prevItems,
                {
                    productId: product._id,
                    name: product.name,
                    price: product.price || 0,
                    image: product.images[0],
                    slug: product.slug,
                    qty: 1,
                },
            ]);
            toast.success('Added to cart');
        }
    };

    const removeFromCart = (productId: string) => {
        setCartItems((prevItems) => prevItems.filter((item) => item.productId !== productId));
        toast.success('Removed from cart');
    };

    const updateQuantity = (productId: string, qty: number) => {
        if (qty < 1) return;
        setCartItems((prevItems) =>
            prevItems.map((item) => (item.productId === productId ? { ...item, qty } : item))
        );
    };

    const clearCart = () => {
        setCartItems([]);
        setCoupon(null);
        localStorage.removeItem('productadd_cart');
        localStorage.removeItem('productadd_coupon');
    };

    const totalAmount = cartItems.reduce((total, item) => total + item.price * item.qty, 0);
    const totalItems = cartItems.reduce((total, item) => total + item.qty, 0);

    // Calculate discount
    let discountAmount = 0;
    if (coupon) {
        if (coupon.minOrderAmount && totalAmount < coupon.minOrderAmount) {
            discountAmount = 0;
        } else {
            if (coupon.type === 'percentage') {
                discountAmount = (totalAmount * coupon.value) / 100;
                if (coupon.maxDiscount) {
                    discountAmount = Math.min(discountAmount, coupon.maxDiscount);
                }
            } else if (coupon.type === 'fixed') {
                discountAmount = Math.min(coupon.value, totalAmount);
            } else if (coupon.type === 'free_shipping') {
                discountAmount = 0;
            }
        }
    }

    discountAmount = Math.min(discountAmount, totalAmount);
    const finalTotal = totalAmount - discountAmount;

    const applyCoupon = async (code: string): Promise<{ success: boolean; message: string }> => {
        try {
            const response = await fetch('http://localhost:5000/api/coupons/validate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ code, cartSubtotal: totalAmount })
            });

            const data = await response.json();

            if (!response.ok) {
                return { success: false, message: data.message || 'Invalid coupon' };
            }

            if (data.valid) {
                setCoupon({
                    code: data.code,
                    type: data.type,
                    value: data.value,
                    active: true,
                    maxDiscount: data.maxDiscount || undefined,
                    minOrderAmount: data.requiredAmount || undefined
                } as Coupon);
                return { success: true, message: 'Coupon applied successfully!' };
            }
            return { success: false, message: 'Invalid coupon' };

        } catch (error) {
            console.error('Coupon validation error', error);
            return { success: false, message: 'Failed to validate coupon' };
        }
    };

    const removeCoupon = () => {
        setCoupon(null);
        toast.success('Coupon removed');
    };

    return (
        <CartContext.Provider
            value={{
                cartItems,
                addToCart,
                removeFromCart,
                updateQuantity,
                clearCart,
                totalAmount,
                totalItems,
                applyCoupon,
                removeCoupon,
                coupon,
                discountAmount,
                finalTotal,
            }}
        >
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
};
