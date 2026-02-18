import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import Header from '../components/Header';

const Cart: React.FC = () => {
    const { cartItems, totalAmount, finalTotal, updateQuantity, removeFromCart } = useCart();
    const navigate = useNavigate();

    if (cartItems.length === 0) {
        return (
            <div className="bg-background-light dark:bg-background-dark min-h-screen flex flex-col font-display text-white">
                <Header />
                <div className="flex-grow flex flex-col items-center justify-center p-4 text-center">
                    <span className="material-symbols-outlined text-6xl text-white/20 mb-4">shopping_bag</span>
                    <h1 className="text-3xl font-light mb-4">Your collection is empty</h1>
                    <p className="text-gray-400 mb-8 max-w-md">Discover our curated selection of fine timepieces.</p>
                    <Link to="/" className="px-8 py-3 bg-primary text-background-dark font-bold uppercase tracking-widest hover:bg-white transition-colors rounded">
                        Explore Collections
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-background-light dark:bg-background-dark font-display text-white min-h-screen flex flex-col antialiased selection:bg-primary/30 selection:text-white">
            <Header />

            <main className="flex-grow container mx-auto px-4 py-12 sm:px-6 lg:px-8 pt-24">
                <div className="lg:grid lg:grid-cols-12 lg:gap-x-12 xl:gap-x-16">
                    <div className="lg:col-span-8">
                        <div className="mb-10">
                            <h1 className="text-4xl md:text-5xl font-display font-light text-white mb-4">Your Selection</h1>
                            <p className="text-gray-400 font-light">Your items are reserved for 15:00 minutes.</p>
                        </div>

                        <div className="hidden md:grid grid-cols-12 gap-4 text-xs uppercase tracking-widest text-gray-500 font-medium pb-4 border-b border-white/5 mb-6">
                            <div className="col-span-6">Product</div>
                            <div className="col-span-2 text-center">Quantity</div>
                            <div className="col-span-3 text-right">Price</div>
                            <div className="col-span-1"></div>
                        </div>

                        {cartItems.map((item) => (
                            <div key={item.productId} className="glass-row rounded-xl p-6 mb-6 transition-transform hover:scale-[1.005] duration-300 relative group">
                                <div className="flex flex-col md:flex-row items-center gap-6">
                                    <div className="relative w-full md:w-32 h-32 md:h-32 flex-shrink-0 overflow-hidden rounded-lg bg-surface-dark/50">
                                        {item.image ? (
                                            <img
                                                alt={item.name}
                                                className="h-full w-full object-cover object-center transform hover:scale-110 transition-transform duration-700"
                                                src={item.image}
                                            />
                                        ) : (
                                            <div className="h-full w-full flex items-center justify-center bg-gray-800 text-xs text-gray-500">No Image</div>
                                        )}
                                    </div>
                                    <div className="flex-1 w-full md:grid md:grid-cols-6 md:gap-4 items-center">
                                        <div className="md:col-span-3">
                                            <h3 className="text-xl font-display text-white mb-1">{item.name}</h3>
                                            <p className="text-sm text-primary mb-1">Luxury Timepiece</p>
                                            <p className="text-xs text-gray-400">Authentic & Certified</p>
                                        </div>
                                        <div className="md:col-span-1 flex items-center justify-between md:justify-center mt-4 md:mt-0">
                                            <span className="md:hidden text-sm text-gray-400">Qty</span>
                                            <div className="flex items-center border border-white/10 rounded-full bg-surface-dark/50">
                                                <button
                                                    onClick={() => updateQuantity(item.productId, Math.max(1, item.qty - 1))}
                                                    className="p-2 text-gray-400 hover:text-white transition-colors"
                                                >
                                                    <span className="material-symbols-outlined text-base">remove</span>
                                                </button>
                                                <span className="text-sm font-medium w-4 text-center">{item.qty}</span>
                                                <button
                                                    onClick={() => updateQuantity(item.productId, item.qty + 1)}
                                                    className="p-2 text-gray-400 hover:text-white transition-colors"
                                                >
                                                    <span className="material-symbols-outlined text-base">add</span>
                                                </button>
                                            </div>
                                        </div>
                                        <div className="md:col-span-2 flex items-center justify-between md:justify-end mt-4 md:mt-0">
                                            <span className="md:hidden text-sm text-gray-400">Price</span>
                                            <span className="text-lg font-medium text-white">${(item.price * item.qty).toLocaleString()}</span>
                                        </div>
                                    </div>
                                    <div className="absolute top-4 right-4 md:static md:w-auto">
                                        <button
                                            onClick={() => removeFromCart(item.productId)}
                                            className="text-gray-500 hover:text-red-400 transition-colors p-2 rounded-full hover:bg-white/5 group"
                                        >
                                            <span className="material-symbols-outlined group-hover:animate-pulse">close</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}

                        <div className="mt-8 flex justify-between items-center border-t border-white/5 pt-8">
                            <Link to="/" className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors">
                                <span className="material-symbols-outlined text-lg">arrow_back</span>
                                Continue Shopping
                            </Link>
                        </div>
                    </div>

                    <div className="mt-12 lg:mt-0 lg:col-span-4">
                        <div className="sticky top-28">
                            <div className="glass-panel rounded-2xl p-8 relative overflow-hidden">
                                <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl pointer-events-none"></div>
                                <h2 className="text-2xl font-display text-white mb-8 border-b border-white/10 pb-4">Order Summary</h2>
                                <dl className="space-y-4 text-sm mb-8">
                                    <div className="flex items-center justify-between">
                                        <dt className="text-gray-400">Subtotal</dt>
                                        <dd className="font-medium text-white">${totalAmount.toLocaleString()}</dd>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <dt className="text-gray-400 flex items-center gap-1">Shipping</dt>
                                        <dd className="text-primary font-medium">Complimentary</dd>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <dt className="text-gray-400">Tax Estimate</dt>
                                        <dd className="font-medium text-white">Calculated at checkout</dd>
                                    </div>
                                </dl>
                                <div className="mb-8">
                                    <label className="flex items-center gap-2 text-sm text-primary cursor-pointer hover:text-primary-dark transition-colors group">
                                        <span className="material-symbols-outlined text-lg group-hover:scale-110 transition-transform">note_add</span>
                                        Add Personal Note
                                    </label>
                                </div>
                                <div className="flex items-center justify-between border-t border-white/10 pt-6 mb-8">
                                    <dt className="text-lg font-medium text-white">Total</dt>
                                    <dd className="text-2xl font-display font-bold text-white tracking-tight">${finalTotal.toLocaleString()}</dd>
                                </div>
                                <button
                                    onClick={() => navigate('/checkout')}
                                    className="gold-gradient-btn relative flex w-full items-center justify-center gap-3 overflow-hidden rounded-lg px-8 py-4 text-base font-bold text-background-dark shadow-lg shadow-primary/10 transition-all focus:outline-none"
                                    type="button"
                                >
                                    <span className="relative z-10 uppercase tracking-wider text-sm">Proceed to Checkout</span>
                                    <span className="material-symbols-outlined relative z-10 text-lg">arrow_forward</span>
                                </button>
                                <div className="mt-8 flex flex-col gap-4">
                                    <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg border border-white/5">
                                        <span className="material-symbols-outlined text-primary text-xl">verified_user</span>
                                        <div>
                                            <p className="text-xs font-semibold text-white uppercase tracking-wide">Certified Authenticity</p>
                                            <p className="text-[10px] text-gray-400">Every timepiece is verified by experts.</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg border border-white/5">
                                        <span className="material-symbols-outlined text-primary text-xl">local_shipping</span>
                                        <div>
                                            <p className="text-xs font-semibold text-white uppercase tracking-wide">White Glove Delivery</p>
                                            <p className="text-[10px] text-gray-400">Insured, secure, and hand-delivered.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="mt-6 flex justify-center items-center gap-2 text-xs text-gray-500">
                                <span className="material-symbols-outlined text-sm">lock</span>
                                <span className="uppercase tracking-widest">SSL Encrypted Checkout</span>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <footer className="mt-12 border-t border-white/10 bg-background-dark py-12">
                <div className="container mx-auto px-4 text-center sm:px-6 lg:px-8">
                    <p className="text-sm text-gray-500 font-light tracking-wide">© 2024 CHRONOS. ALL RIGHTS RESERVED.</p>
                    <div className="mt-4 flex justify-center gap-8 text-xs text-gray-600 uppercase tracking-widest">
                        <a className="hover:text-primary transition-colors" href="#">Privacy</a>
                        <a className="hover:text-primary transition-colors" href="#">Terms</a>
                        <a className="hover:text-primary transition-colors" href="#">Concierge</a>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Cart;
