import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import Navbar from '../components/Navbar';

const AdminLogin: React.FC = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const res = await api.post('/admin/login', { username, password });
            console.log('Login successful, token received:', res.data.token ? 'YES' : 'NO');
            localStorage.setItem('token', res.data.token);
            console.log('Token saved to localStorage:', localStorage.getItem('token') ? 'YES' : 'NO');
            navigate('/admin/dashboard');
        } catch (err: any) {
            console.error('Login error:', err);
            if (err.response && err.response.status === 401) {
                setError('Invalid credentials');
            } else {
                setError('Login failed. Please check console for details.');
            }
        }
    };

    return (
        <div className="min-h-screen bg-gray-900 text-white font-sans flex flex-col">
            <Navbar />
            <div className="flex-grow flex items-center justify-center">
                <div className="bg-gray-800 p-8 rounded-xl shadow-2xl w-full max-w-md border border-gray-700">
                    <h2 className="text-3xl font-bold mb-6 text-center">Admin Login</h2>
                    {error && <div className="bg-red-500/20 text-red-500 p-3 rounded mb-4 text-center">{error}</div>}
                    <form onSubmit={handleLogin} className="space-y-4">
                        <div>
                            <label className="block text-gray-400 mb-2">Username</label>
                            <input
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500 transition-colors"
                            />
                        </div>
                        <div>
                            <label className="block text-gray-400 mb-2">Password</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500 transition-colors"
                            />
                        </div>
                        <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 rounded-lg transition-colors">
                            Login
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default AdminLogin;
