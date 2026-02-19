import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Watch, Search, User, ShoppingBag, Heart, LogOut, LayoutDashboard } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

const Header: React.FC = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const { totalItems } = useCart();
    const { wishlistItems } = useWishlist();
    const navigate = useNavigate();
    const isLoggedIn = !!localStorage.getItem('token');

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        localStorage.removeItem('role');
        navigate('/login');
    };

    return (
        <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'glass h-16' : 'glass h-20'}`}>
            <div className="max-w-[1440px] mx-auto px-6 h-full flex items-center justify-between">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-3">
                    <div className="size-8 text-primary">
                        <Watch className="w-8 h-8" />
                    </div>
                    <h2 className="text-white text-xl font-bold tracking-[0.2em] uppercase">CHRONOS</h2>
                </Link>

                {/* Navigation */}
                <nav className="hidden lg:flex items-center gap-12">
                    <Link to="/collections" className="text-xs font-bold tracking-[0.2em] text-primary transition-colors uppercase font-body relative hover:text-white">Collections</Link>
                    <Link to="/coupons" className="text-xs font-bold tracking-[0.2em] text-gray-400 hover:text-white transition-colors uppercase font-body">Coupons</Link>
                    <Link to="/boutiques" className="text-xs font-bold tracking-[0.2em] text-gray-400 hover:text-white transition-colors uppercase font-body">Boutiques</Link>
                    <Link to="/craftsmanship" className="text-xs font-bold tracking-[0.2em] text-gray-400 hover:text-white transition-colors uppercase font-body">Craftsmanship</Link>
                </nav>

                {/* Actions */}
                <div className="flex items-center gap-4">
                    <button className="text-white hover:text-primary transition-colors">
                        <Search className="w-6 h-6" />
                    </button>

                    {/* Wishlist */}
                    <Link to="/wishlist" className="text-white hover:text-primary transition-colors relative">
                        <Heart className="w-6 h-6" />
                        {wishlistItems.length > 0 && (
                            <span className="absolute -top-1 -right-1 size-4 bg-primary rounded-full text-[10px] flex items-center justify-center text-white font-bold">
                                {wishlistItems.length}
                            </span>
                        )}
                    </Link>

                    {/* Cart */}
                    <Link to="/cart" className="text-white hover:text-primary transition-colors relative">
                        <ShoppingBag className="w-6 h-6" />
                        {totalItems > 0 && (
                            <span className="absolute -top-1 -right-1 size-4 bg-primary rounded-full text-[10px] flex items-center justify-center text-white font-bold">
                                {totalItems}
                            </span>
                        )}
                    </Link>

                    {/* Auth */}
                    {isLoggedIn ? (
                        <div className="flex items-center gap-2">
                            {localStorage.getItem('role') === 'admin' ? (
                                <Link to="/admin/dashboard" className="text-white hover:text-primary transition-colors" title="Dashboard">
                                    <LayoutDashboard className="w-6 h-6" />
                                </Link>
                            ) : (
                                <Link to="/profile" className="text-white hover:text-primary transition-colors" title="My Profile">
                                    <User className="w-6 h-6" />
                                </Link>
                            )}
                            <button onClick={handleLogout} className="text-white hover:text-red-500 transition-colors" title="Logout">
                                <LogOut className="w-6 h-6" />
                            </button>
                        </div>
                    ) : (
                        <Link to="/login" className="text-white hover:text-primary transition-colors flex items-center gap-2 group">
                            <span className="text-xs font-medium uppercase tracking-widest hidden lg:block group-hover:text-primary transition-colors">Sign In</span>

                        </Link>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Header;
