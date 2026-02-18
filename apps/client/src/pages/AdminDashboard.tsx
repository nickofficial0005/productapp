import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminProducts from '../components/admin/AdminProducts';

type AdminView = 'dashboard' | 'products' | 'collections' | 'homepage' | 'analytics' | 'settings';

const AdminDashboard: React.FC = () => {
    const [currentView, setCurrentView] = useState<AdminView>('homepage');
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/login');
    };

    return (
        <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-white font-body antialiased overflow-hidden h-screen flex">
            {/* Sidebar Navigation */}
            <aside className="w-64 bg-surface-dark border-r border-white/5 flex flex-col justify-between h-full shrink-0 z-20">
                <div className="p-6 flex flex-col gap-8">
                    {/* Brand */}
                    <div className="flex items-center gap-3">
                        <div className="bg-center bg-no-repeat bg-cover rounded-full h-10 w-10 border border-white/10 flex items-center justify-center bg-black/40 text-primary">
                            <span className="material-symbols-outlined text-[24px]">watch</span>
                        </div>
                        <div className="flex flex-col">
                            <h1 className="text-white text-base font-bold leading-tight font-display tracking-wide uppercase">CHRONOS</h1>
                            <p className="text-white/40 text-xs font-normal uppercase tracking-widest">Admin</p>
                        </div>
                    </div>
                    {/* Nav Links */}
                    <nav className="flex flex-col gap-1">
                        <button
                            onClick={() => setCurrentView('dashboard')}
                            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors group w-full ${currentView === 'dashboard' ? 'bg-white/5 text-white border-l-2 border-primary' : 'text-white/60 hover:text-white hover:bg-white/5'}`}
                        >
                            <span className={`material-symbols-outlined text-[20px] ${currentView === 'dashboard' ? 'text-primary' : 'group-hover:text-primary'} transition-colors`}>dashboard</span>
                            <span className="text-sm font-medium">Dashboard</span>
                        </button>
                        <button
                            onClick={() => setCurrentView('products')}
                            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors group w-full ${currentView === 'products' ? 'bg-white/5 text-white border-l-2 border-primary' : 'text-white/60 hover:text-white hover:bg-white/5'}`}
                        >
                            <span className={`material-symbols-outlined text-[20px] ${currentView === 'products' ? 'text-primary' : 'group-hover:text-primary'} transition-colors`}>inventory_2</span>
                            <span className="text-sm font-medium">Products</span>
                        </button>
                        <button
                            onClick={() => setCurrentView('collections')}
                            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors group w-full ${currentView === 'collections' ? 'bg-white/5 text-white border-l-2 border-primary' : 'text-white/60 hover:text-white hover:bg-white/5'}`}
                        >
                            <span className={`material-symbols-outlined text-[20px] ${currentView === 'collections' ? 'text-primary' : 'group-hover:text-primary'} transition-colors`}>category</span>
                            <span className="text-sm font-medium">Collections</span>
                        </button>
                        <button
                            onClick={() => setCurrentView('homepage')}
                            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors group w-full ${currentView === 'homepage' ? 'bg-white/5 text-white border-l-2 border-primary' : 'text-white/60 hover:text-white hover:bg-white/5'}`}
                        >
                            <span className={`material-symbols-outlined text-[20px] ${currentView === 'homepage' ? 'text-primary' : 'group-hover:text-primary'} transition-colors`}>view_quilt</span>
                            <span className="text-sm font-medium">Homepage Editor</span>
                        </button>
                        <button
                            onClick={() => setCurrentView('analytics')}
                            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors group w-full ${currentView === 'analytics' ? 'bg-white/5 text-white border-l-2 border-primary' : 'text-white/60 hover:text-white hover:bg-white/5'}`}
                        >
                            <span className={`material-symbols-outlined text-[20px] ${currentView === 'analytics' ? 'text-primary' : 'group-hover:text-steel-blue'} transition-colors`}>analytics</span>
                            <span className="text-sm font-medium">Analytics</span>
                        </button>
                        <button
                            onClick={() => setCurrentView('settings')}
                            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors group w-full ${currentView === 'settings' ? 'bg-white/5 text-white border-l-2 border-primary' : 'text-white/60 hover:text-white hover:bg-white/5'}`}
                        >
                            <span className={`material-symbols-outlined text-[20px] ${currentView === 'settings' ? 'text-white' : 'group-hover:text-white'} transition-colors`}>settings</span>
                            <span className="text-sm font-medium">Settings</span>
                        </button>
                    </nav>
                </div>
                {/* User Profile */}
                <div className="p-4 border-t border-white/5">
                    <button onClick={handleLogout} className="flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-white/5 cursor-pointer transition-colors w-full">
                        <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-primary to-amber-700 flex items-center justify-center text-xs font-bold text-black">AD</div>
                        <div className="flex flex-col items-start">
                            <p className="text-white text-sm font-medium">Admin User</p>
                            <p className="text-white/40 text-xs">Store Manager</p>
                        </div>
                        <span className="material-symbols-outlined ml-auto text-white/40 text-[18px]">logout</span>
                    </button>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 flex flex-col h-full overflow-hidden bg-background-dark relative">
                {currentView === 'products' ? (
                    <AdminProducts />
                ) : (
                    <>
                        {/* Top Header */}
                        <header className="h-16 border-b border-white/5 bg-background-dark/95 backdrop-blur px-8 flex items-center justify-between shrink-0 z-10">
                            <div className="flex flex-col">
                                <h2 className="text-white font-display font-semibold text-lg">Homepage Structure</h2>
                                <p className="text-white/40 text-xs flex items-center gap-1">
                                    <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                                    Live Store View
                                </p>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="flex bg-surface-dark rounded-lg p-1 border border-white/5">
                                    <button className="p-1.5 rounded bg-white/10 text-white">
                                        <span className="material-symbols-outlined text-[20px]">desktop_windows</span>
                                    </button>
                                    <button className="p-1.5 rounded text-white/40 hover:text-white transition-colors">
                                        <span className="material-symbols-outlined text-[20px]">smartphone</span>
                                    </button>
                                </div>
                                <div className="h-6 w-px bg-white/10 mx-2"></div>
                                <button className="px-4 py-2 text-sm font-medium text-white/60 hover:text-white transition-colors">Cancel</button>
                                <button className="px-5 py-2 text-sm font-bold bg-primary text-black rounded-lg hover:bg-[#d99a22] transition-colors shadow-[0_0_15px_rgba(238,173,43,0.15)] flex items-center gap-2">
                                    <span>Publish Changes</span>
                                    <span className="material-symbols-outlined text-[18px]">rocket_launch</span>
                                </button>
                            </div>
                        </header>

                        <div className="flex flex-1 overflow-hidden">
                            {/* Canvas / Section List */}
                            <div className="flex-1 overflow-y-auto p-8 max-w-4xl mx-auto w-full">
                                {/* Section List Header */}
                                <div className="flex items-center justify-between mb-6">
                                    <h3 className="text-white font-display font-medium text-xl">Sections</h3>
                                    <button className="flex items-center gap-2 text-primary hover:text-white text-sm font-medium transition-colors">
                                        <span className="material-symbols-outlined text-[20px]">add_circle</span>
                                        Add Section
                                    </button>
                                </div>
                                {/* Sections Container */}
                                <div className="flex flex-col gap-4">
                                    {/* Hero Section Card (Active) */}
                                    <div className="group relative bg-surface-dark rounded-xl border border-primary/50 p-4 flex gap-4 items-center hover:bg-[#2a2a2a] transition-all cursor-pointer shadow-lg shadow-black/20 ring-1 ring-primary/20">
                                        <div className="text-white/20 cursor-grab hover:text-white/60">
                                            <span className="material-symbols-outlined">drag_indicator</span>
                                        </div>
                                        <div className="relative h-20 w-32 shrink-0 rounded-lg overflow-hidden bg-black">
                                            <div className="absolute inset-0 bg-cover bg-center opacity-80" data-alt="Dark moody watch photography background" style={{ backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuDQu7JGlh9qDdUc-lNlZJdx-qrBaKpRuUzgZIPmoPEvLeWymDbfhnTFfg2ZXEkPJIdWM_8WySVPXhYDXEQ_xYRSkHu-ce-TRnDMXT0e2t4aFhSWHJRrVPe2LYZbNFbQz71hgqvo_uGLGzekovFQPe2j175Nyt1FudHxCtPSWhqgiB4IOeowFH1P0seb2qk8XeBCEQYu4ILiF-JOQmYOmQhcaMuh9aDtQ9kNbjWAGyV2d_pv7Nknsh9EbsXRFKYQ8I-GOtKR302QIQ")` }}></div>
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                                            <span className="absolute bottom-1 left-2 text-[10px] text-white/80 font-medium uppercase tracking-wider">Hero</span>
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-2 mb-1">
                                                <h4 className="text-white font-medium text-base truncate">Main Slider: Royal Oak</h4>
                                                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-green-500/10 text-green-500 border border-green-500/20 uppercase tracking-wide">Live</span>
                                            </div>
                                            <p className="text-white/40 text-sm truncate">Featuring the new perpetual calendar edition.</p>
                                            <div className="flex items-center gap-4 mt-2">
                                                <span className="text-xs text-steel-blue flex items-center gap-1">
                                                    <span className="material-symbols-outlined text-[14px]">visibility</span>
                                                    24k views
                                                </span>
                                                <span className="text-xs text-white/30">Last edited 2m ago</span>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <button className="p-2 text-white/40 hover:text-white transition-colors rounded-lg hover:bg-white/5">
                                                <span className="material-symbols-outlined text-[20px]">edit</span>
                                            </button>
                                            <button className="p-2 text-white/40 hover:text-red-400 transition-colors rounded-lg hover:bg-white/5">
                                                <span className="material-symbols-outlined text-[20px]">delete</span>
                                            </button>
                                        </div>
                                        {/* Active Indicator Strip */}
                                        <div className="absolute left-0 top-4 bottom-4 w-1 bg-primary rounded-r"></div>
                                    </div>

                                    {/* Video Section Card */}
                                    <div className="group relative bg-surface-dark rounded-xl border border-white/5 p-4 flex gap-4 items-center hover:bg-[#2a2a2a] transition-all cursor-pointer">
                                        <div className="text-white/20 cursor-grab hover:text-white/60">
                                            <span className="material-symbols-outlined">drag_indicator</span>
                                        </div>
                                        <div className="relative h-20 w-32 shrink-0 rounded-lg overflow-hidden bg-black">
                                            <div className="absolute inset-0 bg-cover bg-center opacity-60 grayscale" data-alt="Watch mechanism gears close up" style={{ backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuAaRJMcX0vRpxOq9339N7AJ1HWgeLAa40lds40Fp4ph6cbtWgiRQez3zVm1t6-e5kjR4qthKF0Jr2KYBymHZolk-nuiH_DysTQ1qTHcitLhIOE-nYialpZJpZvtQah6ZoMK1Z9e7yuAjknOUIVdF-EuKgivVruxd9fzewpYPgBWNjFxIxTyZkS7sYWuWw8XeHxeFb9HRLb3buoLTPkAxISgndpEtqE7hRSswmB6VSH1vd_eRNDZ1N8-b_8ePPinDUT5BSZsKZImQw")` }}></div>
                                            <div className="absolute inset-0 flex items-center justify-center">
                                                <span className="material-symbols-outlined text-white/60 text-[24px]">play_circle</span>
                                            </div>
                                            <span className="absolute bottom-1 left-2 text-[10px] text-white/80 font-medium uppercase tracking-wider">Video Strip</span>
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-2 mb-1">
                                                <h4 className="text-white font-medium text-base truncate">Craftsmanship Story</h4>
                                                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-steel-blue/10 text-steel-blue border border-steel-blue/20 uppercase tracking-wide">Scheduled</span>
                                            </div>
                                            <p className="text-white/40 text-sm truncate">Background video loop of assembly process.</p>
                                            <div className="flex items-center gap-4 mt-2">
                                                <span className="text-xs text-white/30 flex items-center gap-1">
                                                    <span className="material-symbols-outlined text-[14px]">schedule</span>
                                                    Goes live: Oct 24, 10:00 AM
                                                </span>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button className="p-2 text-white/40 hover:text-white transition-colors rounded-lg hover:bg-white/5">
                                                <span className="material-symbols-outlined text-[20px]">edit</span>
                                            </button>
                                        </div>
                                    </div>

                                    {/* Product Grid Section Card */}
                                    <div className="group relative bg-surface-dark rounded-xl border border-white/5 p-4 flex gap-4 items-center hover:bg-[#2a2a2a] transition-all cursor-pointer">
                                        <div className="text-white/20 cursor-grab hover:text-white/60">
                                            <span className="material-symbols-outlined">drag_indicator</span>
                                        </div>
                                        <div className="relative h-20 w-32 shrink-0 rounded-lg overflow-hidden bg-black">
                                            {/* Grid representation */}
                                            <div className="grid grid-cols-2 gap-0.5 h-full w-full p-0.5 bg-neutral-800">
                                                <div className="bg-neutral-700"></div>
                                                <div className="bg-neutral-700"></div>
                                                <div className="bg-neutral-700"></div>
                                                <div className="bg-neutral-700"></div>
                                            </div>
                                            <span className="absolute bottom-1 left-2 text-[10px] text-white/80 font-medium uppercase tracking-wider drop-shadow-md">Grid</span>
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-2 mb-1">
                                                <h4 className="text-white font-medium text-base truncate">New Arrivals: Diver 300M</h4>
                                                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-yellow-500/10 text-yellow-500 border border-yellow-500/20 uppercase tracking-wide">Draft</span>
                                            </div>
                                            <p className="text-white/40 text-sm truncate">4 items grid with view all button.</p>
                                        </div>
                                        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button className="p-2 text-white/40 hover:text-white transition-colors rounded-lg hover:bg-white/5">
                                                <span className="material-symbols-outlined text-[20px]">edit</span>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                                {/* Add New Placeholder */}
                                <button className="w-full mt-4 h-24 rounded-xl border-2 border-dashed border-white/10 hover:border-primary/40 hover:bg-white/5 flex flex-col items-center justify-center gap-2 text-white/30 hover:text-primary transition-all group">
                                    <span className="material-symbols-outlined text-[32px] group-hover:scale-110 transition-transform">add_circle</span>
                                    <span className="text-sm font-medium">Add New Section</span>
                                </button>
                            </div>

                            {/* Right Editor Panel */}
                            <aside className="w-[400px] bg-surface-dark border-l border-white/5 flex flex-col h-full overflow-hidden shadow-2xl z-10">
                                {/* Editor Header */}
                                <div className="p-5 border-b border-white/5 flex items-center justify-between shrink-0 bg-surface-dark">
                                    <div>
                                        <span className="text-xs text-primary font-bold uppercase tracking-wider mb-1 block">Editing</span>
                                        <h3 className="text-white font-display font-semibold text-lg">Main Hero Slider</h3>
                                    </div>
                                    <div className="flex gap-2">
                                        <span className="material-symbols-outlined text-white/40 cursor-pointer hover:text-white">help</span>
                                        <span className="material-symbols-outlined text-white/40 cursor-pointer hover:text-white">close</span>
                                    </div>
                                </div>
                                {/* Editor Form Content */}
                                <div className="flex-1 overflow-y-auto p-6 space-y-8">
                                    {/* Content Group */}
                                    <div className="space-y-4">
                                        <div className="flex items-center justify-between">
                                            <label className="text-xs font-bold text-white/40 uppercase tracking-widest">Content</label>
                                            <span className="text-xs text-steel-blue cursor-pointer hover:underline">Clear all</span>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm text-white/80 font-medium">Heading</label>
                                            <input className="w-full bg-background-dark border border-white/10 rounded-lg px-3 py-2.5 text-white text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder-white/20" type="text" defaultValue="The new Chrono-Master" />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm text-white/80 font-medium">Subheading</label>
                                            <textarea className="w-full bg-background-dark border border-white/10 rounded-lg px-3 py-2.5 text-white text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder-white/20 h-20 resize-none" defaultValue="Engineering meets elegance. Discover the pinnacle of modern horology."></textarea>
                                        </div>
                                        <div className="flex gap-3">
                                            <div className="space-y-2 flex-1">
                                                <label className="text-sm text-white/80 font-medium">Button Text</label>
                                                <input className="w-full bg-background-dark border border-white/10 rounded-lg px-3 py-2.5 text-white text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" type="text" defaultValue="Discover More" />
                                            </div>
                                            <div className="space-y-2 flex-1">
                                                <label className="text-sm text-white/80 font-medium">Link URL</label>
                                                <div className="relative">
                                                    <span className="material-symbols-outlined absolute left-2.5 top-2.5 text-white/20 text-[18px]">link</span>
                                                    <input className="w-full bg-background-dark border border-white/10 rounded-lg pl-9 pr-3 py-2.5 text-white text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" type="text" defaultValue="/collections/master" />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="h-px bg-white/5 w-full"></div>
                                    {/* Media Group */}
                                    <div className="space-y-4">
                                        <div className="flex items-center justify-between">
                                            <label className="text-xs font-bold text-white/40 uppercase tracking-widest">Media</label>
                                            <span className="text-xs text-steel-blue cursor-pointer hover:underline">Media Library</span>
                                        </div>
                                        <div className="relative group cursor-pointer">
                                            <div className="aspect-video w-full rounded-lg overflow-hidden bg-black relative border border-white/10 group-hover:border-primary/50 transition-colors">
                                                <img alt="Hero background preview" className="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCx3LVOMEfEwZBUzmvsiPgbMVlV-bA1ZxVD35B48jLwGZJ24ko68WzYHGWLtlnAbQjxGzhlQC9SRXeNYtlDWH8qYj9PGNgwNE9f3Q9XqRF36qa4iCbPUJEB3F0w3JVbzizSOwUC6kCQvBU_x04FStunNZ4v0nraV2igYhgfC1vamY59_6jYc5iPHxYsl8Y8bcbDNtjbxmfHayRy_oLLqfoqrNzSjsBxPjOpV21yrlVQbhiZhm1j4sU0uXxHb0NgOs5gBacN-rcrhA" />
                                                <div className="absolute inset-0 flex flex-col items-center justify-center">
                                                    <span className="material-symbols-outlined text-white/80 text-[32px] mb-2 drop-shadow-lg">cloud_upload</span>
                                                    <span className="text-xs text-white/80 font-medium drop-shadow-md">Click to replace image</span>
                                                    <span className="text-[10px] text-white/50 mt-1">Supports JPG, PNG, WEBP</span>
                                                </div>
                                            </div>
                                        </div>
                                        {/* Image Adjustments */}
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="text-xs text-white/60 block mb-1.5">Overlay Opacity</label>
                                                <div className="flex items-center gap-2">
                                                    <input className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-primary" max="100" min="0" type="range" defaultValue="40" />
                                                    <span className="text-xs text-white w-6">40%</span>
                                                </div>
                                            </div>
                                            <div>
                                                <label className="text-xs text-white/60 block mb-1.5">Focus Point</label>
                                                <select className="w-full bg-background-dark border border-white/10 rounded text-xs text-white py-1 px-2 focus:border-primary outline-none">
                                                    <option>Center</option>
                                                    <option>Top</option>
                                                    <option>Bottom</option>
                                                </select>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="h-px bg-white/5 w-full"></div>
                                    {/* Settings Group */}
                                    <div className="space-y-4">
                                        <label className="text-xs font-bold text-white/40 uppercase tracking-widest">Visibility & Schedule</label>
                                        <div className="flex items-center justify-between bg-background-dark p-3 rounded-lg border border-white/5">
                                            <div className="flex flex-col">
                                                <span className="text-sm font-medium text-white">Visible on Mobile</span>
                                                <span className="text-xs text-white/40">Hide this section on small screens</span>
                                            </div>
                                            {/* Toggle Switch */}
                                            <label className="relative inline-flex items-center cursor-pointer">
                                                <input defaultChecked className="sr-only peer" type="checkbox" />
                                                <div className="w-9 h-5 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary"></div>
                                            </label>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm text-white/80 font-medium">Schedule Publish</label>
                                            <div className="flex items-center gap-2 bg-background-dark border border-white/10 rounded-lg px-3 py-2.5 hover:border-white/20 transition-colors cursor-pointer">
                                                <span className="material-symbols-outlined text-steel-blue text-[20px]">calendar_month</span>
                                                <span className="text-sm text-white">Immediately</span>
                                                <span className="material-symbols-outlined text-white/20 text-[18px] ml-auto">expand_more</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                {/* Editor Footer */}
                                <div className="p-5 border-t border-white/5 shrink-0 bg-surface-dark flex gap-3">
                                    <button className="flex-1 py-2.5 rounded-lg border border-white/10 text-white text-sm font-medium hover:bg-white/5 transition-colors">Discard</button>
                                    <button className="flex-1 py-2.5 rounded-lg bg-white text-black text-sm font-bold hover:bg-gray-200 transition-colors">Save Section</button>
                                </div>
                            </aside>
                        </div>
                    </>
                )}
            </main>

            {/* Floating Background Decorative Elements */}
            <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0 overflow-hidden">
                <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px]"></div>
                <div className="absolute bottom-[-10%] left-[10%] w-[300px] h-[300px] bg-steel-blue/5 rounded-full blur-[100px]"></div>
            </div>
        </div>
    );
};

export default AdminDashboard;
