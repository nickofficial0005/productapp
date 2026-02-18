import React, { useEffect, useState } from 'react';
import api from '../../utils/api';
import type { Product } from '../../types';

const AdminProducts: React.FC = () => {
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
        setImagePreviews(product.images || []);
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
        <div className="w-full h-full overflow-y-auto p-8">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold font-display text-white">Product Inventory</h1>
                <button onClick={startNew} className="bg-primary hover:bg-primary-dark text-background-dark px-6 py-2 rounded-lg font-bold transition-colors flex items-center gap-2">
                    <span className="material-symbols-outlined">add</span>
                    Add New Product
                </button>
            </div>

            {isEditing && (
                <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex justify-center items-center z-50 p-4">
                    <div className="bg-surface-dark p-8 rounded-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto border border-white/10 shadow-2xl">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-2xl font-bold text-white font-serif">{currentProduct._id ? 'Edit Timepiece' : 'Add New Timepiece'}</h2>
                            <button onClick={() => setIsEditing(false)} className="text-white/40 hover:text-white">
                                <span className="material-symbols-outlined">close</span>
                            </button>
                        </div>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="md:col-span-2">
                                    <label className="block text-white/60 mb-1 text-sm">Product Name</label>
                                    <input className="w-full bg-background-dark border border-white/10 rounded px-3 py-2 text-white focus:border-primary outline-none transition-colors"
                                        value={currentProduct.name || ''}
                                        onChange={e => setCurrentProduct({ ...currentProduct, name: e.target.value })} required
                                    />
                                </div>
                                <div className="md:col-span-2">
                                    <label className="block text-white/60 mb-1 text-sm">Description</label>
                                    <textarea className="w-full bg-background-dark border border-white/10 rounded px-3 py-2 text-white h-32 focus:border-primary outline-none transition-colors resize-none"
                                        value={currentProduct.description || ''}
                                        onChange={e => setCurrentProduct({ ...currentProduct, description: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-white/60 mb-1 text-sm">Price</label>
                                    <input type="number" className="w-full bg-background-dark border border-white/10 rounded px-3 py-2 text-white focus:border-primary outline-none transition-colors"
                                        value={currentProduct.price || ''}
                                        onChange={e => setCurrentProduct({ ...currentProduct, price: Number(e.target.value) })}
                                    />
                                </div>
                                <div className="flex items-center h-full pt-6">
                                    <label className="flex items-center space-x-2 cursor-pointer group">
                                        <input type="checkbox" className="w-5 h-5 rounded border-white/10 bg-background-dark text-primary focus:ring-primary"
                                            checked={currentProduct.isFeatured || false}
                                            onChange={e => setCurrentProduct({ ...currentProduct, isFeatured: e.target.checked })}
                                        />
                                        <span className="text-white/60 group-hover:text-white transition-colors">Featured Collection</span>
                                    </label>
                                </div>
                                <div className="md:col-span-2">
                                    <label className="block text-white/60 mb-2 text-sm">Images (Max 5MB each)</label>

                                    {/* Drag and Drop Zone */}
                                    <div
                                        className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors ${isDragging ? 'border-primary bg-primary/10' : 'border-white/10 hover:border-white/20'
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
                                            <div className="text-white/40">
                                                <span className="material-symbols-outlined text-4xl mb-2">cloud_upload</span>
                                                <p className="text-sm">
                                                    <span className="text-primary font-bold">Click to upload</span> or drag and drop
                                                </p>
                                                <p className="text-xs mt-1">PNG, JPG, WEBP up to 5MB</p>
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
                                                        className="w-full h-24 object-cover rounded-lg border border-white/10"
                                                    />
                                                    <button
                                                        type="button"
                                                        onClick={() => removeImage(idx)}
                                                        className="absolute top-1 right-1 bg-red-500/80 text-white rounded-full w-6 h-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm"
                                                    >
                                                        <span className="material-symbols-outlined text-sm">close</span>
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                                <div className="md:col-span-2">
                                    <label className="block text-white/60 mb-1 text-sm">Tags (comma separated)</label>
                                    <input className="w-full bg-background-dark border border-white/10 rounded px-3 py-2 text-white focus:border-primary outline-none transition-colors"
                                        value={Array.isArray(currentProduct.tags) ? currentProduct.tags.join(', ') : (currentProduct.tags || '')}
                                        onChange={e => setCurrentProduct({ ...currentProduct, tags: e.target.value.split(',').map((t: string) => t.trim()) })}
                                        placeholder="Luxury, Swiss Made, Automatic..."
                                    />
                                </div>
                            </div>

                            <div className="flex justify-end space-x-4 mt-6 pt-4 border-t border-white/10">
                                <button type="button" onClick={() => setIsEditing(false)} className="px-4 py-2 text-white/60 hover:text-white transition-colors uppercase text-xs font-bold tracking-wider">Cancel</button>
                                <button type="submit" disabled={loading} className="bg-primary hover:bg-primary-dark text-background-dark px-6 py-2 rounded-lg font-bold transition-colors disabled:opacity-50 uppercase text-xs tracking-wider flex items-center gap-2">
                                    {loading ? 'Saving...' : 'Save Product'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <div className="overflow-x-auto bg-surface-dark rounded-xl border border-white/5">
                <table className="w-full text-left">
                    <thead className="bg-white/5 text-white/40 uppercase text-[10px] tracking-widest font-bold">
                        <tr>
                            <th className="p-4">Image</th>
                            <th className="p-4">Name</th>
                            <th className="p-4">Price</th>
                            <th className="p-4">Status</th>
                            <th className="p-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5 text-sm">
                        {products.map(product => (
                            <tr key={product._id} className="hover:bg-white/5 transition-colors">
                                <td className="p-4">
                                    {product.images.length > 0 ? (
                                        <img src={product.images[0]} alt={product.name} className="size-12 rounded object-cover border border-white/10" />
                                    ) : (
                                        <div className="size-12 bg-white/5 rounded flex items-center justify-center text-xs text-white/30">No Img</div>
                                    )}
                                </td>
                                <td className="p-4 font-medium text-white">{product.name}</td>
                                <td className="p-4 text-white/80">${(product.price || 0).toLocaleString()}</td>
                                <td className="p-4">
                                    {product.isFeatured ? (
                                        <span className="bg-primary/20 text-primary border border-primary/20 text-[10px] px-2 py-1 rounded-full uppercase font-bold tracking-wide">Featured</span>
                                    ) : (
                                        <span className="bg-white/10 text-white/40 border border-white/10 text-[10px] px-2 py-1 rounded-full uppercase font-bold tracking-wide">Standard</span>
                                    )}
                                </td>
                                <td className="p-4 text-right space-x-2">
                                    <button onClick={() => startEdit(product)} className="text-white/60 hover:text-primary transition-colors" title="Edit">
                                        <span className="material-symbols-outlined text-lg">edit</span>
                                    </button>
                                    <button onClick={() => handleDelete(product._id)} className="text-white/60 hover:text-red-500 transition-colors" title="Delete">
                                        <span className="material-symbols-outlined text-lg">delete</span>
                                    </button>
                                </td>
                            </tr>
                        ))}
                        {products.length === 0 && (
                            <tr>
                                <td colSpan={5} className="p-8 text-center text-white/30">No products found. Add one to get started!</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AdminProducts;
