
import React, { useEffect, useState } from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import api from '../utils/api';
import toast from 'react-hot-toast';

const PaymentSuccess: React.FC = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const orderId = location.state?.orderId;
    const [order, setOrder] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!orderId) {
            navigate('/');
            return;
        }

        const fetchOrder = async () => {
            try {
                const res = await api.get(`/orders/${orderId}`);
                setOrder(res.data);
            } catch (error) {
                console.error('Error fetching order:', error);
                toast.error('Failed to load order details');
            } finally {
                setLoading(false);
            }
        };

        fetchOrder();
    }, [orderId, navigate]);

    const handleDownloadReceipt = async () => {
        if (!orderId) {
            toast.error("Order ID needed for receipt");
            return;
        }
        try {
            const response = await api.get(`/orders/${orderId}/receipt`, {
                responseType: 'blob',
            });

            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', `receipt_${orderId}.pdf`);
            document.body.appendChild(link);
            link.click();
            link.parentNode?.removeChild(link);
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error('Download Receipt Error', error);
            toast.error("Could not download receipt");
        }
    };

    const handleWhatsAppShare = () => {
        const message = encodeURIComponent(`I just secured a masterpiece from Chronos! Order #${orderId?.substring(0, 8) || ''}. Excitement levels: High.`);
        window.open(`https://wa.me/?text=${message}`, '_blank');
    };

    if (loading) {
        return (
            <div className="bg-background-dark min-h-screen flex items-center justify-center">
                <div className="text-primary animate-pulse">Loading Order Details...</div>
            </div>
        );
    }

    if (!order) return null;

    return (
        <div className="bg-background-light dark:bg-background-dark font-sans text-slate-900 dark:text-slate-100 selection:bg-primary/30 min-h-screen flex flex-col">
            <div className="fixed inset-0 z-0 pointer-events-none">
                <div className="absolute inset-0 bg-cover bg-center opacity-20 mix-blend-overlay" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCzZCit69ENRIUiTIj4FQ4Gb-kkFgfRiy2vr23xwW6UAQOPqbVhmNZ1tJMVOe7uXwUfCDxOJf400EZpLV3dWM7FOq9MJ8Q1b4nZ3xmWoV0FmbIVAKXE7Dm6tKHO1AsAfMU4h8JYlufUWYs8iKXElW8qf_2SKtetJV_CQz3vuIq1Hm3SKO4LRwd03jEJ43WH8VgpSiG4ZG5o6LeVkiyEjXen7TqzebX5uPuDn6bILywyMKwUaZ1N2pSORDJixOnHsxjpMislMo2-Pw')" }}></div>
                <div className="absolute inset-0 bg-gradient-to-b from-background-dark via-background-dark/95 to-background-dark"></div>
                <div className="absolute inset-0 bg-bokeh"></div>
            </div>

            <main className="relative z-10 flex-grow flex items-center justify-center py-16 px-4">
                <div className="w-full max-w-4xl mx-auto animate-scale-in">
                    <div className="text-center mb-12 relative">
                        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 gold-leaf-bg animate-pulse-slow pointer-events-none"></div>
                        <div className="relative inline-flex items-center justify-center w-24 h-24 rounded-full border border-primary/30 bg-primary/5 backdrop-blur-sm mb-8 shadow-[0_0_30px_rgba(238,173,43,0.15)]">
                            <span className="material-symbols-outlined text-5xl text-primary drop-shadow-[0_0_10px_rgba(238,173,43,0.5)]">check</span>
                        </div>
                        <h1 className="font-display text-4xl md:text-5xl text-white mb-4 tracking-tight">Purchase Confirmed</h1>
                        <p className="text-primary font-display italic text-xl md:text-2xl font-light tracking-wide opacity-90">Your horological journey begins.</p>
                        <div className="h-px w-24 bg-gradient-to-r from-transparent via-primary/40 to-transparent mx-auto mt-8"></div>
                    </div>

                    <div className="glass-card rounded-xl overflow-hidden mb-12">
                        <div className="p-8 md:p-10">
                            {/* Order Items List */}
                            <div className="flex flex-col gap-8">
                                {order.items.map((item: any) => (
                                    <div key={item.productId} className="flex flex-col md:flex-row gap-10 items-center md:items-start border-b border-white/5 pb-8 last:border-0 last:pb-0">
                                        <div className="w-full md:w-1/3 aspect-square rounded-lg overflow-hidden border border-white/10 relative group">
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10"></div>
                                            <img
                                                alt={item.name}
                                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                                src={item.image || 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80'}
                                            />
                                            <div className="absolute bottom-4 left-4 z-20">
                                                <span className="text-[10px] uppercase tracking-widest text-white/60 block mb-1">Model Reference</span>
                                                <span className="text-white font-display text-lg">{item.productId.substring(0, 8)}</span>
                                            </div>
                                        </div>
                                        <div className="w-full md:w-2/3 flex flex-col justify-between h-full">
                                            <div>
                                                <div className="flex justify-between items-start mb-6">
                                                    <div>
                                                        <h3 className="text-white font-display text-2xl mb-2">{item.name}</h3>
                                                        <p className="text-white/40 text-sm uppercase tracking-widest">Qty: {item.qty}</p>
                                                    </div>
                                                    <div className="text-right">
                                                        <span className="block text-primary text-xl font-display">${item.price.toLocaleString()}</span>
                                                        <span className="text-emerald-500 text-xs flex items-center justify-end gap-1 mt-1">
                                                            <span className="material-symbols-outlined text-[14px]">verified</span>
                                                            Paid
                                                        </span>
                                                    </div>
                                                </div>
                                                <div className="grid grid-cols-2 gap-6 py-6 border-t border-white/5 border-b mb-6">
                                                    <div>
                                                        <span className="block text-[10px] uppercase tracking-widest text-white/40 mb-2">Order Number</span>
                                                        <span className="text-white font-mono text-sm tracking-wider">#{order._id.substring(0, 8)}</span>
                                                    </div>
                                                    <div>
                                                        <span className="block text-[10px] uppercase tracking-widest text-white/40 mb-2">Estimated Arrival</span>
                                                        <span className="text-white font-display text-sm">
                                                            {new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toLocaleDateString()} — {new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toLocaleDateString()}
                                                        </span>
                                                    </div>
                                                    <div className="col-span-2">
                                                        <span className="block text-[10px] uppercase tracking-widest text-white/40 mb-2">Delivery Method</span>
                                                        <div className="flex items-center gap-2 text-white/80">
                                                            <span className="material-symbols-outlined text-primary text-sm">local_shipping</span>
                                                            <span className="text-sm">Insured White-Glove Concierge Service</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Total Summary */}
                            <div className="mt-6 flex justify-end items-center gap-4 text-white">
                                <span className="uppercase tracking-widest text-sm text-white/60">Total Paid:</span>
                                <span className="font-display text-2xl text-primary">${order.total.toLocaleString()}</span>
                            </div>

                            <div className="bg-primary/5 rounded border border-primary/10 p-4 flex items-start gap-3 mt-8">
                                <span className="material-symbols-outlined text-primary text-lg mt-0.5">support_agent</span>
                                <div>
                                    <h4 className="text-white text-sm font-medium mb-1">Personal Concierge Assigned</h4>
                                    <p className="text-white/50 text-xs leading-relaxed">
                                        Your dedicated liaison will manually finalize the logistics to ensure discrete and secure handover. We will contact you via WhatsApp shortly.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
                        <button onClick={handleDownloadReceipt} className="w-full md:w-auto px-8 py-4 rounded border border-white/10 hover:border-white/30 text-white/70 hover:text-white hover:bg-white/5 transition-all text-xs uppercase font-bold tracking-widest flex items-center justify-center gap-3 group">
                            <span className="material-symbols-outlined text-lg group-hover:scale-110 transition-transform">receipt_long</span>
                            Download Formal Receipt
                        </button>
                        <button onClick={handleWhatsAppShare} className="w-full md:w-auto px-8 py-4 rounded bg-primary hover:brightness-110 text-background-dark text-xs uppercase font-bold tracking-widest transition-all shadow-[0_0_20px_rgba(238,173,43,0.2)] hover:shadow-[0_0_30px_rgba(238,173,43,0.4)] flex items-center justify-center gap-3">
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"></path></svg>
                            Share on WhatsApp
                        </button>
                    </div>

                    <div className="mt-8 text-center">
                        <Link to="/" className="text-white/30 hover:text-primary text-[10px] uppercase tracking-[0.2em] transition-colors hover:underline">Return to Home</Link>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default PaymentSuccess;
