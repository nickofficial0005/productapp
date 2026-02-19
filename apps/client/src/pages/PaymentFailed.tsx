
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const PaymentFailed: React.FC = () => {
    const navigate = useNavigate();

    return (
        <div className="bg-background-light dark:bg-background-dark font-sans text-slate-900 dark:text-slate-100 selection:bg-red-500/30 min-h-screen flex flex-col">
            <div className="fixed inset-0 z-0 pointer-events-none">
                <div className="absolute inset-0 bg-cover bg-center opacity-20 mix-blend-overlay" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCzZCit69ENRIUiTIj4FQ4Gb-kkFgfRiy2vr23xwW6UAQOPqbVhmNZ1tJMVOe7uXwUfCDxOJf400EZpLV3dWM7FOq9MJ8Q1b4nZ3xmWoV0FmbIVAKXE7Dm6tKHO1AsAfMU4h8JYlufUWYs8iKXElW8qf_2SKtetJV_CQz3vuIq1Hm3SKO4LRwd03jEJ43WH8VgpSiG4ZG5o6LeVkiyEjXen7TqzebX5uPuDn6bILywyMKwUaZ1N2pSORDJixOnHsxjpMislMo2-Pw')" }}></div>
                <div className="absolute inset-0 bg-gradient-to-b from-background-dark via-background-dark/95 to-background-dark"></div>
                <div className="absolute inset-0 bg-[#0f0f0f] bg-[radial-gradient(circle_at_15%_50%,_rgba(239,68,68,0.08)_0%,_transparent_25%),_radial-gradient(circle_at_85%_30%,_rgba(239,68,68,0.05)_0%,_transparent_20%)]"></div>
            </div>

            <main className="relative z-10 flex-grow flex items-center justify-center py-16 px-4">
                <div className="w-full max-w-4xl mx-auto animate-scale-in">
                    <div className="text-center mb-12 relative">
                        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[radial-gradient(ellipse_at_center,_rgba(239,68,68,0.2)_0%,_rgba(18,18,18,0)_70%)] animate-pulse-slow pointer-events-none"></div>
                        <div className="relative inline-flex items-center justify-center w-24 h-24 rounded-full border border-red-500/30 bg-red-500/5 backdrop-blur-sm mb-8 shadow-[0_0_30px_rgba(239,68,68,0.15)]">
                            <span className="material-symbols-outlined text-5xl text-red-500 drop-shadow-[0_0_10px_rgba(239,68,68,0.5)]">close</span>
                        </div>
                        <h1 className="font-display text-4xl md:text-5xl text-white mb-4 tracking-tight">Payment Failed</h1>
                        <p className="text-red-500 font-display italic text-xl md:text-2xl font-light tracking-wide opacity-90">Transaction could not be completed.</p>
                        <div className="h-px w-24 bg-gradient-to-r from-transparent via-red-500/40 to-transparent mx-auto mt-8"></div>
                    </div>

                    <div className="glass-card rounded-xl overflow-hidden mb-12 border-red-500/10">
                        <div className="p-8 md:p-10 text-center">
                            <p className="text-white/70 mb-8 max-w-lg mx-auto">
                                We encountered an issue processing your payment. No charges have been deducted from your account. Please check your payment details or try a different method.
                            </p>

                            <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
                                <button onClick={() => navigate('/checkout')} className="w-full md:w-auto px-8 py-4 rounded bg-gradient-to-r from-red-600 to-red-800 hover:brightness-110 text-white text-xs uppercase font-bold tracking-widest transition-all shadow-lg shadow-red-500/20 hover:shadow-red-500/40 flex items-center justify-center gap-3">
                                    <span className="material-symbols-outlined text-lg">refresh</span>
                                    Try Again
                                </button>
                                <Link to="/contact" className="w-full md:w-auto px-8 py-4 rounded border border-white/10 hover:border-white/30 text-white/70 hover:text-white hover:bg-white/5 transition-all text-xs uppercase font-bold tracking-widest flex items-center justify-center gap-3">
                                    <span className="material-symbols-outlined text-lg">support_agent</span>
                                    Contact Support
                                </Link>
                            </div>
                        </div>
                    </div>

                    <div className="text-center">
                        <Link to="/" className="text-white/30 hover:text-red-500 text-[10px] uppercase tracking-[0.2em] transition-colors hover:underline">Return to Boutique</Link>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default PaymentFailed;
