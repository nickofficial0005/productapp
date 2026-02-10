import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../utils/api';
import Navbar from '../components/Navbar';
import type { Product } from '../types';

const ProductDetail: React.FC = () => {
    const { slug } = useParams<{ slug: string }>();
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const [selectedImage, setSelectedImage] = useState<string>('');

    useEffect(() => {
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

    if (loading) return <div className="min-h-screen bg-gray-900 flex justify-center items-center text-white">Loading...</div>;
    if (!product) return <div className="min-h-screen bg-gray-900 flex justify-center items-center text-white">Product not found.</div>;


    return (
        <div className="min-h-screen bg-gray-900 text-white font-sans">
            <Navbar />
            <div className="container mx-auto px-4 py-12">
                <Link to="/" className="text-gray-400 hover:text-white mb-8 inline-block">&larr; Back to Catalog</Link>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Image Gallery */}
                    <div className="space-y-4">
                        <div className="rounded-2xl overflow-hidden shadow-2xl border border-gray-700 bg-gray-800 h-96 lg:h-[500px]">
                            {selectedImage ? (
                                <img
                                    src={selectedImage}
                                    alt={product.name}
                                    className="w-full h-full object-contain"
                                />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center text-gray-500">No Image</div>
                            )}
                        </div>
                        <div className="flex space-x-4 overflow-x-auto pb-2">
                            {product.images.map((img, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setSelectedImage(img)}
                                    className={`flex-shrink-0 w-24 h-24 rounded-lg overflow-hidden border-2 transition-all ${selectedImage === img ? 'border-blue-500 opacity-100' : 'border-transparent opacity-60 hover:opacity-100'}`}
                                >
                                    <img src={img} alt="thumbnail" className="w-full h-full object-cover" />
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Details */}
                    <div>
                        <h1 className="text-4xl lg:text-5xl font-bold mb-4">{product.name}</h1>
                        <div className="flex items-center space-x-4 mb-6">
                            {product.price && (
                                <span className="text-3xl font-semibold text-blue-400">${product.price}</span>
                            )}
                            {product.isFeatured && (
                                <span className="bg-purple-600 text-xs px-2 py-1 rounded-full uppercase tracking-wider font-bold">Featured</span>
                            )}
                        </div>

                        <div className="prose prose-invert max-w-none text-gray-300 mb-8 whitespace-pre-wrap">
                            {product.description}
                        </div>

                        {product.tags && product.tags.length > 0 && (
                            <div className="mb-8">
                                <h3 className="text-gray-500 text-sm uppercase tracking-wider mb-2">Tags</h3>
                                <div className="flex flex-wrap gap-2">
                                    {product.tags.map(tag => (
                                        <span key={tag} className="bg-gray-800 text-gray-300 px-3 py-1 rounded-full text-sm border border-gray-700">
                                            #{tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}

                        <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl transition-colors shadow-lg shadow-blue-900/50">
                            Contact for Inquiry
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
