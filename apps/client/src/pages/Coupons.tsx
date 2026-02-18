import React, { useEffect, useState } from 'react';
import Header from '../components/Header';
import type { Coupon } from '../types';
import toast from 'react-hot-toast';
import Footer from '../components/home/Footer';

const Coupons: React.FC = () => {
    const [coupons, setCoupons] = useState<Coupon[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCoupons = async () => {
            try {
                const response = await fetch('http://localhost:5000/api/coupons');
                if (response.ok) {
                    const data = await response.json();
                    setCoupons(data);
                }
            } catch (error) {
                console.error('Error fetching coupons:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchCoupons();
    }, []);

    const copyToClipboard = (code: string) => {
        navigator.clipboard.writeText(code);
        toast.success(`Coupon ${code} copied to clipboard`);
    };

    return (
        <div className="bg-background-light dark:bg-background-dark font-display text-white min-h-screen flex flex-col selection:bg-primary/30">
            <Header />

            {/* Hero Section */}
            <section className="relative h-[40vh] min-h-[400px] w-full flex items-center justify-center overflow-hidden border-b border-primary/10 mt-16">
                <div className="absolute inset-0 z-0 opacity-40 parallax-bg" style={{
                    backgroundImage: `linear-gradient(to bottom, rgba(18,18,18,0.8), rgba(18,18,18,1)), url('https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?q=80&w=2574&auto=format&fit=crop')`,
                    backgroundAttachment: 'fixed',
                    backgroundPosition: 'center',
                    backgroundSize: 'cover'
                }}>
                </div>
                <div className="relative z-10 text-center px-4 max-w-4xl">
                    <span className="text-primary text-xs uppercase tracking-[0.4em] mb-4 block font-medium">By Invitation Only</span>
                    <h2 className="font-serif text-4xl md:text-6xl text-white mb-6 leading-tight">Private Invitations & <br />Curated Offers</h2>
                    <div className="h-[1px] w-24 bg-primary/40 mx-auto mb-6"></div>
                    <p className="text-white/60 font-light text-lg max-w-2xl mx-auto italic">
                        An exclusive collection of heritage privileges and bespoke opportunities reserved for the discerning collector.
                    </p>
                </div>
            </section>

            <main className="mx-auto w-full max-w-7xl px-6 py-20 flex-grow">
                {loading ? (
                    <div className="flex justify-center py-20">
                        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
                    </div>
                ) : coupons.length === 0 ? (
                    <div className="text-center text-gray-400 py-20">No active offers available at this time.</div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {coupons.map((coupon) => (
                            <div key={coupon.code} className="glass-card rounded-lg p-8 flex flex-col justify-between group">
                                <div>
                                    <div className="flex justify-between items-start mb-8">
                                        <span className="text-primary/60 text-[10px] uppercase tracking-widest font-bold border border-primary/20 px-2 py-1 rounded">
                                            {coupon.type === 'percentage' ? 'Privilege Tier' : coupon.type === 'free_shipping' ? 'Concierge' : 'Credit'}
                                        </span>
                                        <span className="material-symbols-outlined text-primary/40 group-hover:text-primary transition-colors">
                                            {coupon.type === 'percentage' ? 'workspace_premium' : coupon.type === 'free_shipping' ? 'local_shipping' : 'diamond'}
                                        </span>
                                    </div>
                                    <h3 className="font-serif text-2xl text-white mb-3">{coupon.title || 'Exclusive Offer'}</h3>
                                    <p className="text-white/50 text-sm leading-relaxed mb-6">
                                        {coupon.description || `Enjoy a special ${coupon.type === 'percentage' ? `${coupon.value}%` : `$${coupon.value}`} benefit on your next acquisition.`}
                                    </p>
                                    <div className="bg-black/40 border border-white/5 rounded p-4 mb-8 flex items-center justify-between">
                                        <code className="text-primary font-display text-lg tracking-widest uppercase">{coupon.code}</code>
                                        <span className="text-[10px] uppercase text-white/30 tracking-tighter">
                                            {coupon.type === 'percentage' ? `${coupon.value}% Savings` : coupon.type === 'free_shipping' ? 'Comp. Shipping' : `$${coupon.value} Credit`}
                                        </span>
                                    </div>
                                </div>
                                <button
                                    onClick={() => copyToClipboard(coupon.code)}
                                    className="w-full bg-primary/10 border border-primary/40 py-3 rounded text-primary text-xs uppercase font-bold tracking-widest hover:bg-primary hover:text-background-dark transition-all flex items-center justify-center gap-2 group-hover:bg-primary group-hover:text-background-dark"
                                >
                                    <span className="material-symbols-outlined text-sm">content_copy</span>
                                    Copy Code
                                </button>
                            </div>
                        ))}
                    </div>
                )}

                {/* Featured Special Offer (Static) */}
                <div className="md:col-span-2 lg:col-span-3 relative rounded-xl overflow-hidden mt-12 group">
                    <div className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105 opacity-60" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1547996160-81dfa63595aa?q=80&w=2548&auto=format&fit=crop')" }}></div>
                    <div className="absolute inset-0 bg-gradient-to-r from-[#121212] via-[#121212]/80 to-transparent"></div>
                    <div className="relative z-10 p-12 md:p-20 flex flex-col items-start max-w-2xl">
                        <span className="text-primary text-xs uppercase tracking-[0.3em] font-bold mb-4">Concierge Special</span>
                        <h2 className="font-serif text-4xl text-white mb-6">VIP Maintenance Package</h2>
                        <p className="text-white/70 text-lg mb-8 leading-relaxed">Enjoy a complimentary full movement service and ultrasonic cleaning within the first 3 years of ownership. Reserved for our most dedicated collectors.</p>
                        <div className="flex flex-wrap gap-4">
                            <button className="bg-primary px-8 py-4 rounded text-background-dark text-xs uppercase font-bold tracking-widest hover:bg-white transition-all">Claim Invitation</button>
                            <button className="bg-white/5 backdrop-blur-sm border border-white/10 px-8 py-4 rounded text-white text-xs uppercase font-bold tracking-widest hover:bg-white/10 transition-all">View Eligibility</button>
                        </div>
                    </div>
                </div>

                <div className="mt-20 text-center">
                    <a className="text-white/30 hover:text-primary text-[10px] uppercase tracking-[0.2em] transition-colors border-b border-transparent hover:border-primary pb-1 font-medium" href="#">View Terms of Use & Private Conditions</a>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default Coupons;
