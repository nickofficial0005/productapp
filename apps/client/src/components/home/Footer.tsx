import React from 'react';
import { Watch, Twitter, Instagram } from 'lucide-react';

const Footer: React.FC = () => {
    return (
        <footer className="bg-[#0f0f0f] pt-20 pb-10 border-t border-white/5">
            <div className="max-w-[1440px] mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Brand */}
                    <div className="space-y-6">
                        <div className="flex items-center gap-2 mb-4">
                            <Watch className="text-primary text-2xl w-8 h-8" />
                            <span className="text-white text-lg font-bold tracking-[0.2em] uppercase">CHRONOS</span>
                        </div>
                        <p className="text-gray-500 text-sm leading-relaxed">
                            Crafting moments of perfection since 1984.
                            Luxury timepieces for those who value the journey.
                        </p>
                    </div>

                    {/* Links 1 */}
                    <div>
                        <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-6">Collections</h4>
                        <ul className="space-y-4">
                            <li><a href="#" className="text-gray-400 hover:text-primary transition-colors text-sm">Aviator Series</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-primary transition-colors text-sm">Diver Pro</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-primary transition-colors text-sm">Royal Dress</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-primary transition-colors text-sm">Limited Editions</a></li>
                        </ul>
                    </div>

                    {/* Links 2 */}
                    <div>
                        <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-6">Customer Service</h4>
                        <ul className="space-y-4">
                            <li><a href="#" className="text-gray-400 hover:text-primary transition-colors text-sm">Contact Us</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-primary transition-colors text-sm">Book an Appointment</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-primary transition-colors text-sm">Shipping & Returns</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-primary transition-colors text-sm">Warranty</a></li>
                        </ul>
                    </div>

                    {/* Social */}
                    <div>
                        <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-6">Follow Us</h4>
                        <div className="flex gap-4">
                            <a href="#" className="size-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-primary hover:text-black transition-colors">
                                <Twitter className="w-5 h-5 fill-current" />
                            </a>
                            <a href="#" className="size-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-primary hover:text-black transition-colors">
                                <Instagram className="w-5 h-5 fill-current" />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-600 text-xs">© 2024 Chronos Watch Co. All rights reserved.</p>
                    <div className="flex gap-6">
                        <a href="#" className="text-gray-600 hover:text-white text-xs transition-colors">Privacy Policy</a>
                        <a href="#" className="text-gray-600 hover:text-white text-xs transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
