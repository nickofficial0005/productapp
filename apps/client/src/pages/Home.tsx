import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Heart, ArrowRight } from 'lucide-react';
import api from '../utils/api';
import Header from '../components/Header';
import Hero from '../components/home/Hero';
import FeaturedCollections from '../components/home/FeaturedCollections';
import CraftsmanshipStory from '../components/home/CraftsmanshipStory';
import LimitedEdition from '../components/home/LimitedEdition';
import Newsletter from '../components/home/Newsletter';
import Footer from '../components/home/Footer';
import RequestOrderModal from '../components/RequestOrderModal';
import type { Product } from '../types';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

const Home: React.FC = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
    const { addToCart } = useCart();
    const { toggleWishlist, isInWishlist } = useWishlist();

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await api.get('/products');
                setProducts(res.data.products);
            } catch (error) {
                console.error("Failed to fetch products", error);
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    const handleRequestOrder = (e: React.MouseEvent, product: Product) => {
        e.preventDefault();
        e.stopPropagation();
        setSelectedProduct(product);
    };

    const handleAddToCart = (e: React.MouseEvent, product: Product) => {
        e.preventDefault();
        e.stopPropagation();
        addToCart(product);
    };

    const handleToggleWishlist = (e: React.MouseEvent, product: Product) => {
        e.preventDefault();
        e.stopPropagation();
        toggleWishlist(product);
    };

    return (
        <div className="bg-background-dark text-white font-body overflow-x-hidden">
            <Header />
            <Hero />
            <FeaturedCollections />
            <CraftsmanshipStory />
            <LimitedEdition />

            {/* Main Product Collection */}
            <section className="py-24 bg-background-dark relative">
                <div className="max-w-[1440px] mx-auto px-6">
                    <div className="flex items-end justify-between mb-12">
                        <div>
                            <span className="text-primary text-sm font-bold tracking-[0.3em] uppercase block mb-4">Catalogue</span>
                            <h2 className="text-3xl md:text-4xl font-bold text-white mb-2 tracking-tight">ALL TIMEPIECES</h2>
                            <div className="h-1 w-20 bg-primary mt-4"></div>
                        </div>
                    </div>

                    {loading ? (
                        <div className="flex justify-center items-center h-64">
                            <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-primary"></div>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                            {products.map((product) => {
                                const inWishlist = isInWishlist(product._id);
                                return (
                                    <div key={product._id} className="group cursor-pointer">
                                        <Link to={`/product/${product.slug}`} className="block h-full">
                                            <div className="glass-card rounded-xl overflow-hidden h-full flex flex-col transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,255,255,0.05)] border border-white/5 hover:border-primary/30 relative">
                                                {/* Image Container */}
                                                <div className="aspect-[4/5] w-full overflow-hidden relative">
                                                    {product.images.length > 0 ? (
                                                        <img
                                                            src={product.images[0]}
                                                            alt={product.name}
                                                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                                        />
                                                    ) : (
                                                        <div className="w-full h-full bg-surface-dark flex items-center justify-center text-gray-500">
                                                            No Image
                                                        </div>
                                                    )}

                                                    {/* Quick Actions Overlay */}
                                                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                                                        <button
                                                            onClick={(e) => handleAddToCart(e, product)}
                                                            className="p-3 bg-primary text-black rounded-full hover:bg-white transition-colors transform translate-y-4 group-hover:translate-y-0 duration-300"
                                                            title="Add to Cart"
                                                        >
                                                            <ShoppingCart className="w-5 h-5" />
                                                        </button>
                                                        <button
                                                            onClick={(e) => handleRequestOrder(e, product)}
                                                            className="p-3 bg-white text-black rounded-full hover:bg-primary transition-colors transform translate-y-4 group-hover:translate-y-0 duration-300 delay-75"
                                                            title="Request Order"
                                                        >
                                                            <ArrowRight className="w-5 h-5" />
                                                        </button>
                                                    </div>

                                                    {/* Badge */}
                                                    {product.price && (
                                                        <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md border border-white/10 text-white px-3 py-1 rounded text-xs font-bold tracking-wider">
                                                            ${product.price.toLocaleString()}
                                                        </div>
                                                    )}
                                                </div>

                                                {/* Wishlist Button */}
                                                <button
                                                    onClick={(e) => handleToggleWishlist(e, product)}
                                                    className={`absolute top-4 left-4 p-2 rounded-full transition-all z-10 ${inWishlist
                                                        ? 'bg-red-500 text-white shadow-lg shadow-red-500/30'
                                                        : 'bg-black/40 text-white hover:bg-primary hover:text-black backdrop-blur-sm'
                                                        }`}
                                                >
                                                    <Heart className={`w-4 h-4 ${inWishlist ? 'fill-current' : ''}`} />
                                                </button>

                                                {/* Content */}
                                                <div className="p-6 flex-1 flex flex-col">
                                                    <p className="text-primary text-xs font-bold tracking-widest uppercase mb-2">Collection</p>
                                                    <h3 className="text-lg font-bold text-white mb-2 group-hover:text-primary transition-colors">{product.name}</h3>
                                                    <p className="text-gray-400 text-sm line-clamp-2 mb-4 font-light leading-relaxed">{product.description}</p>
                                                </div>
                                            </div>
                                        </Link>
                                    </div>
                                );
                            })}
                        </div>
                    )}

                    <div className="mt-16 text-center">
                        <button className="px-10 py-4 border border-white/10 hover:border-primary text-white hover:text-primary font-bold text-sm tracking-widest uppercase rounded transition-colors duration-300">
                            View All Collections
                        </button>
                    </div>
                </div>
            </section>

            <Newsletter />
            <Footer />

            {selectedProduct && (
                <RequestOrderModal
                    isOpen={!!selectedProduct}
                    onClose={() => setSelectedProduct(null)}
                    product={selectedProduct}
                />
            )}
        </div>
    );
};

export default Home;
