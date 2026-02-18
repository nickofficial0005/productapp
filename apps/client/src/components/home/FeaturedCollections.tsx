import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const collections = [
    {
        title: "Sky Dweller Pro",
        series: "The Aviator Series",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB3GyTWop7NS-FPaq4fpMRnT1ROD9qUNriYxD_lfnyAe2eea-bfvMC90PiyKZdUMeXzBa-FL_vo54dxWlXR7ho50kjXRbgsGk1P5-kS3TTHxfe0UBtQMVQydnOwvI71_cwp29HjydD1QavX2k1edwO8WV2GzV417dQfPk5g9D5qkKsBya4Vp59NAp58tMAXs74TR_iDy3wtxWF8MgPhxk9oJChlDnk4QS4hd5McjNdA-YrLq2qsqOTCjijWG3K0Dk98AF9aH1Lr5Q",
        desc: "Precision at 30,000 feet"
    },
    {
        title: "Royal Gold Mk II",
        series: "Grand Tourbillon",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuACxju4UTXj4D5DaKCuvSSAac0rM0TcCyGtZyEbGB4Lm9ZzAvlrSDy9PIAp0f-Dsf7t9618nkW_iRgXCYyQJWZSkHD-u1VqC0-WiJB395NUEf595QWonJ68vXgNT7sl9FkbqE7gCzfvhA3cOl4nF9uvZ9JWJoPZAJmlbSC2FEyn9idc3YqqUYX9JDGqcD7xb5c9iEgFfLJqkIci_yBbNHM0k3nLObeaDDEZSEWMkYcsMUMSRw9ya8a3ruzTuRh0E9kAuuTHUgK55g",
        desc: "Engineering peak"
    },
    {
        title: "Abyss Master 300m",
        series: "Diver Pro",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBC9eZM93akplzq8uDf5ctk2d3VVpjlWOA3VRigXHhlC4QAoNHQB-pru1la4JnCWAuo0stK3Qxf9wnf1TFd4xiAHNBxP4oY_AF37odAuy8KfHiBZHyrNSuU5IRe_IshaA3_twXeQViNpc4e7jnGApfBXkuhOOUitklgZRLk9Vq6WCmvuRYCfHI1CNbvotyVO9uz88ZEexJh8fu536EOLhPXnOa2YgYRkYK33xahCmqxVAk8RKuTd2A_vVnOaJJp21UvTKWksljIpw",
        desc: "Depth mastered"
    },
    {
        title: "1952 Classic",
        series: "Heritage",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCs-GE_SirIitbCRpUCaIyQF9FiLHAfBp3f70_0umR5WT5lsYx6Q6LQ2tEZJhAh4KBQCeX_YCqjfoCKhP2im4hh7arIPBOC3ykjb_TL1lT_dL4L5-77ZvPiuPnGw54lO4Km8v_lrq51gZx6Vao8dk5BTIzX4rrWq2ykJS8HpXbHcg4oUhIpFpwSJm-wJF4wvdHSh3GzhO6L79iB6zvwFbfe6WYc-jGE82D2F4EivGIifztLlYMOCSc0ZnZtcMcrLHHIsdn_HgqtSQ",
        desc: "Vintage soul"
    }
];

const FeaturedCollections: React.FC = () => {
    return (
        <section className="py-24 bg-background-dark relative overflow-hidden">
            <div className="max-w-[1440px] mx-auto px-6 mb-12 flex items-end justify-between">
                <div>
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-2 tracking-tight">Featured Collections</h2>
                    <div className="h-1 w-20 bg-primary"></div>
                </div>
                <div className="hidden md:flex gap-2">
                    <button className="size-10 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-primary hover:text-black transition-colors">
                        <ArrowLeft className="w-5 h-5" />
                    </button>
                    <button className="size-10 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-primary hover:text-black transition-colors">
                        <ArrowRight className="w-5 h-5" />
                    </button>
                </div>
            </div>

            {/* Scroll Container */}
            <div className="flex overflow-x-auto gap-6 px-6 pb-8 scrollbar-hide snap-x snap-mandatory">
                {collections.map((item, index) => (
                    <div key={index} className="glass-card min-w-[300px] md:min-w-[400px] rounded-xl overflow-hidden snap-center group cursor-pointer relative">
                        <div className="aspect-[4/5] relative overflow-hidden">
                            <div
                                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                                style={{ backgroundImage: `url('${item.image}')` }}
                            ></div>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>
                            <div className="absolute bottom-0 left-0 p-8 w-full">
                                <p className="text-primary text-xs font-bold tracking-widest uppercase mb-2">{item.series}</p>
                                <h3 className="text-2xl font-bold text-white mb-4">{item.title}</h3>
                                <div className="flex items-center justify-between border-t border-white/10 pt-4 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                                    <span className="text-sm text-gray-300">{item.desc}</span>
                                    <ArrowRight className="text-primary w-5 h-5" />
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default FeaturedCollections;
