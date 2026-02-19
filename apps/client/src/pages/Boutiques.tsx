
import React from 'react';

const Boutiques: React.FC = () => {
    return (
        <div className="bg-background-dark min-h-screen text-white font-sans selection:bg-primary selection:text-background-dark">
            {/* Map Hero Section */}
            <section className="relative w-full border-b border-white/5 pt-20">
                <div className="absolute inset-0 z-0">
                    <div className="w-full h-full bg-[#161616] relative overflow-hidden">
                        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "url('data:image/svg+xml,%3Csvg width=\\'60\\' height=\\'60\\' viewBox=\\'0 0 60 60\\' xmlns=\\'0.0.0.0/svg\\'%3E%3Cg fill=\\'%23ffffff\\' fill-opacity=\\'0.05\\'%3E%3Cpath d=\\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')" }}></div>
                        <div className="absolute inset-0 flex items-center justify-center opacity-30 pointer-events-none">
                            <svg className="w-full h-full max-w-[1400px] fill-current text-gray-600" viewBox="0 0 1000 500">
                                <path d="M148,158 C135,148 116,151 106,163 C101,168 93,171 87,169 C82,166 79,158 84,151 C91,142 93,130 91,119 C88,103 76,93 61,90 C49,88 38,94 33,105 C29,112 21,116 13,113 C5,109 0,101 2,93 C5,79 16,69 30,65 C52,59 75,64 92,78 C103,87 116,92 130,90 C146,88 158,78 163,63 C166,54 174,47 184,47 C194,47 202,55 204,65 C206,81 216,94 231,100 C247,106 257,120 258,137 C258,145 264,151 272,152 C280,152 286,146 287,138 C288,114 274,92 251,81 C232,72 221,53 222,32 C223,14 238,0 256,0 C274,0 289,14 290,32 C291,52 305,68 324,73 C340,78 351,92 353,108 C354,116 360,122 368,122 C376,123 383,117 384,109 C386,84 371,61 346,51 C332,45 323,32 323,18 C323,8 331,0 341,0 L858,0 C868,0 876,8 876,18 C876,32 867,45 853,51 C828,61 813,84 815,109 C816,117 823,123 831,122 C839,122 845,116 846,108 C848,92 859,78 875,73 C894,68 908,52 909,32 C910,14 925,0 943,0 C961,0 976,14 977,32 C978,53 967,72 948,81 C925,92 911,114 912,138 C913,146 919,152 927,152 C935,151 941,145 941,137 C942,120 952,106 968,100 C983,94 993,81 995,65 C997,55 1000,47 1000,47 L1000,500 L0,500 L0,158 L148,158 Z"></path>
                            </svg>
                        </div>
                        {/* Map Markers */}
                        <div className="absolute top-[30%] left-[26%] group w-3 h-3 bg-primary rounded-full cursor-pointer shadow-[0_0_0_4px_rgba(238,173,43,0.2)] hover:scale-125 hover:bg-white hover:shadow-[0_0_0_6px_rgba(238,173,43,0.4)] transition-all z-20">
                            <div className="absolute bottom-[25px] left-1/2 -translate-x-1/2 translate-y-[10px] bg-zinc-900/95 px-4 py-2 border border-white/10 rounded whitespace-nowrap opacity-0 pointer-events-none transition-all group-hover:opacity-100 group-hover:translate-y-0 text-xs tracking-wider uppercase text-primary">New York Flagship</div>
                        </div>
                        <div className="absolute top-[32%] left-[48%] group w-3 h-3 bg-primary rounded-full cursor-pointer shadow-[0_0_0_4px_rgba(238,173,43,0.2)] hover:scale-125 hover:bg-white hover:shadow-[0_0_0_6px_rgba(238,173,43,0.4)] transition-all z-20">
                            <div className="absolute bottom-[25px] left-1/2 -translate-x-1/2 translate-y-[10px] bg-zinc-900/95 px-4 py-2 border border-white/10 rounded whitespace-nowrap opacity-0 pointer-events-none transition-all group-hover:opacity-100 group-hover:translate-y-0 text-xs tracking-wider uppercase text-primary">London Boutique</div>
                        </div>
                        <div className="absolute top-[38%] left-[50%] group w-3 h-3 bg-primary rounded-full cursor-pointer shadow-[0_0_0_4px_rgba(238,173,43,0.2)] hover:scale-125 hover:bg-white hover:shadow-[0_0_0_6px_rgba(238,173,43,0.4)] transition-all z-20">
                            <div className="absolute bottom-[25px] left-1/2 -translate-x-1/2 translate-y-[10px] bg-zinc-900/95 px-4 py-2 border border-white/10 rounded whitespace-nowrap opacity-0 pointer-events-none transition-all group-hover:opacity-100 group-hover:translate-y-0 text-xs tracking-wider uppercase text-primary">Geneva Maison</div>
                        </div>
                        <div className="absolute top-[35%] left-[82%] group w-3 h-3 bg-primary rounded-full cursor-pointer shadow-[0_0_0_4px_rgba(238,173,43,0.2)] hover:scale-125 hover:bg-white hover:shadow-[0_0_0_6px_rgba(238,173,43,0.4)] transition-all z-20">
                            <div className="absolute bottom-[25px] left-1/2 -translate-x-1/2 translate-y-[10px] bg-zinc-900/95 px-4 py-2 border border-white/10 rounded whitespace-nowrap opacity-0 pointer-events-none transition-all group-hover:opacity-100 group-hover:translate-y-0 text-xs tracking-wider uppercase text-primary">Tokyo Ginza</div>
                        </div>
                        <div className="absolute top-[65%] left-[78%] group w-3 h-3 bg-primary rounded-full cursor-pointer shadow-[0_0_0_4px_rgba(238,173,43,0.2)] hover:scale-125 hover:bg-white hover:shadow-[0_0_0_6px_rgba(238,173,43,0.4)] transition-all z-20">
                            <div className="absolute bottom-[25px] left-1/2 -translate-x-1/2 translate-y-[10px] bg-zinc-900/95 px-4 py-2 border border-white/10 rounded whitespace-nowrap opacity-0 pointer-events-none transition-all group-hover:opacity-100 group-hover:translate-y-0 text-xs tracking-wider uppercase text-primary">Sydney Harbour</div>
                        </div>
                        <div className="absolute top-[48%] left-[62%] group w-3 h-3 bg-primary rounded-full cursor-pointer shadow-[0_0_0_4px_rgba(238,173,43,0.2)] hover:scale-125 hover:bg-white hover:shadow-[0_0_0_6px_rgba(238,173,43,0.4)] transition-all z-20">
                            <div className="absolute bottom-[25px] left-1/2 -translate-x-1/2 translate-y-[10px] bg-zinc-900/95 px-4 py-2 border border-white/10 rounded whitespace-nowrap opacity-0 pointer-events-none transition-all group-hover:opacity-100 group-hover:translate-y-0 text-xs tracking-wider uppercase text-primary">Dubai Mall</div>
                        </div>
                    </div>
                </div>
                <div className="relative z-10 w-full min-h-[500px] md:min-h-[600px] flex flex-col justify-center items-center pointer-events-none">
                    <div className="bg-black/40 backdrop-blur-sm p-8 md:p-12 text-center rounded-2xl border border-white/5 pointer-events-auto">
                        <p className="text-primary text-xs font-bold tracking-[0.3em] uppercase mb-4">World of Chronos</p>
                        <h1 className="text-4xl md:text-6xl font-serif text-white mb-6">Our Boutiques</h1>
                        <p className="text-gray-300 font-light text-lg max-w-lg mx-auto leading-relaxed">
                            Experience the artistry of our timepieces in person at one of our exclusive global destinations.
                        </p>
                        <div className="mt-8 flex gap-4 justify-center">
                            <button className="bg-primary text-background-dark hover:bg-white transition-colors px-6 py-3 text-xs font-bold tracking-widest uppercase rounded">
                                Find Nearest
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Locations Grid */}
            <section className="py-24 px-6 relative max-w-[1440px] mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                    <div>
                        <h2 className="text-3xl font-serif text-white mb-3">Global Destinations</h2>
                        <div className="h-0.5 w-16 bg-primary"></div>
                    </div>
                    <div className="flex gap-4">
                        <button className="px-4 py-2 text-sm font-medium text-white border-b border-white transition-colors hover:text-primary hover:border-primary">All Regions</button>
                        {['Europe', 'North America', 'Asia Pacific'].map(region => (
                            <button key={region} className="px-4 py-2 text-sm font-medium text-gray-500 hover:text-white transition-colors">{region}</button>
                        ))}
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {/* Geneva */}
                    <article className="glass-card rounded-xl overflow-hidden group hover:-translate-y-2 transition-transform duration-500 bg-white/5 border border-white/10 backdrop-blur-md">
                        <div className="relative h-64 overflow-hidden">
                            <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCRzvA3YMw_ka_8Fz_3RGCko3No60EuXIJ8YrGLYVLdqSZjD_rOglu6xuPDgBe9bJSbCobIJipCr6Dr_A4djL6zJ8wlrGNy7Xgf_dVOCDkhZTIMKX7KQRO7r-YzpjxuEo2jbjWLLyYCUvi-hWU7ceqFx_EDtQsEkJIUbOlau_nK2_i1tLMRaX7gscMGxziMcryOqxFkOGHvExDJ8JkYDCLQPrOtPoFfqNA1j8nSLF29RNi5-vhoFWBle80C1L7j9JhGe9qorU8RxA')" }}></div>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                            <div className="absolute top-4 right-4 bg-primary text-black text-[10px] font-bold px-2 py-1 uppercase tracking-widest rounded-sm">
                                Flagship
                            </div>
                        </div>
                        <div className="p-8">
                            <h3 className="text-2xl font-serif text-white mb-2">Geneva</h3>
                            <div className="space-y-4 mb-8">
                                <p className="text-gray-400 font-sans text-sm leading-relaxed border-l border-white/10 pl-4">
                                    Rue du Rhône 42<br />
                                    1204 Genève, Switzerland
                                </p>
                                <div className="flex items-center gap-2 text-primary text-xs tracking-wider uppercase font-bold">
                                    <span className="material-symbols-outlined text-sm">schedule</span>
                                    Open • Closes 7PM
                                </div>
                            </div>
                            <button className="block w-full text-center py-3 border border-primary/30 text-primary hover:bg-primary hover:text-black transition-all duration-300 text-xs font-bold uppercase tracking-widest rounded">
                                Book Appointment
                            </button>
                        </div>
                    </article>

                    {/* London */}
                    <article className="glass-card rounded-xl overflow-hidden group hover:-translate-y-2 transition-transform duration-500 bg-white/5 border border-white/10 backdrop-blur-md">
                        <div className="relative h-64 overflow-hidden">
                            <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuB3GyTWop7NS-FPaq4fpMRnT1ROD9qUNriYxD_lfnyAe2eea-bfvMC90PiyKZdUMeXzBa-FL_vo54dxWlXR7ho50kjXRbgsGk1P5-kS3TTHxfe0UBtQMVQydnOwvI71_cwp29HjydD1QavX2k1edwO8WV2GzV417dQfPk5g9D5qkKsBya4Vp59NAp58tMAXs74TR_iDy3wtxWF8MgPhxk9oJChlDnk4QS4hd5McjNdA-YrLq2qsqOTCjijWG3K0Dk98AF9aH1Lr5Q')" }}></div>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                        </div>
                        <div className="p-8">
                            <h3 className="text-2xl font-serif text-white mb-2">London</h3>
                            <div className="space-y-4 mb-8">
                                <p className="text-gray-400 font-sans text-sm leading-relaxed border-l border-white/10 pl-4">
                                    15 New Bond Street<br />
                                    London W1S 3SU, UK
                                </p>
                                <div className="flex items-center gap-2 text-gray-500 text-xs tracking-wider uppercase font-bold">
                                    <span className="material-symbols-outlined text-sm">schedule</span>
                                    Closed • Opens 10AM
                                </div>
                            </div>
                            <button className="block w-full text-center py-3 border border-primary/30 text-primary hover:bg-primary hover:text-black transition-all duration-300 text-xs font-bold uppercase tracking-widest rounded">
                                Book Appointment
                            </button>
                        </div>
                    </article>

                    {/* New York */}
                    <article className="glass-card rounded-xl overflow-hidden group hover:-translate-y-2 transition-transform duration-500 bg-white/5 border border-white/10 backdrop-blur-md">
                        <div className="relative h-64 overflow-hidden">
                            <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCUaBYaVGeu9qQ8Y-MI8DBff_FKw6JDPyyin1CkrtFvOkPoYmHn7x0lKarrueBLlRQkuMxXjkbA3NdI4bQieMi-_ieZ9gJdzsrcT0Bf5YKdsetroZlb6D0uAJirHAoh_Za6T9WLfXroXrnIQKA7WYomDwba9jMffZ0LwF7-WOlVtJ2IFUo4DXphQDukPu2NV99CedSF6oZRgZFkzejs5VT48RKnpm06wLS3twPvLKP9Wo8JkcLF8Y_MGEhK-rQC6wq1-JLSETvvDw')" }}></div>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                        </div>
                        <div className="p-8">
                            <h3 className="text-2xl font-serif text-white mb-2">New York</h3>
                            <div className="space-y-4 mb-8">
                                <p className="text-gray-400 font-sans text-sm leading-relaxed border-l border-white/10 pl-4">
                                    57th Street &amp; 5th Avenue<br />
                                    New York, NY 10022, USA
                                </p>
                                <div className="flex items-center gap-2 text-primary text-xs tracking-wider uppercase font-bold">
                                    <span className="material-symbols-outlined text-sm">schedule</span>
                                    Open • Closes 8PM
                                </div>
                            </div>
                            <button className="block w-full text-center py-3 border border-primary/30 text-primary hover:bg-primary hover:text-black transition-all duration-300 text-xs font-bold uppercase tracking-widest rounded">
                                Book Appointment
                            </button>
                        </div>
                    </article>

                    {/* Tokyo */}
                    <article className="glass-card rounded-xl overflow-hidden group hover:-translate-y-2 transition-transform duration-500 bg-white/5 border border-white/10 backdrop-blur-md">
                        <div className="relative h-64 overflow-hidden">
                            <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBC9eZM93akplzq8uDf5ctk2d3VVpjlWOA3VRigXHhlC4QAoNHQB-pru1la4JnCWAuo0stK3Qxf9wnf1TFd4xiAHNBxP4oY_AF37odAuy8KfHiBZHyrNSuU5IRe_IshaA3_twXeQViNpc4e7jnGApfBXkuhOOUitklgZRLk9Vq6WCmvuRYCfHI1CNbvotyVO9uz88ZEexJh8fu536EOLhPXnOa2YgYRkYK33xahCmqxVAk8RKuTd2A_vVnOaJJp21UvTKWksljIpw')" }}></div>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                        </div>
                        <div className="p-8">
                            <h3 className="text-2xl font-serif text-white mb-2">Tokyo</h3>
                            <div className="space-y-4 mb-8">
                                <p className="text-gray-400 font-sans text-sm leading-relaxed border-l border-white/10 pl-4">
                                    7-9-15 Ginza, Chuo-ku<br />
                                    Tokyo 104-0061, Japan
                                </p>
                                <div className="flex items-center gap-2 text-primary text-xs tracking-wider uppercase font-bold">
                                    <span className="material-symbols-outlined text-sm">schedule</span>
                                    Open • Closes 8PM
                                </div>
                            </div>
                            <button className="block w-full text-center py-3 border border-primary/30 text-primary hover:bg-primary hover:text-black transition-all duration-300 text-xs font-bold uppercase tracking-widest rounded">
                                Book Appointment
                            </button>
                        </div>
                    </article>
                </div>
            </section>

            {/* Virtual Concierge Section */}
            <section className="py-24 bg-[#0f0f0f] border-t border-white/5">
                <div className="max-w-[1440px] mx-auto px-6">
                    <div className="glass-card rounded-2xl overflow-hidden relative bg-white/5 border border-white/10">
                        <div className="absolute inset-0 opacity-10 bg-[url('https://lh3.googleusercontent.com/aida-public/AB6AXuCs-GE_SirIitbCRpUCaIyQF9FiLHAfBp3f70_0umR5WT5lsYx6Q6LQ2tEZJhAh4KBQCeX_YCqjfoCKhP2im4hh7arIPBOC3ykjb_TL1lT_dL4L5-77ZvPiuPnGw54lO4Km8v_lrq51gZx6Vao8dk5BTIzX4rrWq2ykJS8HpXbHcg4oUhIpFpwSJm-wJF4wvdHSh3GzhO6L79iB6zvwFbfe6WYc-jGE82D2F4EivGIifztLlYMOCSc0ZnZtcMcrLHHIsdn_HgqtSQ')] bg-cover bg-center"></div>
                        <div className="relative z-10 flex flex-col md:flex-row items-center p-12 md:p-20 gap-12">
                            <div className="w-full md:w-1/2">
                                <span className="text-primary text-xs font-bold tracking-[0.2em] uppercase mb-4 block">Personalized Service</span>
                                <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">Virtual Concierge</h2>
                                <p className="text-gray-300 text-lg font-light leading-relaxed mb-8">
                                    Cannot visit us in person? Connect with our expert advisors via live video. Experience our collection remotely with the same level of personal attention and expertise you would receive in our boutiques.
                                </p>
                                <ul className="space-y-4 mb-10">
                                    {['Personalized walkthrough of collections', 'Expert sizing and styling advice', 'Secure remote purchasing assistance'].map((feature, i) => (
                                        <li key={i} className="flex items-center gap-3 text-gray-400">
                                            <span className="material-symbols-outlined text-primary">check_circle</span>
                                            <span>{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                                <button className="bg-white text-black hover:bg-primary transition-colors px-8 py-4 text-sm font-bold tracking-widest uppercase rounded shadow-[0_0_20px_rgba(255,255,255,0.1)]">
                                    Connect with Expert
                                </button>
                            </div>
                            <div className="w-full md:w-1/2 flex justify-center">
                                <div className="relative w-full max-w-md aspect-[4/5] rounded-xl overflow-hidden border border-white/10 shadow-2xl">
                                    <img alt="Concierge showing watch" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA3xLceZYpOTaOuTXkU9bd0WQxPNK5ZFJMNcNuROO1S1hZi_3kdkY0dXccE1IrooN3Rl6jA_hVwbpHKWm09Be6WXBxHpWNq62zkLO_oELCJw-fcEITIApzNN_Mlv7_vhRpZ8wBlZepfHYpMn91Wq6lv7SykhglcTooY-HTdGXxLkGIqYV2FCB7168PjO_FYLUXNTE2EGKdaaO-U4RFxIv8viFLu845Lgu6krPCtwR7Cu_rHApJrvCOqqe-Qath4mzAzyRsLOkNpdw" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                                    <div className="absolute bottom-8 left-8">
                                        <div className="flex items-center gap-4">
                                            <div className="size-12 rounded-full bg-primary flex items-center justify-center text-black">
                                                <span className="material-symbols-outlined">videocam</span>
                                            </div>
                                            <div>
                                                <p className="text-white font-bold text-lg">Live Consultation</p>
                                                <p className="text-gray-400 text-sm">Available 24/7</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Boutiques;
