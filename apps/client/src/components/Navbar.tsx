import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar: React.FC = () => {
    const navigate = useNavigate();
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
                <div className="space-x-4">
                    <Link to="/" className="text-gray-300 hover:text-white transition-colors">Home</Link>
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
