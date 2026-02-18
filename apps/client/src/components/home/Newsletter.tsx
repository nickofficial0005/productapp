import React from 'react';
import { Mail } from 'lucide-react';

const Newsletter: React.FC = () => {
    return (
        <section className="py-20 bg-background-dark border-t border-white/5">
            <div className="max-w-xl mx-auto px-6 text-center">
                <Mail className="w-10 h-10 text-primary mb-4 mx-auto" />
                <h3 className="text-2xl font-bold text-white mb-4">Join the Inner Circle</h3>
                <p className="text-gray-400 mb-8 font-light">Be the first to know about new collections, exclusive events, and limited releases.</p>
                <form className="flex flex-col sm:flex-row gap-3">
                    <input
                        type="email"
                        placeholder="Your email address"
                        className="flex-1 bg-white/5 border border-white/10 rounded px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                    />
                    <button type="button" className="px-8 py-3 bg-white text-black font-bold text-sm tracking-widest uppercase rounded hover:bg-primary transition-colors">
                        Subscribe
                    </button>
                </form>
            </div>
        </section>
    );
};

export default Newsletter;
