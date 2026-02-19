
import React from 'react';

const Collections: React.FC = () => {
    return (
        <div className="bg-background-dark min-h-screen text-white font-display">
            {/* Hero Section */}
            <section className="pt-32 pb-10 px-6 max-w-[1600px] mx-auto animate-fade-in">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
                    <div className="max-w-2xl">
                        <span className="text-primary text-xs font-bold tracking-[0.3em] uppercase block mb-4">Discover Perfection</span>
                        <h1 className="text-5xl md:text-7xl text-white font-display font-medium tracking-tight">Curated Collections</h1>
                    </div>
                    <div className="hidden md:block pb-2">
                        <p className="text-gray-400 text-sm max-w-xs leading-relaxed text-right">
                            Explore our masterfully engineered series, where heritage meets modern innovation.
                        </p>
                    </div>
                </div>

                {/* Filter Bar */}
                <div className="sticky top-20 z-40 py-4 -mx-6 px-6 bg-background-dark/95 backdrop-blur-md border-b border-white/5 mb-8">
                    <div className="max-w-[1600px] mx-auto flex items-center justify-between">
                        <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide">
                            <button className="px-5 py-2 glass-bar rounded-full text-xs font-bold uppercase tracking-wider text-white border-primary/50 bg-primary/10 hover:bg-primary/20 transition-all whitespace-nowrap border border-white/5">
                                All Series
                            </button>
                            {['Movement', 'Material', 'Complications', 'Availability'].map((filter) => (
                                <button key={filter} className="px-5 py-2 border border-white/10 rounded-full text-xs font-bold uppercase tracking-wider text-gray-400 hover:text-white hover:border-white/30 transition-all whitespace-nowrap">
                                    {filter}
                                </button>
                            ))}
                        </div>
                        <div className="hidden lg:flex items-center gap-3 text-xs text-gray-500 font-bold uppercase tracking-widest">
                            <span>Showing 8 Collections</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Collections Grid */}
            <section className="pb-24 px-6 max-w-[1600px] mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                    {/* Feature Card 1 */}
                    <div className="group relative aspect-[4/5] md:aspect-[16/10] col-span-1 md:col-span-2 overflow-hidden rounded-sm cursor-pointer">
                        <div className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBcv5JxYgFEStwAi5_JPC5iVVgMfINWdRJHRG4OZGxTo7v-ElmU48vlwKlsrcpE_sQzWSXA_cWKhVWw_u0U5WP9R5-VFwU_Sa8u-osU7uuDc4BCT9VN1cI9kJosbPV5j9lxiRwoWLIPZ_LdqS52miRAoVnFSdZ5bibnHcdCYrbbTd0prsD73xUBUaYLxSFvM8Lr-c1s9FBb1jKj_E9CyfHQcVL4oIe_9D4KQWflDHHZAMUaav58Ik2bFqOibOxRbCepUFHYPuOv4w')" }}></div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500"></div>
                        <div className="absolute bottom-0 left-0 w-full p-8 md:p-12 glass-card-overlay border-t border-white/5 transition-transform duration-500">
                            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                                <div>
                                    <p className="text-primary text-xs font-bold tracking-[0.2em] uppercase mb-2">Flagship Series</p>
                                    <h3 className="text-3xl md:text-5xl font-display text-white mb-2">Grand Complication Master</h3>
                                    <p className="text-gray-300 font-light text-lg max-w-xl">The pinnacle of horological achievement, featuring perpetual calendars and moon phases.</p>
                                </div>
                                <div className="flex items-center gap-2 text-white group-hover:text-primary transition-colors">
                                    <span className="text-xs font-bold uppercase tracking-widest">Explore Series</span>
                                    <span className="material-symbols-outlined text-lg group-hover:translate-x-1 transition-transform">arrow_forward</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Card 2 */}
                    <div className="group relative aspect-[3/4] overflow-hidden rounded-sm cursor-pointer">
                        <div className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuB3GyTWop7NS-FPaq4fpMRnT1ROD9qUNriYxD_lfnyAe2eea-bfvMC90PiyKZdUMeXzBa-FL_vo54dxWlXR7ho50kjXRbgsGk1P5-kS3TTHxfe0UBtQMVQydnOwvI71_cwp29HjydD1QavX2k1edwO8WV2GzV417dQfPk5g9D5qkKsBya4Vp59NAp58tMAXs74TR_iDy3wtxWF8MgPhxk9oJChlDnk4QS4hd5McjNdA-YrLq2qsqOTCjijWG3K0Dk98AF9aH1Lr5Q')" }}></div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent"></div>
                        <div className="absolute bottom-0 left-0 w-full p-8 glass-card-overlay border-t border-white/5">
                            <p className="text-primary text-xs font-bold tracking-[0.2em] uppercase mb-2">Aviation</p>
                            <h3 className="text-3xl font-display text-white mb-2">Sky Dweller Pro</h3>
                            <p className="text-gray-400 font-light text-sm mb-6 line-clamp-2">Designed for the modern aviator, capable of tracking three time zones simultaneously with absolute precision.</p>
                            <div className="w-full h-px bg-white/10 mb-4"></div>
                            <div className="flex justify-between items-center">
                                <span className="text-xs text-gray-500 uppercase tracking-wider">6 Models Available</span>
                                <span className="material-symbols-outlined text-white group-hover:text-primary transition-colors">arrow_outward</span>
                            </div>
                        </div>
                    </div>

                    {/* Card 3 */}
                    <div className="group relative aspect-[3/4] overflow-hidden rounded-sm cursor-pointer">
                        <div className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBC9eZM93akplzq8uDf5ctk2d3VVpjlWOA3VRigXHhlC4QAoNHQB-pru1la4JnCWAuo0stK3Qxf9wnf1TFd4xiAHNBxP4oY_AF37odAuy8KfHiBZHyrNSuU5IRe_IshaA3_twXeQViNpc4e7jnGApfBXkuhOOUitklgZRLk9Vq6WCmvuRYCfHI1CNbvotyVO9uz88ZEexJh8fu536EOLhPXnOa2YgYRkYK33xahCmqxVAk8RKuTd2A_vVnOaJJp21UvTKWksljIpw')" }}></div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent"></div>
                        <div className="absolute bottom-0 left-0 w-full p-8 glass-card-overlay border-t border-white/5">
                            <p className="text-primary text-xs font-bold tracking-[0.2em] uppercase mb-2">Diving</p>
                            <h3 className="text-3xl font-display text-white mb-2">Abyss Master</h3>
                            <p className="text-gray-400 font-light text-sm mb-6 line-clamp-2">Water resistant to 3000 meters. Built with grade 5 titanium to withstand extreme pressure.</p>
                            <div className="w-full h-px bg-white/10 mb-4"></div>
                            <div className="flex justify-between items-center">
                                <span className="text-xs text-gray-500 uppercase tracking-wider">4 Models Available</span>
                                <span className="material-symbols-outlined text-white group-hover:text-primary transition-colors">arrow_outward</span>
                            </div>
                        </div>
                    </div>

                    {/* Card 4 */}
                    <div className="group relative aspect-[3/4] overflow-hidden rounded-sm cursor-pointer">
                        <div className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuACxju4UTXj4D5DaKCuvSSAac0rM0TcCyGtZyEbGB4Lm9ZzAvlrSDy9PIAp0f-Dsf7t9618nkW_iRgXCYyQJWZSkHD-u1VqC0-WiJB395NUEf595QWonJ68vXgNT7sl9FkbqE7gCzfvhA3cOl4nF9uvZ9JWJoPZAJmlbSC2FEyn9idc3YqqUYX9JDGqcD7xb5c9iEgFfLJqkIci_yBbNHM0k3nLObeaDDEZSEWMkYcsMUMSRw9ya8a3ruzTuRh0E9kAuuTHUgK55g')" }}></div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent"></div>
                        <div className="absolute bottom-0 left-0 w-full p-8 glass-card-overlay border-t border-white/5">
                            <p className="text-primary text-xs font-bold tracking-[0.2em] uppercase mb-2">Haute Horlogerie</p>
                            <h3 className="text-3xl font-display text-white mb-2">Royal Gold Mk II</h3>
                            <p className="text-gray-400 font-light text-sm mb-6 line-clamp-2">18k Rose Gold casing with a hand-wound tourbillon movement visible through the sapphire caseback.</p>
                            <div className="w-full h-px bg-white/10 mb-4"></div>
                            <div className="flex justify-between items-center">
                                <span className="text-xs text-gray-500 uppercase tracking-wider">Limited Edition</span>
                                <span className="material-symbols-outlined text-white group-hover:text-primary transition-colors">arrow_outward</span>
                            </div>
                        </div>
                    </div>

                    {/* Card 5 */}
                    <div className="group relative aspect-[3/4] overflow-hidden rounded-sm cursor-pointer">
                        <div className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCs-GE_SirIitbCRpUCaIyQF9FiLHAfBp3f70_0umR5WT5lsYx6Q6LQ2tEZJhAh4KBQCeX_YCqjfoCKhP2im4hh7arIPBOC3ykjb_TL1lT_dL4L5-77ZvPiuPnGw54lO4Km8v_lrq51gZx6Vao8dk5BTIzX4rrWq2ykJS8HpXbHcg4oUhIpFpwSJm-wJF4wvdHSh3GzhO6L79iB6zvwFbfe6WYc-jGE82D2F4EivGIifztLlYMOCSc0ZnZtcMcrLHHIsdn_HgqtSQ')" }}></div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent"></div>
                        <div className="absolute bottom-0 left-0 w-full p-8 glass-card-overlay border-t border-white/5">
                            <p className="text-primary text-xs font-bold tracking-[0.2em] uppercase mb-2">Heritage</p>
                            <h3 className="text-3xl font-display text-white mb-2">1952 Classic</h3>
                            <p className="text-gray-400 font-light text-sm mb-6 line-clamp-2">A tribute to our founding year. Clean lines, minimalist dial, and a hand-stitched alligator strap.</p>
                            <div className="w-full h-px bg-white/10 mb-4"></div>
                            <div className="flex justify-between items-center">
                                <span className="text-xs text-gray-500 uppercase tracking-wider">Classic</span>
                                <span className="material-symbols-outlined text-white group-hover:text-primary transition-colors">arrow_outward</span>
                            </div>
                        </div>
                    </div>

                    {/* Feature Card 2 */}
                    <div className="group relative aspect-[4/5] md:aspect-[21/9] col-span-1 md:col-span-2 overflow-hidden rounded-sm cursor-pointer mt-8">
                        <div className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCRzvA3YMw_ka_8Fz_3RGCko3No60EuXIJ8YrGLYVLdqSZjD_rOglu6xuPDgBe9bJSbCobIJipCr6Dr_A4djL6zJ8wlrGNy7Xgf_dVOCDkhZTIMKX7KQRO7r-YzpjxuEo2jbjWLLyYCUvi-hWU7ceqFx_EDtQsEkJIUbOlau_nK2_i1tLMRaX7gscMGxziMcryOqxFkOGHvExDJ8JkYDCLQPrOtPoFfqNA1j8nSLF29RNi5-vhoFWBle80C1L7j9JhGe9qorU8RxA')" }}></div>
                        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors duration-500"></div>
                        <div className="absolute inset-0 flex items-center justify-center p-8">
                            <div className="text-center max-w-2xl bg-black/60 backdrop-blur-sm p-10 border border-white/10">
                                <p className="text-primary text-xs font-bold tracking-[0.3em] uppercase mb-4">Atelier Exclusive</p>
                                <h3 className="text-4xl md:text-5xl font-display text-white mb-6">Bespoke Commission</h3>
                                <p className="text-gray-300 font-light text-lg mb-8 leading-relaxed">
                                    Create a one-of-a-kind timepiece. Choose your movement, case material, and strap in consultation with our master watchmakers.
                                </p>
                                <button className="inline-flex items-center justify-center px-8 py-3 bg-white text-black text-xs font-bold tracking-widest uppercase hover:bg-primary transition-colors">
                                    Start Consultation
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-16 flex flex-col items-center">
                    <p className="text-gray-500 text-xs tracking-widest uppercase mb-4">Viewing 5 of 12 Collections</p>
                    <button className="px-10 py-4 border border-white/20 hover:border-primary hover:text-primary text-white font-bold text-xs tracking-[0.2em] uppercase transition-all duration-300">
                        Load More Collections
                    </button>
                </div>
            </section>

            {/* Newsletter Section */}
            <section className="py-24 bg-[#0d0d0d] border-t border-white/5">
                <div className="max-w-xl mx-auto px-6 text-center">
                    <span className="material-symbols-outlined text-3xl text-primary mb-6 font-light">mark_email_unread</span>
                    <h3 className="text-3xl font-display text-white mb-4">Join the Inner Circle</h3>
                    <p className="text-gray-400 mb-10 font-light leading-relaxed">Be the first to know about new collections, exclusive events, and limited releases from the Maison.</p>
                    <form className="flex flex-col sm:flex-row gap-0" onSubmit={(e) => e.preventDefault()}>
                        <input
                            className="flex-1 bg-white/5 border border-white/10 border-r-0 rounded-l-sm px-6 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-primary focus:ring-0 transition-colors"
                            placeholder="Your email address"
                            type="email"
                        />
                        <button className="px-8 py-4 bg-white text-black font-bold text-xs tracking-widest uppercase rounded-r-sm hover:bg-primary transition-colors" type="button">
                            Subscribe
                        </button>
                    </form>
                </div>
            </section>
        </div>
    );
};

export default Collections;
