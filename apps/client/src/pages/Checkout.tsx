import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Watch, ShieldCheck, CheckCircle, ChevronRight, Lock, HelpCircle, Edit2, Save } from 'lucide-react';
import { useCart } from '../context/CartContext';
import toast from 'react-hot-toast';
import api from '../utils/api';

declare global {
    interface Window {
        Razorpay: any;
    }
}

const Checkout: React.FC = () => {
    const { cartItems, totalAmount, coupon, discountAmount, finalTotal, applyCoupon, removeCoupon, clearCart } = useCart();
    const [couponCode, setCouponCode] = useState('');
    const [isProcessing, setIsProcessing] = useState(false);
    const navigate = useNavigate();

    // User Profile State
    const [loadingProfile, setLoadingProfile] = useState(true);
    const [isEditingAddress, setIsEditingAddress] = useState(false);
    const [userInfo, setUserInfo] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        address: {
            street: '',
            city: '',
            state: '',
            zip: '',
            country: ''
        }
    });

    useEffect(() => {
        fetchUserProfile();
    }, []);

    const fetchUserProfile = async () => {
        try {
            const response = await api.get('/auth/profile');
            if (response.data.user) {
                const { firstName, lastName, email, phone, address } = response.data.user;
                setUserInfo({
                    firstName: firstName || '',
                    lastName: lastName || '',
                    email: email || '',
                    phone: phone || '',
                    address: {
                        street: address?.street || '',
                        city: address?.city || '',
                        state: address?.state || '',
                        zip: address?.zip || '',
                        country: address?.country || ''
                    }
                });
                // If address is missing, start in edit mode
                if (!address?.street) setIsEditingAddress(true);
            }
        } catch (error: any) {
            console.error('Error fetching profile:', error);
            if (error.response && error.response.status === 401) {
                toast.error("Please login to continue");
                navigate('/login?returnTo=/checkout');
            }
        } finally {
            setLoadingProfile(false);
        }
    };

    const handleSaveAddress = async () => {
        try {
            await api.put('/auth/profile', userInfo);
            setIsEditingAddress(false);
            toast.success("Shipping details saved");
        } catch (error) {
            console.error('Error saving profile:', error);
            toast.error("Failed to save shipping details");
        }
    };

    const handleInputChange = (field: string, value: string) => {
        if (field.includes('.')) {
            const [parent, child] = field.split('.');
            setUserInfo(prev => ({
                ...prev,
                [parent]: {
                    ...prev[parent as keyof typeof prev] as any,
                    [child]: value
                }
            }));
        } else {
            setUserInfo(prev => ({ ...prev, [field]: value }));
        }
    };

    const handleApplyCoupon = async () => {
        if (!couponCode.trim()) return;
        const result = await applyCoupon(couponCode);
        if (result.success) {
            toast.success(result.message);
            setCouponCode('');
        } else {
            toast.error(result.message);
        }
    };

    const handleRazorpayPayment = async () => {
        if (!userInfo.address.street || !userInfo.phone) {
            toast.error("Please save valid shipping details first");
            setIsEditingAddress(true);
            return;
        }

        setIsProcessing(true);

        try {
            // 1. Create Order
            const { data: orderData } = await api.post('/orders/create', {
                items: cartItems,
                shippingAddress: userInfo,
                amount: finalTotal,
                currency: 'USD'
            });

            const options = {
                key: orderData.key_id || import.meta.env.VITE_RAZORPAY_KEY_ID,
                amount: orderData.amount,
                currency: orderData.currency,
                name: "Chronos Timepieces",
                description: "Luxury Watch Purchase",
                image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCkqSwMjUPrUPyWJJh7OHkPN_ZnH38whh2fT8FfUKM6ZUyj6sKLgthbrWFvNjGByOIZYfEvPevS4v2xXCavVYa9FCY-gw7RRq8vuwGgBVbKii5dgnFn4Z-31ULGhQhAppYAVFmAdobfMk0_KPzmxz9fukhiqaHL1hiYFcaCbZSCzgyrIj9OqfxVPvgBcY5nU-BEjvSV1DFNomYdKVRZsh3X6k0VPnfGwwtqhriCCj5zDvk8qKKIDwKUgqx5blJS23DZAu1Ea4-5DQ",
                order_id: orderData.id, // Razorpay Order ID
                handler: async function (response: any) {
                    try {
                        // 2. Verify Payment
                        const verifyRes = await api.post('/orders/verify', {
                            razorpay_order_id: response.razorpay_order_id,
                            razorpay_payment_id: response.razorpay_payment_id,
                            razorpay_signature: response.razorpay_signature
                        });

                        if (verifyRes.data.success) {
                            toast.success("Payment Successful! Order Confirmed.");
                            clearCart();
                            navigate('/payment-success', { state: { orderId: verifyRes.data.orderId } });
                        } else {
                            toast.error("Payment verification failed");
                        }
                    } catch (err) {
                        toast.error("Payment verification failed");
                    }
                },
                prefill: {
                    name: `${userInfo.firstName} ${userInfo.lastName}`,
                    email: userInfo.email,
                    contact: userInfo.phone
                },
                theme: {
                    color: "#eead2b"
                }
            };

            const rzp = new window.Razorpay(options);
            rzp.on('payment.failed', function (response: any) {
                toast.error(response.error.description);
            });
            rzp.open();

        } catch (error) {
            console.error("Payment Error:", error);
            toast.error("Something went wrong with payment");
        } finally {
            setIsProcessing(false);
        }
    };

    if (cartItems.length === 0) {
        return (
            <div className="min-h-screen bg-background-dark text-white flex flex-col items-center justify-center">
                <h1 className="text-3xl font-bold mb-4">Your cart is empty</h1>
                <Link to="/" className="text-primary hover:underline">Return to Shop</Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background-dark text-white font-body overflow-x-hidden flex flex-col antialiased selection:bg-primary/30 selection:text-white">
            {/* Navbar */}
            <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-[#121212]/95 backdrop-blur supports-[backdrop-filter]:bg-[#121212]/60">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex h-16 items-center justify-between">
                        <Link to="/" className="flex items-center gap-3">
                            <div className="size-8 text-primary">
                                <Watch className="w-8 h-8" />
                            </div>
                            <h2 className="text-white text-xl font-bold tracking-[0.2em] uppercase">CHRONOS</h2>
                        </Link>
                        <div className="hidden md:flex items-center gap-2 text-sm font-medium text-gray-400">
                            <span className="flex items-center gap-1 text-primary">
                                <span className="material-symbols-outlined text-[18px]">local_shipping</span>
                                Shipping
                            </span>
                            <ChevronRight className="w-4 h-4" />
                            <span className="flex items-center gap-1 text-white">
                                <WalletIcon className="w-4 h-4" />
                                Payment
                            </span>
                            <ChevronRight className="w-4 h-4" />
                            <span className="flex items-center gap-1">
                                <ShieldCheck className="w-4 h-4" />
                                Review
                            </span>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="hidden sm:flex items-center gap-2 text-xs text-gray-400">
                                <Lock className="w-4 h-4 text-primary" />
                                SSL Encrypted
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            <main className="flex-grow container mx-auto px-4 py-8 sm:px-6 lg:px-8 pt-24">
                <div className="lg:grid lg:grid-cols-12 lg:gap-x-12 xl:gap-x-16">
                    {/* Left Column: Checkout Forms */}
                    <div className="lg:col-span-7 space-y-10">
                        {/* Header for Mobile */}
                        <div className="md:hidden pb-4">
                            <div className="flex items-center gap-2 text-xs font-medium text-gray-400 mb-2">
                                <span className="text-primary">Shipping</span>
                                <span>/</span>
                                <span className="text-white">Payment</span>
                                <span>/</span>
                                <span>Review</span>
                            </div>
                            <h1 className="text-3xl font-light tracking-tight text-white">Secure Checkout</h1>
                        </div>
                        <div className="hidden md:block">
                            <h1 className="text-4xl font-light tracking-tight text-white mb-2">Payment Details</h1>
                            <p className="text-gray-400">Complete your purchase of luxury timepieces.</p>
                        </div>

                        {/* Contact Info Section */}
                        <div className={`rounded-xl border ${isEditingAddress ? 'border-primary/50 bg-surface-dark' : 'border-white/10 bg-surface-dark/40'} p-6 transition-all`}>
                            <div className="flex items-center justify-between mb-4">
                                <h2 className="text-lg font-medium text-white flex items-center gap-2">
                                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/20 text-xs font-bold text-primary">1</span>
                                    Contact & Shipping
                                </h2>
                                {!isEditingAddress && (
                                    <button onClick={() => setIsEditingAddress(true)} className="text-sm font-medium text-primary hover:text-primary/80 flex items-center gap-1">
                                        <Edit2 className="w-3 h-3" /> Edit
                                    </button>
                                )}
                            </div>

                            {loadingProfile ? (
                                <div className="text-gray-500 text-sm">Loading profile...</div>
                            ) : isEditingAddress ? (
                                <div className="space-y-4 animate-in fade-in slide-in-from-top-2">
                                    <div className="grid grid-cols-2 gap-4">
                                        <input
                                            type="text"
                                            placeholder="First Name"
                                            value={userInfo.firstName}
                                            onChange={(e) => handleInputChange('firstName', e.target.value)}
                                            className="w-full bg-background-dark border border-white/10 rounded-lg px-4 py-2 text-white focus:border-primary outline-none"
                                        />
                                        <input
                                            type="text"
                                            placeholder="Last Name"
                                            value={userInfo.lastName}
                                            onChange={(e) => handleInputChange('lastName', e.target.value)}
                                            className="w-full bg-background-dark border border-white/10 rounded-lg px-4 py-2 text-white focus:border-primary outline-none"
                                        />
                                    </div>
                                    <input
                                        type="tel"
                                        placeholder="Phone Number"
                                        value={userInfo.phone}
                                        onChange={(e) => handleInputChange('phone', e.target.value)}
                                        className="w-full bg-background-dark border border-white/10 rounded-lg px-4 py-2 text-white focus:border-primary outline-none"
                                    />
                                    <input
                                        type="text"
                                        placeholder="Street Address"
                                        value={userInfo.address.street}
                                        onChange={(e) => handleInputChange('address.street', e.target.value)}
                                        className="w-full bg-background-dark border border-white/10 rounded-lg px-4 py-2 text-white focus:border-primary outline-none"
                                    />
                                    <div className="grid grid-cols-2 gap-4">
                                        <input
                                            type="text"
                                            placeholder="City"
                                            value={userInfo.address.city}
                                            onChange={(e) => handleInputChange('address.city', e.target.value)}
                                            className="w-full bg-background-dark border border-white/10 rounded-lg px-4 py-2 text-white focus:border-primary outline-none"
                                        />
                                        <input
                                            type="text"
                                            placeholder="State"
                                            value={userInfo.address.state}
                                            onChange={(e) => handleInputChange('address.state', e.target.value)}
                                            className="w-full bg-background-dark border border-white/10 rounded-lg px-4 py-2 text-white focus:border-primary outline-none"
                                        />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <input
                                            type="text"
                                            placeholder="ZIP Code"
                                            value={userInfo.address.zip}
                                            onChange={(e) => handleInputChange('address.zip', e.target.value)}
                                            className="w-full bg-background-dark border border-white/10 rounded-lg px-4 py-2 text-white focus:border-primary outline-none"
                                        />
                                        <input
                                            type="text"
                                            placeholder="Country"
                                            value={userInfo.address.country}
                                            onChange={(e) => handleInputChange('address.country', e.target.value)}
                                            className="w-full bg-background-dark border border-white/10 rounded-lg px-4 py-2 text-white focus:border-primary outline-none"
                                        />
                                    </div>
                                    <button
                                        onClick={handleSaveAddress}
                                        className="w-full py-2 bg-primary/20 text-primary hover:bg-primary/30 rounded-lg font-medium flex items-center justify-center gap-2 transition-colors"
                                    >
                                        <Save className="w-4 h-4" /> Save & Continue
                                    </button>
                                </div>
                            ) : (
                                <div className="mt-4 pl-8 text-sm text-gray-400 space-y-1">
                                    <p className="text-white font-medium">{userInfo.firstName} {userInfo.lastName}</p>
                                    <p>{userInfo.email}</p>
                                    <p>{userInfo.phone}</p>
                                    <p>{userInfo.address.street}, {userInfo.address.city}</p>
                                    <p>{userInfo.address.state}, {userInfo.address.zip}, {userInfo.address.country}</p>
                                </div>
                            )}
                        </div>

                        {/* Payment Section */}
                        <div className="space-y-6">
                            <div className="flex items-center gap-2 mb-6">
                                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-background-dark">2</span>
                                <h2 className="text-xl font-medium text-white">Payment Method</h2>
                            </div>

                            {/* Payment Tabs */}
                            <div className="grid grid-cols-1 gap-3 p-1 bg-surface-dark rounded-lg border border-white/10">
                                <button className="relative flex items-center justify-center gap-2 rounded-md bg-primary/10 py-4 text-sm font-medium text-primary shadow-sm border border-primary/20 ring-1 ring-primary/20">
                                    <span className="font-bold">Razorpay</span> Secure Payment
                                </button>
                            </div>

                            <div className="pt-6 border-t border-white/10">
                                <button
                                    onClick={handleRazorpayPayment}
                                    disabled={isProcessing || isEditingAddress}
                                    className="group relative flex w-full items-center justify-center gap-3 overflow-hidden rounded-lg bg-gradient-to-r from-[#D4AF37] to-[#F2C94C] hover:from-[#c5a028] hover:to-[#e0b83e] px-8 py-4 text-base font-bold text-background-dark shadow-lg shadow-primary/20 transition-all hover:shadow-primary/40 focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    <span className="relative z-10">{isProcessing ? 'Processing Payment...' : isEditingAddress ? 'Save Address to Pay' : `Pay $${finalTotal.toLocaleString()}`}</span>
                                    {!isProcessing && !isEditingAddress && <span className="material-symbols-outlined relative z-10 font-bold">arrow_forward</span>}
                                    <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent z-0"></div>
                                </button>
                                <p className="mt-4 text-center text-xs text-gray-500 flex justify-center items-center gap-1">
                                    <Lock className="w-3 h-3" />
                                    Payments are secure and encrypted via Razorpay.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Order Summary (Sticky) */}
                    <div className="mt-10 lg:mt-0 lg:col-span-5">
                        <div className="sticky top-24 glass-card rounded-2xl p-6 shadow-2xl border border-white/10">
                            <h2 className="text-lg font-medium text-white mb-6">Order Summary</h2>

                            {/* Product List */}
                            <div className="space-y-4 mb-6 max-h-96 overflow-y-auto scrollbar-hide">
                                {cartItems.map((item) => (
                                    <div key={item.productId} className="flex gap-4 pb-4 border-b border-white/5 last:border-0 last:pb-0">
                                        <div className="relative h-20 w-16 flex-shrink-0 overflow-hidden rounded-lg bg-background-dark border border-white/10">
                                            {item.image ? (
                                                <img src={item.image} alt={item.name} className="h-full w-full object-cover object-center" />
                                            ) : (
                                                <div className="h-full w-full flex items-center justify-center bg-gray-800 text-xs text-gray-500">No Img</div>
                                            )}
                                        </div>
                                        <div className="flex flex-1 flex-col justify-center">
                                            <div className="flex justify-between items-start">
                                                <div>
                                                    <h3 className="text-sm font-medium text-white">{item.name}</h3>
                                                    <p className="mt-1 text-xs text-primary">Qty: {item.qty}</p>
                                                </div>
                                                <p className="text-sm font-medium text-white">${(item.price * item.qty).toLocaleString()}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Coupon Section */}
                            <div className="mb-6">
                                {!coupon ? (
                                    <div className="flex gap-2">
                                        <input
                                            type="text"
                                            value={couponCode}
                                            onChange={(e) => setCouponCode(e.target.value)}
                                            placeholder="Coupon Code"
                                            className="w-full bg-background-dark/50 border border-white/10 rounded-lg px-4 py-2 text-white text-sm focus:outline-none focus:border-primary transition-colors"
                                        />
                                        <button
                                            onClick={handleApplyCoupon}
                                            disabled={!couponCode.trim()}
                                            className="bg-primary hover:bg-white hover:text-black text-background-dark px-4 py-2 rounded-lg text-sm font-bold transition-all disabled:opacity-50"
                                        >
                                            Apply
                                        </button>
                                    </div>
                                ) : (
                                    <div className="bg-green-900/20 border border-green-800/50 rounded-lg p-3 flex justify-between items-center">
                                        <span className="text-green-400 text-sm font-medium">
                                            Coupon applied: {coupon.code}
                                        </span>
                                        <button onClick={removeCoupon} className="text-red-400 hover:text-red-300 text-xs underline">
                                            Remove
                                        </button>
                                    </div>
                                )}
                            </div>

                            {/* Authenticity Badge */}
                            <div className="flex items-center gap-3 mb-6 bg-primary/5 p-3 rounded-lg border border-primary/10">
                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                                    <CheckCircle className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-sm font-semibold text-primary">Certified Authenticity</p>
                                    <p className="text-xs text-gray-400">Verified by Chronos master watchmakers</p>
                                </div>
                            </div>

                            {/* Price Breakdown */}
                            <dl className="space-y-4 text-sm">
                                <div className="flex items-center justify-between">
                                    <dt className="text-gray-400">Subtotal</dt>
                                    <dd className="font-medium text-white">${totalAmount.toLocaleString()}</dd>
                                </div>
                                {coupon && (
                                    <div className="flex items-center justify-between text-green-400">
                                        <dt>Discount</dt>
                                        <dd className="font-medium">-${discountAmount.toLocaleString()}</dd>
                                    </div>
                                )}
                                <div className="flex items-center justify-between">
                                    <dt className="text-gray-400 flex items-center gap-1">
                                        Shipping
                                        <HelpCircle className="w-3 h-3 text-gray-600" />
                                    </dt>
                                    <dd className="font-medium text-primary">Free (Insured)</dd>
                                </div>
                                <div className="flex items-center justify-between border-t border-white/10 pt-4">
                                    <dt className="text-base font-bold text-white">Total</dt>
                                    <dd className="text-xl font-bold text-white font-mono tracking-tight">${finalTotal.toLocaleString()}</dd>
                                </div>
                            </dl>
                        </div>
                    </div>
                </div>
            </main>

            <footer className="mt-12 border-t border-white/10 bg-background-dark py-12">
                <div className="container mx-auto px-4 text-center sm:px-6 lg:px-8">
                    <p className="text-sm text-gray-500">© 2024 Chronos. All rights reserved.</p>
                    <div className="mt-4 flex justify-center gap-6 text-sm text-gray-600">
                        <a className="hover:text-primary transition-colors" href="#">Privacy Policy</a>
                        <a className="hover:text-primary transition-colors" href="#">Terms of Service</a>
                        <a className="hover:text-primary transition-colors" href="#">Contact Support</a>
                    </div>
                </div>
            </footer>
        </div>
    );
};

// Helper Icon Component
const WalletIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4" />
        <path d="M3 5v14a2 2 0 0 0 2 2h16v-5" />
        <path d="M18 12a2 2 0 0 0 0 4h4v-4Z" />
    </svg>
);

export default Checkout;
