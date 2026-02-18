import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Heart, ShoppingCart, ArrowRight, Share2, ShieldCheck, Truck, RotateCcw } from 'lucide-react';
import api from '../utils/api';
import Header from '../components/Header';
import Footer from '../components/home/Footer';
import type { Product } from '../types';
import RequestOrderModal from '../components/RequestOrderModal';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

const ProductDetail: React.FC = () => {
    const { slug } = useParams<{ slug: string }>();
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const [selectedImage, setSelectedImage] = useState<string>('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const { addToCart } = useCart();
    const { toggleWishlist, isInWishlist } = useWishlist();

    useEffect(() => {
        window.scrollTo(0, 0);
        const fetchProduct = async () => {
            try {
                const res = await api.get(`/products/${slug}`);
                setProduct(res.data);
                if (res.data.images.length > 0) {
                    setSelectedImage(res.data.images[0]);
                }
            } catch (error) {
                console.error("Failed to fetch product", error);
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
    }, [slug]);

    if (loading) return (
        <div className="min-h-screen bg-background-dark flex justify-center items-center">
            <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-primary"></div>
        </div>
    );

    if (!product) return (
        <div className="min-h-screen bg-background-dark flex flex-col justify-center items-center text-white">
            <h2 className="text-2xl mb-4">Product not found</h2>
            <Link to="/" className="text-primary hover:underline">Return to Home</Link>
        </div>
    );

    const inWishlist = isInWishlist(product._id);

    return (
        <div className="bg-background-dark text-white font-body overflow-x-hidden min-h-screen flex flex-col">
            <Header />

            <main className="flex-grow max-w-[1440px] mx-auto px-6 py-8 w-full mt-20">
                {/* Breadcrumbs */}
                <nav className="flex flex-wrap gap-2 text-sm mb-8 text-white/60">
                    <Link to="/" className="hover:text-primary transition-colors">Home</Link>
                    <span>/</span>
                    <Link to="/" className="hover:text-primary transition-colors">Collections</Link>
                    <span>/</span>
                    <span className="text-white">{product.name}</span>
                </nav>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 relative">
                    {/* Left Column: Visual Showcase */}
                    <div className="lg:col-span-7 xl:col-span-8 flex flex-col-reverse md:flex-row gap-6">
                        {/* Vertical Thumbnails */}
                        <div className="flex md:flex-col gap-4 overflow-x-auto md:overflow-y-auto md:h-[600px] scrollbar-hide min-w-[80px]">
                            {product.images.map((img, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setSelectedImage(img)}
                                    className={`w-20 h-20 rounded-lg flex-shrink-0 bg-cover bg-center transition-all ${selectedImage === img
                                            ? 'border-2 border-primary opacity-100'
                                            : 'border border-white/10 hover:border-primary/50 opacity-60 hover:opacity-100'
                                        }`}
                                    style={{ backgroundImage: `url('${img}')` }}
                                    aria-label={`View image ${idx + 1}`}
                                />
                            ))}
                        </div>

                        {/* Main Image Area */}
                        <div className="flex-1 relative group">
                            <div className="relative w-full aspect-[4/5] md:aspect-auto md:h-[600px] bg-gradient-to-b from-[#1c1c1c] to-[#121212] rounded-xl overflow-hidden shadow-2xl flex items-center justify-center">
                                {selectedImage ? (
                                    <img
                                        src={selectedImage}
                                        alt={product.name}
                                        className="max-h-[85%] max-w-[85%] object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)] transition-transform duration-700 hover:scale-105"
                                    />
                                ) : (
                                    <div className="text-gray-500">No Image Available</div>
                                )}

                                {/* Wishlist Button Overlay */}
                                <button
                                    onClick={() => toggleWishlist(product)}
                                    className={`absolute top-4 right-4 p-3 rounded-full transition-all duration-300 z-10 ${inWishlist
                                            ? 'bg-red-500 text-white shadow-lg shadow-red-500/30'
                                            : 'bg-black/40 text-white hover:bg-primary hover:text-black backdrop-blur-md'
                                        }`}
                                >
                                    <Heart className={`w-5 h-5 ${inWishlist ? 'fill-current' : ''}`} />
                                </button>
                            </div>

                            {/* Badges */}
                            <div className="absolute top-4 left-4 flex gap-2">
                                {product.isFeatured && (
                                    <span className="px-3 py-1 bg-primary text-background-dark text-xs font-bold uppercase tracking-wider rounded">Featured</span>
                                )}
                                {product.price && product.price > 10000 && (
                                    <span className="px-3 py-1 glass-card text-white text-xs font-bold uppercase tracking-wider rounded">Premium</span>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Sticky Purchase Console */}
                    <div className="lg:col-span-5 xl:col-span-4 relative">
                        <div className="sticky top-24 space-y-8 p-1">
                            {/* Header Info */}
                            <div>
                                <h3 className="text-primary font-medium tracking-wider text-sm mb-2">LUXURY COLLECTION</h3>
                                <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-4">{product.name}</h1>
                                <div className="flex items-baseline justify-between border-b border-white/10 pb-6">
                                    <span className="text-3xl text-white font-light">
                                        ${product.price ? product.price.toLocaleString() : 'Price on Request'}
                                    </span>
                                    {product._id && (
                                        <span className="text-sm text-white/40 font-mono">ID: {product._id.slice(-8).toUpperCase()}</span>
                                    )}
                                </div>
                            </div>

                            {/* Description */}
                            <p className="text-white/70 leading-relaxed font-light">
                                {product.description || "Experience the pinnacle of horological engineering. This timepiece represents a masterclass in design and precision, crafted for those who appreciate the finest things in life."}
                            </p>

                            {/* Actions */}
                            <div className="pt-4 space-y-4">
                                <button
                                    onClick={() => addToCart(product)}
                                    className="w-full h-14 bg-primary hover:bg-white hover:text-black text-background-dark font-bold text-lg tracking-wide rounded transition-all duration-300 flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(238,173,43,0.3)] hover:shadow-[0_0_25px_rgba(255,255,255,0.4)]"
                                >
                                    <ShoppingCart className="w-5 h-5" />
                                    Add to Cart
                                </button>

                                <div className="grid grid-cols-2 gap-4">
                                    <button
                                        onClick={() => setIsModalOpen(true)}
                                        className="h-12 text-sm font-medium text-white/60 hover:text-white hover:bg-white/5 rounded transition-colors border border-white/10 flex items-center justify-center gap-2"
                                    >
                                        <ArrowRight className="w-4 h-4" />
                                        Request Order
                                    </button>
                                    <button
                                        className="h-12 text-sm font-medium text-white/60 hover:text-white hover:bg-white/5 rounded transition-colors border border-white/10 flex items-center justify-center gap-2"
                                        onClick={() => {
                                            if (navigator.share) {
                                                navigator.share({
                                                    title: product.name,
                                                    text: product.description,
                                                    url: window.location.href,
                                                })
                                            }
                                        }}
                                    >
                                        <Share2 className="w-4 h-4" />
                                        Share
                                    </button>
                                </div>

                                {/* Trust Indicators */}
                                <div className="pt-6 border-t border-white/5 grid grid-cols-3 gap-2">
                                    <div className="text-center group">
                                        <div className="w-10 h-10 mx-auto bg-white/5 rounded-full flex items-center justify-center mb-2 group-hover:bg-primary/20 transition-colors">
                                            <ShieldCheck className="w-5 h-5 text-gray-400 group-hover:text-primary" />
                                        </div>
                                        <p className="text-[10px] text-gray-500 uppercase tracking-wider">5-Year Warranty</p>
                                    </div>
                                    <div className="text-center group">
                                        <div className="w-10 h-10 mx-auto bg-white/5 rounded-full flex items-center justify-center mb-2 group-hover:bg-primary/20 transition-colors">
                                            <Truck className="w-5 h-5 text-gray-400 group-hover:text-primary" />
                                        </div>
                                        <p className="text-[10px] text-gray-500 uppercase tracking-wider">Free Shipping</p>
                                    </div>
                                    <div className="text-center group">
                                        <div className="w-10 h-10 mx-auto bg-white/5 rounded-full flex items-center justify-center mb-2 group-hover:bg-primary/20 transition-colors">
                                            <RotateCcw className="w-5 h-5 text-gray-400 group-hover:text-primary" />
                                        </div>
                                        <p className="text-[10px] text-gray-500 uppercase tracking-wider">30-Day Returns</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Below the Fold Content */}
                <div className="mt-24 lg:mt-32 max-w-5xl mx-auto">
                    {/* Tab Navigation */}
                    <div className="flex justify-center border-b border-white/10 mb-12">
                        <div className="flex gap-8 md:gap-16">
                            <button className="pb-4 text-primary border-b-2 border-primary text-lg font-medium tracking-wide">Specifications</button>
                            <button className="pb-4 text-white/50 hover:text-white transition-colors text-lg font-medium tracking-wide">The Movement</button>
                            <button className="pb-4 text-white/50 hover:text-white transition-colors text-lg font-medium tracking-wide">Heritage</button>
                        </div>
                    </div>

                    {/* Specs Grid */}
                    <div className="glass-card rounded-2xl p-8 md:p-12 mb-24">
                        <div className="grid md:grid-cols-2 gap-x-12 gap-y-8">
                            <div>
                                <h4 className="text-primary text-xs font-bold uppercase tracking-widest mb-1">Case</h4>
                                <p className="text-white text-lg">42mm, Brushed Finish</p>
                            </div>
                            <div>
                                <h4 className="text-primary text-xs font-bold uppercase tracking-widest mb-1">Glass</h4>
                                <p className="text-white text-lg">Domed Sapphire Crystal, Anti-reflective</p>
                            </div>
                            <div>
                                <h4 className="text-primary text-xs font-bold uppercase tracking-widest mb-1">Water Resistance</h4>
                                <p className="text-white text-lg">100 Meters / 330 Feet</p>
                            </div>
                            <div>
                                <h4 className="text-primary text-xs font-bold uppercase tracking-widest mb-1">Movement</h4>
                                <p className="text-white text-lg">Automatic, Self-winding</p>
                            </div>
                            {product.tags && product.tags.length > 0 && (
                                <div className="md:col-span-2 border-t border-white/10 pt-8 mt-2">
                                    <h4 className="text-primary text-xs font-bold uppercase tracking-widest mb-3">Tags</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {product.tags.map(tag => (
                                            <span key={tag} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-gray-300">
                                                #{tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </main>

            <Footer />

            <RequestOrderModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                product={product}
            />
        </div>
    );
};

export default ProductDetail;
