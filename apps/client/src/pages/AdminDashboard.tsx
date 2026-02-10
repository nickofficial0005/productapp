import React, { useEffect, useState } from 'react';
import api from '../utils/api';
import Navbar from '../components/Navbar';
import type { Product } from '../types';

const AdminDashboard: React.FC = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [isEditing, setIsEditing] = useState(false);
    const [currentProduct, setCurrentProduct] = useState<Partial<Product>>({});
    const [files, setFiles] = useState<FileList | null>(null);
    const [loading, setLoading] = useState(false);
    const [isDragging, setIsDragging] = useState(false);
    const [imagePreviews, setImagePreviews] = useState<string[]>([]);

    // Fetch products
    const fetchProducts = async () => {
        try {
            const res = await api.get('/products?limit=100'); // simple fetch all for now
            setProducts(res.data.products);
        } catch (error) {
            console.error("Error fetching products", error);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const handleDelete = async (id: string) => {
        if (!confirm("Are you sure?")) return;
        try {
            await api.delete(`/admin/products/${id}`);
            fetchProducts();
        } catch (error) {
            console.error("Error deleting", error);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        const formData = new FormData();
        formData.append('name', currentProduct.name || '');
        formData.append('description', currentProduct.description || '');
        formData.append('price', String(currentProduct.price || 0));
        formData.append('isFeatured', String(currentProduct.isFeatured || false));
        if (currentProduct.tags) {
            formData.append('tags', Array.isArray(currentProduct.tags) ? currentProduct.tags.join(',') : currentProduct.tags);
        }

        if (files) {
            for (let i = 0; i < files.length; i++) {
                formData.append('images', files[i]);
            }
        }

        try {
            if (currentProduct._id) {
                // Update
                if (currentProduct.images) {
                    currentProduct.images.forEach(img => formData.append('existingImages', img));
                }
                await api.put(`/admin/products/${currentProduct._id}`, formData);
            } else {
                // Create
                await api.post('/admin/products', formData);
            }
            setIsEditing(false);
            setCurrentProduct({});
            setFiles(null);
            setImagePreviews([]);
            fetchProducts();
        } catch (error: any) {
            console.error("Error saving product", error);
            alert(`Error saving product: ${error.response?.data?.message || error.message}`);
        } finally {
            setLoading(false);
        }
    };

    const startEdit = (product: Product) => {
        setCurrentProduct(product);
        setIsEditing(true);
        setFiles(null);
    };

    const startNew = () => {
        setCurrentProduct({ isFeatured: false, tags: [] });
        setIsEditing(true);
        setFiles(null);
        setImagePreviews([]);
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            const fileList = Array.from(e.target.files);
            const maxSize = 5 * 1024 * 1024; // 5MB

            // Validate file sizes
            const invalidFiles = fileList.filter(file => file.size > maxSize);
            if (invalidFiles.length > 0) {
                alert(`Some files exceed 5MB limit: ${invalidFiles.map(f => f.name).join(', ')}`);
                return;
            }

            // Validate file types
            const invalidTypes = fileList.filter(file => !file.type.startsWith('image/'));
            if (invalidTypes.length > 0) {
                alert(`Some files are not images: ${invalidTypes.map(f => f.name).join(', ')}`);
                return;
            }

            setFiles(e.target.files);

            // Generate previews
            const previews: string[] = [];
            fileList.forEach(file => {
                const reader = new FileReader();
                reader.onloadend = () => {
                    previews.push(reader.result as string);
                    if (previews.length === fileList.length) {
                        setImagePreviews(previews);
                    }
                };
                reader.readAsDataURL(file);
            });
        }
    };

    const removeImage = (index: number) => {
        const newPreviews = imagePreviews.filter((_, idx) => idx !== index);
        setImagePreviews(newPreviews);

        if (files) {
            const dt = new DataTransfer();
            Array.from(files).forEach((file, idx) => {
                if (idx !== index) dt.items.add(file);
            });
            setFiles(dt.files);
        }
    };

    return (
        <div className="min-h-screen bg-gray-900 text-white font-sans">
            <Navbar />
            <div className="container mx-auto px-4 py-8">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold">Admin Dashboard</h1>
                    <button onClick={startNew} className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors">
                        Add New Product
                    </button>
                </div>

                {isEditing && (
                    <div className="fixed inset-0 bg-black bg-opacity-80 flex justify-center items-center z-50 p-4">
                        <div className="bg-gray-800 p-8 rounded-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto border border-gray-700">
                            <h2 className="text-2xl font-bold mb-6">{currentProduct._id ? 'Edit Product' : 'Add Product'}</h2>
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="md:col-span-2">
                                        <label className="block text-gray-400 mb-1">Product Name</label>
                                        <input className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-white"
                                            value={currentProduct.name || ''}
                                            onChange={e => setCurrentProduct({ ...currentProduct, name: e.target.value })} required
                                        />
                                    </div>
                                    <div className="md:col-span-2">
                                        <label className="block text-gray-400 mb-1">Description</label>
                                        <textarea className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-white h-32"
                                            value={currentProduct.description || ''}
                                            onChange={e => setCurrentProduct({ ...currentProduct, description: e.target.value })}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-gray-400 mb-1">Price</label>
                                        <input type="number" className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-white"
                                            value={currentProduct.price || ''}
                                            onChange={e => setCurrentProduct({ ...currentProduct, price: Number(e.target.value) })}
                                        />
                                    </div>
                                    <div className="flex items-center">
                                        <label className="flex items-center space-x-2 cursor-pointer">
                                            <input type="checkbox" className="w-5 h-5"
                                                checked={currentProduct.isFeatured || false}
                                                onChange={e => setCurrentProduct({ ...currentProduct, isFeatured: e.target.checked })}
                                            />
                                            <span className="text-gray-400">Featured Product</span>
                                        </label>
                                    </div>
                                    <div className="md:col-span-2">
                                        <label className="block text-gray-400 mb-2">Images (Max 5MB each)</label>

                                        {/* Drag and Drop Zone */}
                                        <div
                                            className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors ${isDragging ? 'border-blue-500 bg-blue-500/10' : 'border-gray-600 hover:border-gray-500'
                                                }`}
                                            onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                                            onDragLeave={() => setIsDragging(false)}
                                            onDrop={(e) => {
                                                e.preventDefault();
                                                setIsDragging(false);
                                                handleFileChange({ target: { files: e.dataTransfer.files } } as any);
                                            }}
                                        >
                                            <input
                                                type="file"
                                                multiple
                                                accept="image/*"
                                                onChange={handleFileChange}
                                                className="hidden"
                                                id="file-upload"
                                            />
                                            <label htmlFor="file-upload" className="cursor-pointer">
                                                <div className="text-gray-400">
                                                    <svg className="mx-auto h-12 w-12 mb-3" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                                                        <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                    </svg>
                                                    <p className="text-sm">
                                                        <span className="text-blue-500 font-semibold">Click to upload</span> or drag and drop
                                                    </p>
                                                    <p className="text-xs mt-1">PNG, JPG, GIF up to 5MB</p>
                                                </div>
                                            </label>
                                        </div>

                                        {/* Image Previews */}
                                        {imagePreviews.length > 0 && (
                                            <div className="mt-4 grid grid-cols-4 gap-3">
                                                {imagePreviews.map((preview, idx) => (
                                                    <div key={idx} className="relative group">
                                                        <img
                                                            src={preview}
                                                            alt={`Preview ${idx + 1}`}
                                                            className="w-full h-24 object-cover rounded-lg border border-gray-600"
                                                        />
                                                        <button
                                                            type="button"
                                                            onClick={() => removeImage(idx)}
                                                            className="absolute top-1 right-1 bg-red-600 text-white rounded-full w-6 h-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                                                        >
                                                            ×
                                                        </button>
                                                    </div>
                                                ))}
                                            </div>
                                        )}

                                        {/* Existing Images (for edit mode) */}
                                        {currentProduct._id && currentProduct.images && currentProduct.images.length > 0 && (
                                            <div className="mt-4">
                                                <p className="text-sm text-gray-400 mb-2">Existing Images:</p>
                                                <div className="grid grid-cols-4 gap-3">
                                                    {currentProduct.images.map((img, idx) => (
                                                        <div key={idx} className="relative">
                                                            <img
                                                                src={img}
                                                                alt={`Existing ${idx + 1}`}
                                                                className="w-full h-24 object-cover rounded-lg border border-gray-600"
                                                            />
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                    <div className="md:col-span-2">
                                        <label className="block text-gray-400 mb-1">Tags (comma separated)</label>
                                        <input className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-white"
                                            value={Array.isArray(currentProduct.tags) ? currentProduct.tags.join(', ') : (currentProduct.tags || '')}
                                            onChange={e => setCurrentProduct({ ...currentProduct, tags: e.target.value.split(',').map((t: string) => t.trim()) })}
                                        />
                                    </div>
                                </div>

                                <div className="flex justify-end space-x-4 mt-6">
                                    <button type="button" onClick={() => setIsEditing(false)} className="px-4 py-2 text-gray-400 hover:text-white transition-colors">Cancel</button>
                                    <button type="submit" disabled={loading} className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-bold transition-colors disabled:opacity-50">
                                        {loading ? 'Saving...' : 'Save Product'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}

                <div className="overflow-x-auto bg-gray-800 rounded-xl shadow-xl border border-gray-700">
                    <table className="w-full text-left">
                        <thead className="bg-gray-700/50 text-gray-400 uppercase text-xs">
                            <tr>
                                <th className="p-4">Image</th>
                                <th className="p-4">Name</th>
                                <th className="p-4">Price</th>
                                <th className="p-4">Featured</th>
                                <th className="p-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-700">
                            {products.map(product => (
                                <tr key={product._id} className="hover:bg-gray-700/30 transition-colors">
                                    <td className="p-4">
                                        {product.images.length > 0 ? (
                                            <img src={product.images[0]} alt={product.name} className="w-12 h-12 rounded object-cover" />
                                        ) : (
                                            <div className="w-12 h-12 bg-gray-700 rounded flex items-center justify-center text-xs text-gray-500">No Img</div>
                                        )}
                                    </td>
                                    <td className="p-4 font-semibold">{product.name}</td>
                                    <td className="p-4">${product.price}</td>
                                    <td className="p-4">
                                        {product.isFeatured ? (
                                            <span className="bg-green-900 text-green-300 text-xs px-2 py-1 rounded-full">Active</span>
                                        ) : (
                                            <span className="bg-gray-700 text-gray-400 text-xs px-2 py-1 rounded-full">No</span>
                                        )}
                                    </td>
                                    <td className="p-4 text-right space-x-2">
                                        <button onClick={() => startEdit(product)} className="text-blue-400 hover:text-blue-300 text-sm font-semibold">Edit</button>
                                        <button onClick={() => handleDelete(product._id)} className="text-red-400 hover:text-red-300 text-sm font-semibold">Delete</button>
                                    </td>
                                </tr>
                            ))}
                            {products.length === 0 && (
                                <tr>
                                    <td colSpan={5} className="p-8 text-center text-gray-500">No products found. Add one to get started!</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
