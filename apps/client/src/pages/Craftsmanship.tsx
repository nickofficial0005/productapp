
import React from 'react';

const Craftsmanship: React.FC = () => {
    return (
        <div className="bg-background-dark min-h-screen text-white font-sans selection:bg-primary selection:text-background-dark">
            {/* Hero Section */}
            <section className="relative h-[90vh] w-full flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0 bg-cover bg-center bg-fixed" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBcv5JxYgFEStwAi5_JPC5iVVgMfINWdRJHRG4OZGxTo7v-ElmU48vlwKlsrcpE_sQzWSXA_cWKhVWw_u0U5WP9R5-VFwU_Sa8u-osU7uuDc4BCT9VN1cI9kJosbPV5j9lxiRwoWLIPZ_LdqS52miRAoVnFSdZ5bibnHcdCYrbbTd0prsD73xUBUaYLxSFvM8Lr-c1s9FBb1jKj_E9CyfHQcVL4oIe_9D4KQWflDHHZAMUaav58Ik2bFqOibOxRbCepUFHYPuOv4w')" }}>
                    <div className="absolute inset-0 bg-black/60"></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent to-transparent"></div>
                </div>
                <div className="relative z-10 text-center px-6 max-w-5xl mx-auto flex flex-col items-center gap-8 pt-20">
                    <span className="text-primary text-xs font-bold tracking-[0.3em] uppercase opacity-0 animate-[fadeIn_1s_ease-out_forwards]">
                        Since 1984
                    </span>
                    <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif italic text-white leading-tight opacity-0 animate-[fadeInUp_1s_ease-out_0.3s_forwards]">
                        The Art of <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#f3e5ab] via-[#d4af37] to-[#aa8420] not-italic">Horology</span>
                    </h1>
                    <p className="text-lg md:text-xl text-gray-300 font-light max-w-2xl mx-auto leading-relaxed opacity-0 animate-[fadeInUp_1s_ease-out_0.6s_forwards]">
                        A journey into the heart of mechanical perfection. Where time is not just measured, but crafted.
                    </p>
                    <div className="mt-12 h-16 w-[1px] bg-gradient-to-b from-primary to-transparent opacity-0 animate-[fadeIn_1s_ease-out_1s_forwards]"></div>
                </div>
            </section>

            {/* Assembly Section */}
            <section className="py-32 bg-background-dark relative">
                <div className="max-w-[1440px] mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                        <div className="space-y-8 order-2 lg:order-1">
                            <div className="flex items-center gap-4">
                                <div className="h-[1px] w-12 bg-primary"></div>
                                <span className="text-primary text-xs font-bold tracking-[0.2em] uppercase">The Master's Touch</span>
                            </div>
                            <h2 className="text-4xl md:text-5xl lg:text-6xl text-white font-serif leading-tight">
                                Precision in <br />Every Movement
                            </h2>
                            <p className="text-gray-400 text-lg leading-relaxed font-light">
                                In the silence of our Geneva atelier, master watchmakers breathe life into cold metal. Each movement is assembled by hand, a process that demands patience, steady hands, and an obsessive attention to detail.
                            </p>
                            <div className="grid grid-cols-2 gap-8 pt-8">
                                <div>
                                    <span className="block text-3xl font-serif text-white mb-2">400+</span>
                                    <span className="text-xs text-gray-500 uppercase tracking-widest">Hours of Assembly</span>
                                </div>
                                <div>
                                    <span className="block text-3xl font-serif text-white mb-2">120</span>
                                    <span className="text-xs text-gray-500 uppercase tracking-widest">Individual Parts</span>
                                </div>
                            </div>
                        </div>
                        <div className="relative order-1 lg:order-2 group">
                            <div className="absolute -inset-4 bg-gradient-to-br from-[#d4af37] via-[#aa8420] to-transparent rounded-full opacity-20 blur-2xl group-hover:opacity-30 transition-opacity duration-700"></div>
                            <div className="relative aspect-[4/5] md:aspect-square overflow-hidden rounded-sm border border-white/10">
                                <img alt="Watchmaker hands working on a movement" className="w-full h-full object-cover transform transition-transform duration-[2s] group-hover:scale-110 grayscale group-hover:grayscale-0" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCRzvA3YMw_ka_8Fz_3RGCko3No60EuXIJ8YrGLYVLdqSZjD_rOglu6xuPDgBe9bJSbCobIJipCr6Dr_A4djL6zJ8wlrGNy7Xgf_dVOCDkhZTIMKX7KQRO7r-YzpjxuEo2jbjWLLyYCUvi-hWU7ceqFx_EDtQsEkJIUbOlau_nK2_i1tLMRaX7gscMGxziMcryOqxFkOGHvExDJ8JkYDCLQPrOtPoFfqNA1j8nSLF29RNi5-vhoFWBle80C1L7j9JhGe9qorU8RxA" />
                                <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-transparent transition-colors">
                                    <button className="size-20 rounded-full border border-white/30 backdrop-blur-sm flex items-center justify-center text-white hover:bg-primary hover:text-black hover:border-primary transition-all duration-300 group-hover:scale-110">
                                        <span className="material-symbols-outlined text-4xl ml-1">play_arrow</span>
                                    </button>
                                </div>
                            </div>
                            <div className="absolute -bottom-6 -left-6 bg-surface-dark p-6 border border-white/5 shadow-2xl max-w-xs hidden md:block">
                                <p className="font-serif italic text-xl text-gray-300">"Perfection is not an act, but a habit."</p>
                                <p className="text-xs text-primary mt-2 tracking-widest uppercase">— Head of Atelier</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Materials Section */}
            <section className="py-32 bg-[#0d0d0d] relative overflow-hidden">
                <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-[#1a1a1a] to-transparent opacity-50"></div>
                <div className="max-w-[1440px] mx-auto px-6 relative z-10">
                    <div className="text-center mb-24 max-w-3xl mx-auto">
                        <span className="text-primary text-xs font-bold tracking-[0.2em] uppercase mb-4 block">Rare Elements</span>
                        <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">Materials of Distinction</h2>
                        <p className="text-gray-400 font-light">We travel the globe to source materials that offer unparalleled durability and aesthetic brilliance.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Titanium */}
                        <div className="glass-card p-8 rounded-xl group hover:bg-white/5 transition-all duration-500 cursor-pointer border-t border-white/10 hover:border-primary/50 relative">
                            <div className="h-48 mb-8 overflow-hidden rounded bg-black/50 relative">
                                <img alt="Titanium texture" className="w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-700 mix-blend-overlay" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBC9eZM93akplzq8uDf5ctk2d3VVpjlWOA3VRigXHhlC4QAoNHQB-pru1la4JnCWAuo0stK3Qxf9wnf1TFd4xiAHNBxP4oY_AF37odAuy8KfHiBZHyrNSuU5IRe_IshaA3_twXeQViNpc4e7jnGApfBXkuhOOUitklgZRLk9Vq6WCmvuRYCfHI1CNbvotyVO9uz88ZEexJh8fu536EOLhPXnOa2YgYRkYK33xahCmqxVAk8RKuTd2A_vVnOaJJp21UvTKWksljIpw" />
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <span className="text-6xl font-serif text-white/10 group-hover:text-white/20 transition-colors">Ti</span>
                                </div>
                            </div>
                            <h3 className="text-2xl font-serif text-white mb-3">Grade 5 Titanium</h3>
                            <p className="text-gray-500 text-sm leading-relaxed mb-6 group-hover:text-gray-400 transition-colors">
                                Used in aerospace engineering, this alloy offers superior strength-to-weight ratio and exceptional corrosion resistance.
                            </p>
                            <div className="flex items-center gap-2 text-primary text-xs font-bold tracking-widest uppercase opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                                View Specs <span className="material-symbols-outlined text-sm">arrow_forward</span>
                            </div>
                        </div>

                        {/* Gold */}
                        <div className="glass-card p-8 rounded-xl group hover:bg-white/5 transition-all duration-500 cursor-pointer border-t border-white/10 hover:border-primary/50 relative transform md:-translate-y-8">
                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#f3e5ab] via-[#d4af37] to-[#aa8420] opacity-0 group-hover:opacity-100 transition-opacity"></div>
                            <div className="h-48 mb-8 overflow-hidden rounded bg-black/50 relative">
                                <img alt="Gold texture" className="w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-700 mix-blend-overlay" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA3xLceZYpOTaOuTXkU9bd0WQxPNK5ZFJMNcNuROO1S1hZi_3kdkY0dXccE1IrooN3Rl6jA_hVwbpHKWm09Be6WXBxHpWNq62zkLO_oELCJw-fcEITIApzNN_Mlv7_vhRpZ8wBlZepfHYpMn91Wq6lv7SykhglcTooY-HTdGXxLkGIqYV2FCB7168PjO_FYLUXNTE2EGKdaaO-U4RFxIv8viFLu845Lgu6krPCtwR7Cu_rHApJrvCOqqe-Qath4mzAzyRsLOkNpdw" />
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <span className="text-6xl font-serif text-white/10 group-hover:text-white/20 transition-colors">Au</span>
                                </div>
                            </div>
                            <h3 className="text-2xl font-serif text-white mb-3">18k Rose Gold</h3>
                            <p className="text-gray-500 text-sm leading-relaxed mb-6 group-hover:text-gray-400 transition-colors">
                                Our proprietary blend creates a warm, enduring luster that resists fading, forged in our own foundry.
                            </p>
                            <div className="flex items-center gap-2 text-primary text-xs font-bold tracking-widest uppercase opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                                View Specs <span className="material-symbols-outlined text-sm">arrow_forward</span>
                            </div>
                        </div>

                        {/* Sapphire */}
                        <div className="glass-card p-8 rounded-xl group hover:bg-white/5 transition-all duration-500 cursor-pointer border-t border-white/10 hover:border-primary/50 relative">
                            <div className="h-48 mb-8 overflow-hidden rounded bg-black/50 relative">
                                <img alt="Sapphire crystal texture" className="w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-700 mix-blend-overlay" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCUaBYaVGeu9qQ8Y-MI8DBff_FKw6JDPyyin1CkrtFvOkPoYmHn7x0lKarrueBLlRQkuMxXjkbA3NdI4bQieMi-_ieZ9gJdzsrcT0Bf5YKdsetroZlb6D0uAJirHAoh_Za6T9WLfXroXrnIQKA7WYomDwba9jMffZ0LwF7-WOlVtJ2IFUo4DXphQDukPu2NV99CedSF6oZRgZFkzejs5VT48RKnpm06wLS3twPvLKP9Wo8JkcLF8Y_MGEhK-rQC6wq1-JLSETvvDw" />
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <span className="text-6xl font-serif text-white/10 group-hover:text-white/20 transition-colors">Al</span>
                                </div>
                            </div>
                            <h3 className="text-2xl font-serif text-white mb-3">Sapphire Crystal</h3>
                            <p className="text-gray-500 text-sm leading-relaxed mb-6 group-hover:text-gray-400 transition-colors">
                                Synthetically grown and diamond-cut, providing a scratch-resistant shield of absolute clarity.
                            </p>
                            <div className="flex items-center gap-2 text-primary text-xs font-bold tracking-widest uppercase opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                                View Specs <span className="material-symbols-outlined text-sm">arrow_forward</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Timeline Section */}
            <section className="py-32 bg-background-dark relative">
                <div className="max-w-[1000px] mx-auto px-6">
                    <div className="text-center mb-24">
                        <span className="text-primary text-xs font-bold tracking-[0.2em] uppercase mb-4 block">History</span>
                        <h2 className="text-4xl md:text-5xl font-serif text-white">A Legacy of Precision</h2>
                    </div>
                    <div className="relative space-y-24 before:content-[''] before:absolute before:top-0 before:bottom-0 before:left-1/2 before:w-px before:bg-gradient-to-b before:from-transparent before:via-[#d4af37] before:to-transparent before:-translate-x-1/2 before:hidden md:before:block">
                        {/* 1984 */}
                        <div className="relative grid grid-cols-1 md:grid-cols-2 gap-12 items-center group">
                            <div className="hidden md:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-background-dark border-2 border-primary rounded-full z-10 group-hover:scale-150 transition-transform duration-300"></div>
                            <div className="md:text-right md:pr-12">
                                <span className="text-6xl font-serif text-white/5 font-bold absolute -top-10 left-0 md:left-auto md:right-10 z-0 select-none">1984</span>
                                <h3 className="text-2xl font-serif text-white relative z-10 mb-4">The Foundation</h3>
                                <p className="text-gray-400 font-light relative z-10">
                                    Founded in a small workshop in Le Locle, focusing on creating the thinnest movement of its time.
                                </p>
                            </div>
                            <div className="md:pl-12">
                                <div className="aspect-video bg-surface-dark rounded border border-white/5 overflow-hidden">
                                    <img alt="Vintage workshop" className="w-full h-full object-cover opacity-70 group-hover:scale-105 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCs-GE_SirIitbCRpUCaIyQF9FiLHAfBp3f70_0umR5WT5lsYx6Q6LQ2tEZJhAh4KBQCeX_YCqjfoCKhP2im4hh7arIPBOC3ykjb_TL1lT_dL4L5-77ZvPiuPnGw54lO4Km8v_lrq51gZx6Vao8dk5BTIzX4rrWq2ykJS8HpXbHcg4oUhIpFpwSJm-wJF4wvdHSh3GzhO6L79iB6zvwFbfe6WYc-jGE82D2F4EivGIifztLlYMOCSc0ZnZtcMcrLHHIsdn_HgqtSQ" />
                                </div>
                            </div>
                        </div>

                        {/* 1998 */}
                        <div className="relative grid grid-cols-1 md:grid-cols-2 gap-12 items-center group">
                            <div className="hidden md:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-background-dark border-2 border-primary rounded-full z-10 group-hover:scale-150 transition-transform duration-300"></div>
                            <div className="md:order-2 md:pl-12">
                                <span className="text-6xl font-serif text-white/5 font-bold absolute -top-10 left-0 md:left-10 z-0 select-none">1998</span>
                                <h3 className="text-2xl font-serif text-white relative z-10 mb-4">The Chrono-Lock Patent</h3>
                                <p className="text-gray-400 font-light relative z-10">
                                    Revolutionizing water resistance with the patented double-seal locking crown mechanism.
                                </p>
                            </div>
                            <div className="md:order-1 md:pr-12">
                                <div className="aspect-video bg-surface-dark rounded border border-white/5 overflow-hidden">
                                    <img alt="Technical drawing" className="w-full h-full object-cover opacity-70 group-hover:scale-105 transition-transform duration-700 grayscale" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB3GyTWop7NS-FPaq4fpMRnT1ROD9qUNriYxD_lfnyAe2eea-bfvMC90PiyKZdUMeXzBa-FL_vo54dxWlXR7ho50kjXRbgsGk1P5-kS3TTHxfe0UBtQMVQydnOwvI71_cwp29HjydD1QavX2k1edwO8WV2GzV417dQfPk5g9D5qkKsBya4Vp59NAp58tMAXs74TR_iDy3wtxWF8MgPhxk9oJChlDnk4QS4hd5McjNdA-YrLq2qsqOTCjijWG3K0Dk98AF9aH1Lr5Q" />
                                </div>
                            </div>
                        </div>

                        {/* 2024 */}
                        <div className="relative grid grid-cols-1 md:grid-cols-2 gap-12 items-center group">
                            <div className="hidden md:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-background-dark border-2 border-primary rounded-full z-10 group-hover:scale-150 transition-transform duration-300"></div>
                            <div className="md:text-right md:pr-12">
                                <span className="text-6xl font-serif text-white/5 font-bold absolute -top-10 left-0 md:left-auto md:right-10 z-0 select-none">2024</span>
                                <h3 className="text-2xl font-serif text-white relative z-10 mb-4">The Obsidian Era</h3>
                                <p className="text-gray-400 font-light relative z-10">
                                    Pushing the boundaries of modern material science with the introduction of the full ceramic Obsidian collection.
                                </p>
                            </div>
                            <div className="md:pl-12">
                                <div className="aspect-video bg-surface-dark rounded border border-white/5 overflow-hidden">
                                    <img alt="Modern watch" className="w-full h-full object-cover opacity-70 group-hover:scale-105 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuACxju4UTXj4D5DaKCuvSSAac0rM0TcCyGtZyEbGB4Lm9ZzAvlrSDy9PIAp0f-Dsf7t9618nkW_iRgXCYyQJWZSkHD-u1VqC0-WiJB395NUEf595QWonJ68vXgNT7sl9FkbqE7gCzfvhA3cOl4nF9uvZ9JWJoPZAJmlbSC2FEyn9idc3YqqUYX9JDGqcD7xb5c9iEgFfLJqkIci_yBbNHM0k3nLObeaDDEZSEWMkYcsMUMSRw9ya8a3ruzTuRh0E9kAuuTHUgK55g" />
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="flex justify-center mt-24">
                        <button className="px-10 py-4 border border-primary/30 text-primary hover:bg-primary hover:text-black font-bold text-xs tracking-[0.2em] uppercase rounded transition-all duration-300">
                            Explore Full Heritage
                        </button>
                    </div>
                </div>
            </section>

            {/* Footer CTA */}
            <section className="py-32 relative bg-[#080808] border-t border-white/5">
                <div className="max-w-6xl mx-auto px-6 relative z-10">
                    <div className="glass-card rounded-2xl p-12 md:p-20 text-center border border-white/10 relative overflow-hidden">
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-1/2 bg-primary/10 blur-[100px] rounded-full pointer-events-none"></div>
                        <h2 className="text-3xl md:text-5xl font-serif text-white mb-8 relative z-10">Own a Masterpiece</h2>
                        <p className="text-gray-400 max-w-2xl mx-auto mb-12 font-light text-lg relative z-10">
                            Experience the culmination of decades of craftsmanship on your wrist. Each timepiece comes with a lifetime warranty and a certificate of authenticity.
                        </p>
                        <div className="flex flex-col md:flex-row justify-center gap-6 relative z-10">
                            <button className="px-8 py-4 bg-primary text-background-dark font-bold text-sm tracking-widest uppercase rounded hover:bg-white transition-colors shadow-[0_0_20px_rgba(212,175,55,0.3)]">
                                Explore Collections
                            </button>
                            <button className="px-8 py-4 bg-transparent border border-white/20 text-white font-bold text-sm tracking-widest uppercase rounded hover:border-white transition-colors">
                                Find a Boutique
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Craftsmanship;
