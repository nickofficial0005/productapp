import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart as ShoppingCartIcon, Heart as HeartIcon } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

const Navbar: React.FC = () => {
    const navigate = useNavigate();
    const { totalItems } = useCart();
    const { wishlistItems } = useWishlist();
    const isLoggedIn = !!localStorage.getItem('token');

    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/admin/login');
    };

    return (
        <nav className="bg-gray-800 p-4 shadow-lg sticky top-0 z-50 backdrop-blur-md bg-opacity-80">
            <div className="container mx-auto flex justify-between items-center">
                <Link to="/" className="text-2xl font-bold text-white tracking-wide hover:text-blue-400 transition-colors">
                    ProductAdd
                </Link>
                <div className="flex items-center space-x-6">
                    <Link to="/" className="text-gray-300 hover:text-white transition-colors">Home</Link>
                    <Link to="/coupons" className="text-gray-300 hover:text-white transition-colors">Coupons</Link>

                    <Link to="/wishlist" className="relative text-gray-300 hover:text-white transition-colors">
                        <HeartIcon className="w-6 h-6" />
                        {wishlistItems.length > 0 && (
                            <span className="absolute -top-2 -right-2 bg-yellow-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                                {wishlistItems.length}
                            </span>
                        )}
                    </Link>

                    <Link to="/cart" className="relative text-gray-300 hover:text-white transition-colors">
                        <ShoppingCartIcon className="w-6 h-6" />
                        {totalItems > 0 && (
                            <span className="absolute -top-2 -right-2 bg-blue-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                                {totalItems}
                            </span>
                        )}
                    </Link>

                    {isLoggedIn ? (
                        <>
                            <Link to="/admin/dashboard" className="text-gray-300 hover:text-white transition-colors">Dashboard</Link>
                            <button onClick={handleLogout} className="text-red-400 hover:text-red-300 transition-colors">Logout</button>
                        </>
                    ) : (
                        <Link to="/admin/login" className="text-gray-300 hover:text-white transition-colors">Admin</Link>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
