
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../utils/api';
import toast from 'react-hot-toast';
import { useWishlist } from '../context/WishlistContext';

import { useCart } from '../context/CartContext';
import type { Product } from '../types';

type Tab = 'dashboard' | 'orders' | 'collection' | 'wishlist' | 'settings';

const Profile: React.FC = () => {
    const [user, setUser] = useState<any>(null);
    const [orders, setOrders] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState<Tab>('dashboard');

    // Settings State
    const [editAddress, setEditAddress] = useState({
        street: '',
        city: '',
        state: '',
        zip: '',
        country: ''
    });

    const { wishlistItems, removeFromWishlist } = useWishlist();
    const { addToCart } = useCart();
    const navigate = useNavigate();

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

    // Card background gradients for Wishlist
    const cardGradients = [
        "from-[#2a2418] to-transparent", // Gold/Brown
        "from-[#1a1a2e] to-transparent", // Blue
        "from-[#1c1c1c] to-transparent"  // Neutral
    ];
    const getGradient = (index: number) => cardGradients[index % cardGradients.length];

    useEffect(() => {
        const fetchData = async () => {
            try {
                const profileRes = await api.get('/auth/profile');
                setUser(profileRes.data.user);

                // Initialize edit address
                if (profileRes.data.user.address) {
                    setEditAddress(profileRes.data.user.address);
                } else if (profileRes.data.user.shippingAddress) {
                    setEditAddress({
                        street: profileRes.data.user.shippingAddress.street || '',
                        city: profileRes.data.user.shippingAddress.city || '',
                        state: '',
                        zip: profileRes.data.user.shippingAddress.zip || '',
                        country: profileRes.data.user.shippingAddress.country || ''
                    });
                }

                const ordersRes = await api.get('/orders/user');
                setOrders(ordersRes.data);
            } catch (error: any) {
                console.error("Profile Error", error);
                if (error.response?.status === 401) {
                    navigate('/login');
                } else {
                    toast.error("Failed to load profile data");
                }
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        localStorage.removeItem('role');
        navigate('/login');
    };

    const handleAddressSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const res = await api.put('/auth/profile', { address: editAddress });
            setUser(res.data.user);
            toast.success('Address updated successfully');
        } catch (error) {
            console.error('Update Error', error);
            toast.error('Failed to update address');
        }
    };

    if (loading) return (
        <div className="bg-background-dark min-h-screen flex items-center justify-center">
            <div className="text-primary animate-pulse">Loading Profile...</div>
        </div>
    );

    if (!user) return null;

    // --- Derived Data ---
    const safeOrders = Array.isArray(orders) ? orders : [];
    const paidOrders = safeOrders.filter(o => o?.status === 'paid');

    const totalCollectionValue = paidOrders.reduce((acc: number, order: any) => acc + (Number(order.total) || 0), 0);

    // Calculate total timepieces owned (sum of quantities in paid orders)
    const timepiecesOwned = paidOrders.reduce((acc: number, order: any) => {
        if (!Array.isArray(order?.items)) return acc;
        return acc + order.items.reduce((sum: number, item: any) => sum + (Number(item?.qty) || 0), 0);
    }, 0);

    const pendingOrdersCount = safeOrders.filter((o: any) => o?.status === 'pending').length;
    const recentActivity = paidOrders.slice(0, 3);

    // Collect all purchased items for "My Collection"
    const collectionItems = paidOrders.flatMap(order =>
        (order.items || []).map((item: any) => ({ ...item, orderDate: order.createdAt }))
    );

    // --- Views ---

    const renderDashboard = () => (
        <div className="space-y-12 animate-fade-in">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                <div className="group relative overflow-hidden rounded-2xl border border-white/5 bg-surface-dark p-6 transition-all hover:border-primary/20 hover:bg-surface-highlight">
                    <div className="flex flex-col gap-1">
                        <span className="text-sm font-medium text-slate-400">Total Collection Value</span>
                        <span className="text-3xl font-bold text-white tracking-tight">${totalCollectionValue.toLocaleString()}</span>
                    </div>
                </div>
                <div className="group relative overflow-hidden rounded-2xl border border-white/5 bg-surface-dark p-6 transition-all hover:border-primary/20 hover:bg-surface-highlight">
                    <div className="flex flex-col gap-1">
                        <span className="text-sm font-medium text-slate-400">Timepieces Owned</span>
                        <span className="text-3xl font-bold text-white tracking-tight">{timepiecesOwned}</span>
                    </div>
                </div>
                <div className="group relative overflow-hidden rounded-2xl border border-white/5 bg-surface-dark p-6 transition-all hover:border-primary/20 hover:bg-surface-highlight">
                    <div className="flex flex-col gap-1">
                        <span className="text-sm font-medium text-slate-400">Pending Orders</span>
                        <span className="text-3xl font-bold text-white tracking-tight">{pendingOrdersCount}</span>
                    </div>
                </div>
                <div className="group relative overflow-hidden rounded-2xl border border-white/5 bg-surface-dark p-6 transition-all hover:border-primary/20 hover:bg-surface-highlight">
                    <div className="flex flex-col gap-1">
                        <span className="text-sm font-medium text-slate-400">Wishlist Items</span>
                        <span className="text-3xl font-bold text-white tracking-tight">{wishlistItems.length}</span>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                <div className="lg:col-span-2 flex flex-col gap-8">
                    {/* Recent Activity */}
                    <section>
                        <div className="mb-5 flex items-center justify-between">
                            <h2 className="text-2xl font-semibold text-white">Recent Activity</h2>
                            <button onClick={() => setActiveTab('orders')} className="text-sm text-primary hover:text-white transition-colors flex items-center gap-1">
                                View Full History
                                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                            </button>
                        </div>
                        <div className="flex flex-col gap-4">
                            {recentActivity.length > 0 ? recentActivity.map((order: any) => (
                                <div key={order._id} className="group relative flex flex-col gap-6 overflow-hidden rounded-2xl border border-white/5 bg-surface-dark p-5 transition-all hover:border-primary/30 sm:flex-row sm:items-center">
                                    <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-black/40">
                                        <img
                                            alt="Watch"
                                            className="h-full w-full object-cover opacity-90"
                                            src={order.items[0]?.image || 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80'}
                                        />
                                    </div>
                                    <div className="flex flex-1 flex-col justify-center gap-1">
                                        <div className="flex items-center gap-2 mb-1">
                                            <span className="rounded px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-emerald-500/10 text-emerald-500">PAID</span>
                                        </div>
                                        <h3 className="text-lg font-bold text-white">{order.items[0]?.name}</h3>
                                        <p className="text-xs text-slate-400">Order #{order._id.substring(0, 8)} • ${order.total.toLocaleString()}</p>
                                    </div>
                                    <div className="flex shrink-0">
                                        <a href={`/payment-success`} onClick={(e) => { e.preventDefault(); navigate('/payment-success', { state: { orderId: order._id } }); }} className="flex items-center justify-center gap-2 rounded-lg bg-white/5 hover:bg-primary hover:text-black border border-white/10 px-4 py-2 text-xs font-bold text-white transition-all">
                                            Receipt
                                        </a>
                                    </div>
                                </div>
                            )) : (
                                <div className="p-8 text-center border border-white/5 rounded-2xl bg-surface-dark">
                                    <p className="text-slate-500">No recent acquisitions.</p>
                                </div>
                            )}
                        </div>
                    </section>
                </div>

                {/* Sidebar Widgets (Concierge & Address Preview) */}
                <div className="flex flex-col gap-6">
                    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-b from-primary/20 to-surface-dark p-[1px]">
                        <div className="h-full rounded-2xl bg-surface-dark p-6 relative z-10 flex flex-col items-center text-center">
                            <div className="h-16 w-16 mb-4 rounded-full border-2 border-primary p-1">
                                <span className="material-symbols-outlined text-3xl text-gray-400 flex items-center justify-center h-full w-full bg-gray-700 rounded-full">support_agent</span>
                            </div>
                            <h3 className="text-lg font-bold text-white">Alexandre</h3>
                            <p className="text-sm text-primary mb-4">Your Personal Concierge</p>
                            <a href="mailto:concierge@chronos.luxury" className="w-full bg-primary hover:bg-white hover:text-black text-background-dark font-bold py-2 rounded-lg text-sm transition-colors">Contact Concierge</a>
                        </div>
                    </div>

                    <div className="rounded-2xl border border-white/5 bg-surface-dark p-6">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Saved Address</h3>
                            <button onClick={() => setActiveTab('settings')} className="text-xs text-primary hover:text-white transition-colors">Edit</button>
                        </div>
                        {user.address || user.shippingAddress ? (
                            <div className="text-sm text-slate-400">
                                <p className="text-white mb-1">{user.firstName} {user.lastName}</p>
                                <p>{(user.address?.street || user.shippingAddress?.street)}</p>
                                <p>{(user.address?.city || user.shippingAddress?.city)}, {(user.address?.country || user.shippingAddress?.country)}</p>
                            </div>
                        ) : (
                            <p className="text-sm text-slate-500">No address saved.</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );

    const renderOrderHistory = () => (
        <div className="animate-fade-in space-y-6">
            <h2 className="text-2xl font-semibold text-white">Order History</h2>
            <div className="space-y-4">
                {paidOrders.length > 0 ? paidOrders.map((order: any) => (
                    <div key={order._id} className="flex flex-col md:flex-row items-center gap-6 p-6 rounded-2xl bg-surface-dark border border-white/5 hover:border-primary/30 transition-colors">
                        <div className="h-20 w-20 bg-black/40 rounded-xl overflow-hidden shrink-0">
                            <img
                                alt="Product"
                                className="h-full w-full object-cover"
                                src={order.items[0]?.image}
                            />
                        </div>
                        <div className="flex-1 text-center md:text-left">
                            <h3 className="text-white font-bold text-lg">{order.items[0]?.name} {order.items.length > 1 && `+ ${order.items.length - 1} more`}</h3>
                            <p className="text-slate-400 text-sm">Order #{order._id}</p>
                            <div className="flex items-center justify-center md:justify-start gap-2 mt-2">
                                <span className="text-primary text-xs font-bold uppercase bg-primary/10 px-2 py-1 rounded">PAID</span>
                                <span className="text-slate-500 text-xs">{new Date(order.createdAt).toLocaleDateString()}</span>
                            </div>
                        </div>
                        <div className="text-right">
                            <p className="text-xl font-bold text-white mb-2">${order.total.toLocaleString()}</p>
                            <a href={`/payment-success`} onClick={(e) => { e.preventDefault(); navigate('/payment-success', { state: { orderId: order._id } }); }} className="inline-flex items-center justify-center px-4 py-2 border border-white/10 rounded-lg text-sm text-white hover:bg-white hover:text-black transition-colors w-full md:w-auto">
                                View Receipt
                            </a>
                        </div>
                    </div>
                )) : (
                    <div className="text-center py-20 bg-surface-dark rounded-2xl border border-white/5">
                        <span className="material-symbols-outlined text-4xl text-slate-600 mb-4">receipt_long</span>
                        <p className="text-slate-400">No orders found.</p>
                        <Link to="/" className="text-primary hover:underline mt-2 inline-block">Start Shopping</Link>
                    </div>
                )}
            </div>
        </div>
    );

    const renderCollection = () => (
        <div className="animate-fade-in space-y-6">
            <h2 className="text-2xl font-semibold text-white">My Collection</h2>
            {collectionItems.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {collectionItems.map((item: any, idx: number) => (
                        <div key={idx} className="bg-surface-dark rounded-2xl overflow-hidden border border-white/5 hover:border-primary/40 transition-all group">
                            <div className="aspect-square bg-black/40 relative overflow-hidden">
                                <img src={item.image} alt={item.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                                    <button className="w-full bg-primary text-background-dark font-bold py-2 rounded">View Details</button>
                                </div>
                            </div>
                            <div className="p-6">
                                <h3 className="text-white font-bold text-lg mb-1">{item.name}</h3>
                                <p className="text-slate-400 text-sm">Acquired on {new Date(item.orderDate).toLocaleDateString()}</p>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center py-20 bg-surface-dark rounded-2xl border border-white/5">
                    <span className="material-symbols-outlined text-4xl text-slate-600 mb-4">watch</span>
                    <p className="text-slate-400">Your collection is empty.</p>
                    <Link to="/" className="text-primary hover:underline mt-2 inline-block">Visit Boutique</Link>
                </div>
            )}
        </div>
    );

    const renderWishlist = () => (
        <div className="animate-fade-in space-y-6">
            <h2 className="text-2xl font-semibold text-white">Your Wishlist</h2>
            <p className="text-slate-400">Manage your curated list of desired timepieces.</p>

            {wishlistItems.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 text-center bg-surface-dark rounded-2xl border border-white/5">
                    <span className="material-symbols-outlined text-6xl text-white/10 mb-6">bookmark_border</span>
                    <h2 className="text-xl font-light text-white mb-4">Your wishlist is empty</h2>
                    <p className="text-slate-500 mb-8">Start curating your personal selection.</p>
                    <Link to="/" className="px-8 py-3 bg-white/5 border border-white/10 hover:bg-white/10 text-white font-medium rounded transition-colors uppercase tracking-widest text-sm">
                        Browse Collection
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {wishlistItems.map((item, index) => (
                        <div key={item.productId} className="glass-card rounded-xl overflow-hidden relative group flex flex-col bg-surface-dark border border-white/5">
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
                                </div>
                            </Link>
                            <div className="p-6 relative flex flex-col flex-grow">
                                <div className="space-y-1 mb-4 flex-grow">
                                    <p className="text-primary text-[10px] font-bold uppercase tracking-widest">Selected Timepiece</p>
                                    <Link to={`/product/${item.slug}`}>
                                        <h3 className="text-lg font-serif text-white hover:text-primary transition-colors">{item.name}</h3>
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
        </div>
    );

    const renderSettings = () => (
        <div className="animate-fade-in max-w-2xl">
            <h2 className="text-2xl font-semibold text-white mb-6">Settings & Preferences</h2>

            <div className="bg-surface-dark rounded-2xl border border-white/5 p-8">
                <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary">home</span>
                    Manage Address
                </h3>
                <form onSubmit={handleAddressSubmit} className="space-y-6">
                    <div>
                        <label className="block text-xs uppercase tracking-wider text-slate-400 mb-2">Street Address</label>
                        <input
                            type="text"
                            value={editAddress.street}
                            onChange={(e) => setEditAddress({ ...editAddress, street: e.target.value })}
                            className="w-full bg-background-dark border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary/50 transition-colors"
                            placeholder="123 Luxury Lane"
                        />
                    </div>
                    <div className="grid grid-cols-2 gap-6">
                        <div>
                            <label className="block text-xs uppercase tracking-wider text-slate-400 mb-2">City</label>
                            <input
                                type="text"
                                value={editAddress.city}
                                onChange={(e) => setEditAddress({ ...editAddress, city: e.target.value })}
                                className="w-full bg-background-dark border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary/50 transition-colors"
                            />
                        </div>
                        <div>
                            <label className="block text-xs uppercase tracking-wider text-slate-400 mb-2">State</label>
                            <input
                                type="text"
                                value={editAddress.state}
                                onChange={(e) => setEditAddress({ ...editAddress, state: e.target.value })}
                                className="w-full bg-background-dark border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary/50 transition-colors"
                            />
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-6">
                        <div>
                            <label className="block text-xs uppercase tracking-wider text-slate-400 mb-2">Zip Code</label>
                            <input
                                type="text"
                                value={editAddress.zip}
                                onChange={(e) => setEditAddress({ ...editAddress, zip: e.target.value })}
                                className="w-full bg-background-dark border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary/50 transition-colors"
                            />
                        </div>
                        <div>
                            <label className="block text-xs uppercase tracking-wider text-slate-400 mb-2">Country</label>
                            <input
                                type="text"
                                value={editAddress.country}
                                onChange={(e) => setEditAddress({ ...editAddress, country: e.target.value })}
                                className="w-full bg-background-dark border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary/50 transition-colors"
                            />
                        </div>
                    </div>
                    <button type="submit" className="bg-white text-black hover:bg-primary font-bold py-3 px-8 rounded-lg transition-colors uppercase tracking-wider text-sm">
                        Save Changes
                    </button>
                </form>
            </div>
        </div>
    );

    return (
        <div className="flex h-screen w-full overflow-hidden font-display text-slate-100 bg-background-dark selection:bg-primary/30 selection:text-primary">
            {/* Side Navigation */}
            <aside className="hidden lg:flex w-72 flex-col justify-between border-r border-white/5 bg-surface-dark/95 backdrop-blur-xl h-full p-6 transition-all duration-300">
                <div className="flex flex-col gap-8">
                    {/* Brand Logo Area */}
                    <Link to="/" className="flex items-center gap-3 px-2 group">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary to-[#b88622] text-background-dark shadow-lg shadow-primary/20 group-hover:scale-110 transition-transform">
                            <span className="material-symbols-outlined !text-[24px]">watch</span>
                        </div>
                        <span className="text-xl font-bold tracking-tight text-white group-hover:text-primary transition-colors">CHRONOS</span>
                    </Link>

                    {/* User Profile Snippet */}
                    <div className="group relative overflow-hidden rounded-xl bg-gradient-to-b from-white/5 to-white/[0.02] p-4 border border-white/5 transition-colors hover:border-primary/30">
                        <div className="flex items-center gap-4">
                            <div className="h-12 w-12 rounded-full bg-slate-700 flex items-center justify-center text-xl font-bold text-white ring-2 ring-primary/20">
                                {user?.firstName?.charAt(0) || 'U'}
                            </div>
                            <div className="flex flex-col">
                                <h3 className="text-sm font-semibold text-white">{user?.firstName} {user?.lastName}</h3>
                                <span className="text-xs font-medium text-primary tracking-wide uppercase">Prestige Member</span>
                            </div>
                        </div>
                        <div className="absolute -right-4 -top-4 h-16 w-16 bg-primary/10 blur-2xl rounded-full"></div>
                    </div>

                    {/* Navigation Links */}
                    <nav className="flex flex-col gap-2">
                        <button
                            onClick={() => setActiveTab('dashboard')}
                            className={`group flex items-center gap-3 rounded-lg px-4 py-3 transition-all duration-200 border-l-2 w-full text-left ${activeTab === 'dashboard' ? 'bg-primary/10 text-primary border-primary' : 'text-slate-400 hover:bg-white/5 hover:text-white border-transparent hover:border-white/20'}`}
                        >
                            <span className="material-symbols-outlined text-[20px]">dashboard</span>
                            <span className="text-sm font-medium">Dashboard</span>
                        </button>
                        <button
                            onClick={() => setActiveTab('orders')}
                            className={`group flex items-center gap-3 rounded-lg px-4 py-3 transition-all duration-200 border-l-2 w-full text-left ${activeTab === 'orders' ? 'bg-primary/10 text-primary border-primary' : 'text-slate-400 hover:bg-white/5 hover:text-white border-transparent hover:border-white/20'}`}
                        >
                            <span className="material-symbols-outlined text-[20px]">receipt_long</span>
                            <span className="text-sm font-medium">Order History</span>
                        </button>
                        <button
                            onClick={() => setActiveTab('collection')}
                            className={`group flex items-center gap-3 rounded-lg px-4 py-3 transition-all duration-200 border-l-2 w-full text-left ${activeTab === 'collection' ? 'bg-primary/10 text-primary border-primary' : 'text-slate-400 hover:bg-white/5 hover:text-white border-transparent hover:border-white/20'}`}
                        >
                            <span className="material-symbols-outlined text-[20px]">watch</span>
                            <span className="text-sm font-medium">My Collection</span>
                        </button>
                        <button
                            onClick={() => setActiveTab('wishlist')}
                            className={`group flex items-center gap-3 rounded-lg px-4 py-3 transition-all duration-200 border-l-2 w-full text-left ${activeTab === 'wishlist' ? 'bg-primary/10 text-primary border-primary' : 'text-slate-400 hover:bg-white/5 hover:text-white border-transparent hover:border-white/20'}`}
                        >
                            <span className="material-symbols-outlined text-[20px]">favorite</span>
                            <span className="text-sm font-medium">Wishlist</span>
                        </button>
                        <button
                            onClick={() => setActiveTab('settings')}
                            className={`group flex items-center gap-3 rounded-lg px-4 py-3 transition-all duration-200 border-l-2 w-full text-left ${activeTab === 'settings' ? 'bg-primary/10 text-primary border-primary' : 'text-slate-400 hover:bg-white/5 hover:text-white border-transparent hover:border-white/20'}`}
                        >
                            <span className="material-symbols-outlined text-[20px]">settings</span>
                            <span className="text-sm font-medium">Settings</span>
                        </button>
                    </nav>
                </div>

                <button onClick={handleLogout} className="group flex w-full items-center justify-center gap-2 rounded-lg border border-white/10 px-4 py-3 text-sm font-medium text-slate-400 transition-colors hover:border-primary/50 hover:bg-primary/5 hover:text-primary">
                    <span className="material-symbols-outlined text-[20px]">logout</span>
                    <span>Sign Out</span>
                </button>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 overflow-y-auto bg-background-dark relative">
                {/* Background Ambient Glows */}
                <div className="pointer-events-none absolute left-0 top-0 h-[500px] w-full bg-gradient-to-b from-primary/5 via-transparent to-transparent opacity-50"></div>

                <div className="mx-auto max-w-7xl px-8 py-10">
                    {/* Welcome Header */}
                    <header className="mb-10 flex flex-wrap items-end justify-between gap-6">
                        <div className="flex flex-col gap-2">
                            <h1 className="text-4xl font-light text-white tracking-tight">Welcome back, <span className="font-medium text-primary">{user?.firstName}</span></h1>
                            <p className="text-slate-400 font-light">Manage your exquisite collection and concierge requests.</p>
                        </div>
                        <div className="flex items-center gap-4">
                            <button className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-white backdrop-blur-md hover:bg-white/10 transition-colors">
                                <span className="material-symbols-outlined text-[18px] text-primary">diamond</span>
                                <span>Prestige Gold Tier</span>
                            </button>
                            {/* Mobile Logout */}
                            <button onClick={handleLogout} className="lg:hidden text-slate-400 hover:text-white">
                                <span className="material-symbols-outlined">logout</span>
                            </button>
                        </div>
                    </header>

                    {/* Tab Content */}
                    {activeTab === 'dashboard' && renderDashboard()}
                    {activeTab === 'orders' && renderOrderHistory()}
                    {activeTab === 'collection' && renderCollection()}
                    {activeTab === 'wishlist' && renderWishlist()}
                    {activeTab === 'settings' && renderSettings()}
                </div>
            </main>
        </div>
    );
};

export default Profile;
