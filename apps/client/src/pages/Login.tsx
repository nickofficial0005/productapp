import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import api from '../utils/api';
import toast from 'react-hot-toast';

const Login: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'login' | 'signup'>('login');
    const [isAdminMode, setIsAdminMode] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    const searchParams = new URLSearchParams(location.search);
    const returnTo = searchParams.get('returnTo') || '/';

    // Login Form State
    const [loginEmail, setLoginEmail] = useState('');
    const [loginPassword, setLoginPassword] = useState('');

    // Signup Form State
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [signupEmail, setSignupEmail] = useState('');
    const [signupPassword, setSignupPassword] = useState('');

    const [loading, setLoading] = useState(false);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            const endpoint = isAdminMode ? '/admin/login' : '/auth/login';
            const payload = isAdminMode
                ? { username: loginEmail, password: loginPassword }
                : { email: loginEmail, password: loginPassword };

            const res = await api.post(endpoint, payload);

            if (res.data.token) {
                localStorage.setItem('token', res.data.token);
                if (!isAdminMode && res.data.user) {
                    localStorage.setItem('user', JSON.stringify(res.data.user));
                }

                localStorage.setItem('role', isAdminMode ? 'admin' : 'user');

                toast.success(isAdminMode ? 'Admin access granted' : 'Welcome back');
                navigate(isAdminMode ? '/admin/dashboard' : returnTo);
            }
        } catch (error: any) {
            console.error('Login error:', error);
            const msg = error.response?.data?.message || 'Login failed';
            toast.error(msg);
        } finally {
            setLoading(false);
        }
    };

    const handleSignup = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await api.post('/auth/signup', {
                firstName,
                lastName,
                email: signupEmail,
                password: signupPassword
            });

            if (res.data.token) {
                localStorage.setItem('token', res.data.token);
                localStorage.setItem('user', JSON.stringify(res.data.user));
                toast.success('Account created successfully');
                navigate(returnTo);
            }
        } catch (error: any) {
            console.error('Signup error:', error);
            const msg = error.response?.data?.message || 'Signup failed';
            toast.error(msg);
        } finally {
            setLoading(false);
        }
    };

    const toggleAdminMode = (e: React.MouseEvent) => {
        e.preventDefault();
        setIsAdminMode(!isAdminMode);
        setActiveTab('login'); // Always switch to login for admin
        // Reset forms
        setLoginEmail('');
        setLoginPassword('');
    };

    return (
        <div className="bg-background-dark text-white font-display h-screen w-full overflow-hidden flex flex-col md:flex-row">
            {/* Left Side - Image & Branding */}
            <div className="hidden lg:flex lg:w-1/2 relative bg-[#1E1E1E] overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        alt="Luxury Watch Movement"
                        className="w-full h-full object-cover opacity-80"
                        src="https://images.unsplash.com/photo-1523170335258-f5ed11844a49?q=80&w=2680&auto=format&fit=crop"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F] via-[#221c11]/60 to-transparent mix-blend-multiply"></div>
                    <div className="absolute inset-0 bg-gradient-to-br from-black/40 to-[#eead2b]/20 mix-blend-overlay"></div>
                </div>
                <div className="relative z-10 p-16 flex flex-col justify-between h-full w-full">
                    <div className="flex items-center gap-3">
                        <div className="size-8 text-primary">
                            <span className="material-symbols-outlined text-[32px]">watch</span>
                        </div>
                        <span className="font-bold text-2xl tracking-[0.2em] text-white uppercase">CHRONOS</span>
                    </div>
                    <div className="max-w-md">
                        <h1 className="font-serif text-5xl leading-tight mb-6 text-white drop-shadow-lg">
                            Timeless Precision.<br />
                            <span className="text-[#eead2b] italic">Modern Legacy.</span>
                        </h1>
                        <p className="text-lg text-white/90 font-light leading-relaxed mb-8 border-l-2 border-[#eead2b] pl-6">
                            Join an exclusive community of horology enthusiasts. Access limited editions, heritage pieces, and bespoke services.
                        </p>
                        <div className="flex gap-2">
                            <div className="w-12 h-1 bg-white/30 rounded-full"></div>
                            <div className="w-2 h-1 bg-white/30 rounded-full"></div>
                            <div className="w-2 h-1 bg-white/30 rounded-full"></div>
                        </div>
                    </div>
                    <div className="w-full flex justify-between items-center text-xs font-medium">
                        <div className="text-white/50 uppercase tracking-widest">
                            © 2024 CHRONOS Heritage
                        </div>
                        <a href="/" className="text-primary hover:text-white transition-colors uppercase tracking-wider flex items-center gap-1">
                            <span className="material-symbols-outlined text-[16px]">arrow_back</span>
                            Back to Website
                        </a>
                    </div>
                </div>
            </div>

            {/* Right Side - Forms */}
            <div className="w-full lg:w-1/2 bg-[#0F0F0F] flex flex-col justify-center items-center p-8 relative">
                <div className="lg:hidden absolute top-8 left-8 flex items-center gap-2 mb-8">
                    <div className="size-8 text-primary">
                        <span className="material-symbols-outlined text-[32px]">watch</span>
                    </div>
                    <span className="font-bold text-xl tracking-[0.2em] text-white uppercase">CHRONOS</span>
                </div>

                <div className="w-full max-w-[420px]">
                    {/* Tabs */}
                    {!isAdminMode ? (
                        <div className="flex border-b border-[#332b19] mb-10">
                            <button
                                onClick={() => setActiveTab('login')}
                                className={`pb-4 px-2 text-sm font-bold uppercase tracking-widest transition-all ${activeTab === 'login' ? 'text-primary border-b-2 border-primary' : 'text-gray-500 border-transparent hover:text-white'}`}
                            >
                                Sign In
                            </button>
                            <button
                                onClick={() => setActiveTab('signup')}
                                className={`pb-4 px-2 text-sm font-bold uppercase tracking-widest transition-all ml-6 ${activeTab === 'signup' ? 'text-primary border-b-2 border-primary' : 'text-gray-500 border-transparent hover:text-white'}`}
                            >
                                Create Account
                            </button>
                        </div>
                    ) : (
                        <div className="flex border-b border-[#332b19] mb-10">
                            <button className="pb-4 px-2 text-sm font-bold uppercase tracking-widest text-primary border-b-2 border-primary">
                                Admin Access
                            </button>
                        </div>
                    )}

                    {/* Login Content */}
                    {activeTab === 'login' && (
                        <div className="animate-fade-in-up">
                            <div className="mb-8">
                                <h2 className="font-serif text-3xl text-white mb-2">{isAdminMode ? 'Admin Portal' : 'Welcome Back'}</h2>
                                <p className="text-gray-500 text-sm">Please enter your details to access {isAdminMode ? 'the dashboard' : 'your collection'}.</p>
                            </div>
                            <form className="flex flex-col gap-5" onSubmit={handleLogin}>
                                <div className="flex flex-col gap-2">
                                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">{isAdminMode ? 'Username' : 'Email Address'}</label>
                                    <div className="relative group">
                                        <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-[20px] group-focus-within:text-[#eead2b] transition-colors">{isAdminMode ? 'admin_panel_settings' : 'mail'}</span>
                                        <input
                                            value={loginEmail}
                                            onChange={(e) => setLoginEmail(e.target.value)}
                                            className="bg-[#1E1E1E] border border-[#332b19] rounded-lg pl-10 pr-4 py-3 text-white placeholder-gray-600 focus:border-[#eead2b] focus:ring-1 focus:ring-[#eead2b] outline-none transition-all w-full text-sm"
                                            placeholder={isAdminMode ? "admin" : "client@onyxandgold.com"}
                                            type={isAdminMode ? "text" : "email"}
                                            required
                                        />
                                    </div>
                                </div>
                                <div className="flex flex-col gap-2">
                                    <div className="flex justify-between items-center">
                                        <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Password</label>
                                        {!isAdminMode && <a className="text-xs text-[#eead2b] hover:text-[#d6961b] transition-colors" href="#">Forgot Password?</a>}
                                    </div>
                                    <div className="relative group">
                                        <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-[20px] group-focus-within:text-[#eead2b] transition-colors">lock</span>
                                        <input
                                            value={loginPassword}
                                            onChange={(e) => setLoginPassword(e.target.value)}
                                            className="bg-[#1E1E1E] border border-[#332b19] rounded-lg pl-10 pr-4 py-3 text-white placeholder-gray-600 focus:border-[#eead2b] focus:ring-1 focus:ring-[#eead2b] outline-none transition-all w-full text-sm"
                                            placeholder="••••••••"
                                            type="password"
                                            required
                                        />
                                    </div>
                                </div>
                                {!isAdminMode && (
                                    <div className="flex items-center gap-3 my-2">
                                        <input className="size-4 rounded border-[#332b19] bg-[#1E1E1E] text-[#eead2b] focus:ring-offset-0 focus:ring-0 cursor-pointer accent-[#eead2b]" id="remember-me" type="checkbox" />
                                        <label className="text-sm text-gray-500 cursor-pointer select-none" htmlFor="remember-me">Remember my preferences</label>
                                    </div>
                                )}
                                <button
                                    disabled={loading}
                                    className="mt-2 h-12 w-full bg-gradient-to-r from-[#eead2b] to-[#d6961b] hover:brightness-110 active:scale-[0.98] text-[#221c11] text-sm font-bold uppercase tracking-wider rounded-lg transition-all shadow-glow flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                                    type="submit"
                                >
                                    <span>{loading ? 'Processing...' : (isAdminMode ? 'Access Dashboard' : 'Sign In')}</span>
                                    {!loading && <span className="material-symbols-outlined text-[18px]">arrow_forward</span>}
                                </button>
                            </form>

                            {!isAdminMode && (
                                <>
                                    <div className="mt-8 flex items-center gap-4">
                                        <div className="h-px bg-[#332b19] flex-1"></div>
                                        <span className="text-xs text-gray-600 uppercase tracking-wider">Or continue with</span>
                                        <div className="h-px bg-[#332b19] flex-1"></div>
                                    </div>
                                    <div className="mt-6 grid grid-cols-2 gap-4">
                                        <button className="flex items-center justify-center gap-2 h-11 border border-[#332b19] bg-[#1E1E1E] rounded-lg hover:bg-[#2A241A] hover:border-[#eead2b]/30 transition-all text-white text-sm font-medium">
                                            Google
                                        </button>
                                        <button className="flex items-center justify-center gap-2 h-11 border border-[#332b19] bg-[#1E1E1E] rounded-lg hover:bg-[#2A241A] hover:border-[#eead2b]/30 transition-all text-white text-sm font-medium">
                                            Facebook
                                        </button>
                                    </div>
                                </>
                            )}
                        </div>
                    )}

                    {/* Signup Content */}
                    {activeTab === 'signup' && !isAdminMode && (
                        <div className="animate-fade-in-up">
                            <div className="mb-8">
                                <h2 className="font-serif text-3xl text-white mb-2">Join the Circle</h2>
                                <p className="text-gray-500 text-sm">Create an account to curate your personal collection.</p>
                            </div>
                            <form className="flex flex-col gap-5" onSubmit={handleSignup}>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="flex flex-col gap-2">
                                        <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">First Name</label>
                                        <input
                                            value={firstName}
                                            onChange={(e) => setFirstName(e.target.value)}
                                            className="bg-[#1E1E1E] border border-[#332b19] rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:border-[#eead2b] focus:ring-1 focus:ring-[#eead2b] outline-none transition-all w-full text-sm"
                                            placeholder="James"
                                            type="text"
                                            required
                                        />
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Last Name</label>
                                        <input
                                            value={lastName}
                                            onChange={(e) => setLastName(e.target.value)}
                                            className="bg-[#1E1E1E] border border-[#332b19] rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:border-[#eead2b] focus:ring-1 focus:ring-[#eead2b] outline-none transition-all w-full text-sm"
                                            placeholder="Bond"
                                            type="text"
                                            required
                                        />
                                    </div>
                                </div>
                                <div className="flex flex-col gap-2">
                                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Email Address</label>
                                    <div className="relative group">
                                        <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-[20px] group-focus-within:text-[#eead2b] transition-colors">mail</span>
                                        <input
                                            value={signupEmail}
                                            onChange={(e) => setSignupEmail(e.target.value)}
                                            className="bg-[#1E1E1E] border border-[#332b19] rounded-lg pl-10 pr-4 py-3 text-white placeholder-gray-600 focus:border-[#eead2b] focus:ring-1 focus:ring-[#eead2b] outline-none transition-all w-full text-sm"
                                            placeholder="client@onyxandgold.com"
                                            type="email"
                                            required
                                        />
                                    </div>
                                </div>
                                <div className="flex flex-col gap-2">
                                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Create Password</label>
                                    <div className="relative group">
                                        <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-[20px] group-focus-within:text-[#eead2b] transition-colors">lock</span>
                                        <input
                                            value={signupPassword}
                                            onChange={(e) => setSignupPassword(e.target.value)}
                                            className="bg-[#1E1E1E] border border-[#332b19] rounded-lg pl-10 pr-4 py-3 text-white placeholder-gray-600 focus:border-[#eead2b] focus:ring-1 focus:ring-[#eead2b] outline-none transition-all w-full text-sm"
                                            placeholder="••••••••"
                                            type="password"
                                            required
                                        />
                                    </div>
                                </div>
                                <div className="flex items-start gap-3 my-2">
                                    <input className="mt-1 size-4 rounded border-[#332b19] bg-[#1E1E1E] text-[#eead2b] focus:ring-offset-0 focus:ring-0 cursor-pointer accent-[#eead2b]" id="terms" type="checkbox" required />
                                    <label className="text-xs text-gray-500 leading-relaxed cursor-pointer select-none" htmlFor="terms">
                                        I agree to the <a className="text-[#eead2b] underline" href="#">Terms of Service</a> and <a className="text-[#eead2b] underline" href="#">Privacy Policy</a>. I consent to receive exclusive offers.
                                    </label>
                                </div>
                                <button
                                    disabled={loading}
                                    className="mt-2 h-12 w-full bg-transparent border border-[#eead2b] text-[#eead2b] hover:bg-[#eead2b] hover:text-[#221c11] active:scale-[0.98] text-sm font-bold uppercase tracking-wider rounded-lg transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                                    type="submit"
                                >
                                    <span>{loading ? 'Creating Account...' : 'Create Account'}</span>
                                </button>
                            </form>
                        </div>
                    )}

                    {/* Admin Access Toggle */}
                    <div className="absolute bottom-6 left-0 right-0 flex justify-center">
                        <button
                            onClick={toggleAdminMode}
                            className={`group flex items-center gap-2 px-4 py-2 rounded-full transition-all ${isAdminMode ? 'bg-[#eead2b]/10' : 'hover:bg-[#1E1E1E]'}`}
                        >
                            <span className={`material-symbols-outlined text-[16px] transition-colors ${isAdminMode ? 'text-[#eead2b]' : 'text-gray-600 group-hover:text-[#eead2b]'}`}>shield_person</span>
                            <span className={`text-xs font-medium transition-colors ${isAdminMode ? 'text-[#eead2b]' : 'text-gray-600 group-hover:text-white'}`}>
                                {isAdminMode ? 'Return to Client Login' : 'Admin Access'}
                            </span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
