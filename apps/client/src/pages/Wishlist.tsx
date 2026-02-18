import React from 'react';
import { Link } from 'react-router-dom';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import type { Product } from '../types';
import Header from '../components/Header';
import Footer from '../components/home/Footer';
import toast from 'react-hot-toast';

const Wishlist: React.FC = () => {
    const { wishlistItems, removeFromWishlist } = useWishlist();
    const { addToCart } = useCart();

    const handleAddToCart = (item: any) => {
        const product: Product = {
            _id: item.productId,
            name: item.name,
            slug: item.slug,
            description: '',
            images: [item.image || ''],
            price: item.price,
            createdAt: '',
            updatedAt: ''
        };
        addToCart(product);
        toast.success("Added to cart");
    };

    // Card background gradients to cycle through, matching the provided design
    const cardGradients = [
        "from-[#2a2418] to-transparent", // Gold/Brown
        "from-[#1a1a2e] to-transparent", // Blue
        "from-[#1c1c1c] to-transparent"  // Neutral
    ];

    const getGradient = (index: number) => cardGradients[index % cardGradients.length];

    // Mock recommendations for the design
    const recommendations = [
        {
            id: 'rec1',
            name: 'Tourbillon X',
            price: 45000,
            image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?q=80&w=2680&auto=format&fit=crop',
            tag: 'New Arrival'
        },
        {
            id: 'rec2',
            name: 'Phantom Carbon',
            price: 28500,
            image: 'https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?q=80&w=2574&auto=format&fit=crop',
            tag: 'Limited Edition'
        },
        {
            id: 'rec3',
            name: 'Obsidian Date',
            price: 15900,
            image: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?q=80&w=2568&auto=format&fit=crop',
            tag: 'Classic'
        },
        {
            id: 'rec4',
            name: 'Vintage 1968',
            price: 12000,
            image: 'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?q=80&w=2588&auto=format&fit=crop',
            tag: 'Pre-owned'
        }
    ];

    return (
        <div className="bg-background-dark text-white font-display overflow-x-hidden min-h-screen flex flex-col">
            <Header />

            <main className="max-w-[1440px] mx-auto px-6 py-12 flex-grow w-full mt-20">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 border-b border-white/5 pb-8">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <span className="material-symbols-outlined text-primary font-light text-3xl">favorite</span>
                            <h1 className="text-3xl md:text-4xl font-serif text-white tracking-tight">Your Private Collection</h1>
                        </div>
                        <p className="text-white/50 font-light pl-11">{wishlistItems.length} curated timepieces waiting for your reservation.</p>
                    </div>
                    <div className="flex items-center gap-4">
                        <button className="flex items-center gap-2 px-6 py-3 border border-white/10 rounded hover:border-primary/50 hover:bg-white/5 transition-all group">
                            <span className="material-symbols-outlined text-sm text-white/70 group-hover:text-primary">ios_share</span>
                            <span className="text-sm font-medium tracking-wide text-white/90">Share Collection</span>
                        </button>
                    </div>
                </div>

                {wishlistItems.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-20 text-center">
                        <span className="material-symbols-outlined text-6xl text-white/10 mb-6">bookmark_border</span>
                        <h2 className="text-2xl font-light text-white mb-4">Your collection is empty</h2>
                        <p className="text-gray-400 mb-8">Start curating your personal selection of fine timepieces.</p>
                        <Link to="/" className="px-8 py-3 bg-white/5 border border-white/10 hover:bg-white/10 text-white font-medium rounded transition-colors uppercase tracking-widest text-sm">
                            Browse Collection
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-24">
                        {wishlistItems.map((item, index) => (
                            <div key={item.productId} className="glass-card rounded-xl overflow-hidden relative group flex flex-col">
                                <div className="absolute top-3 right-3 z-20">
                                    <button
                                        onClick={(e) => {
                                            e.preventDefault();
                                            removeFromWishlist(item.productId);
                                        }}
                                        className="p-1.5 rounded-full bg-black/40 hover:bg-red-900/40 text-white/60 hover:text-red-400 transition-colors backdrop-blur-sm"
                                        title="Remove from wishlist"
                                    >
                                        <span className="material-symbols-outlined text-base">close</span>
                                    </button>
                                </div>
                                <Link to={`/product/${item.slug}`} className="block relative">
                                    <div className={`aspect-[4/5] bg-gradient-to-b ${getGradient(index)} p-6 flex items-center justify-center relative overflow-hidden`}>
                                        {item.image ? (
                                            <img
                                                alt={item.name}
                                                className="w-full h-full object-contain drop-shadow-2xl transition-transform duration-700 group-hover:scale-105"
                                                src={item.image}
                                            />
                                        ) : (
                                            <div className="text-gray-600">No Image</div>
                                        )}
                                        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                    </div>
                                </Link>
                                <div className="p-6 relative flex flex-col flex-grow">
                                    <div className="space-y-1 mb-4 flex-grow">
                                        <p className="text-primary text-[10px] font-bold uppercase tracking-widest">Selected Timepiece</p>
                                        <Link to={`/product/${item.slug}`}>
                                            <h3 className="text-xl font-serif text-white hover:text-primary transition-colors">{item.name}</h3>
                                        </Link>
                                        <p className="text-white/60 text-xs font-light">Available Now</p>
                                    </div>

                                    <div className="space-y-4 pt-2">
                                        <div className="flex items-end justify-between">
                                            <p className="text-lg font-light text-white">${item.price.toLocaleString()}</p>
                                        </div>

                                        <button
                                            onClick={() => handleAddToCart(item)}
                                            className="w-full py-3 bg-primary hover:bg-primary-dark text-background-dark font-bold text-xs tracking-widest uppercase rounded shadow-glow transition-all flex items-center justify-center gap-2 transform translate-y-0 opacity-100"
                                        >
                                            Add to Cart
                                            <span className="material-symbols-outlined text-base">shopping_cart</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Recommended Section */}
                <div className="pt-12 border-t border-white/5">
                    <div className="flex items-center justify-between mb-12">
                        <h2 className="text-2xl font-serif text-white">Recommended for You</h2>
                        <a className="text-primary hover:text-primary-dark text-sm font-medium tracking-wide flex items-center gap-1 transition-colors" href="#">
                            View All Recommendations
                            <span className="material-symbols-outlined text-base">arrow_right_alt</span>
                        </a>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                        {recommendations.map((rec) => (
                            <div key={rec.id} className="group block cursor-pointer">
                                <div className="bg-white/5 rounded-lg p-6 mb-4 relative overflow-hidden transition-colors hover:bg-white/10 border border-white/5">
                                    <img
                                        alt={rec.name}
                                        className="w-full aspect-square object-contain transition-transform duration-500 group-hover:scale-110 mix-blend-lighten opacity-90"
                                        src={rec.image}
                                    />
                                </div>
                                <div className="space-y-1">
                                    <p className="text-[10px] text-primary uppercase tracking-wider font-bold">{rec.tag}</p>
                                    <h4 className="text-white font-serif text-lg group-hover:text-primary transition-colors">{rec.name}</h4>
                                    <p className="text-white/50 text-sm">${rec.price.toLocaleString()}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default Wishlist;
