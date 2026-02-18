import React from 'react';
import { ChevronDown } from 'lucide-react';

const Hero: React.FC = () => {
    return (
        <section className="relative h-screen min-h-[700px] w-full flex items-center justify-center overflow-hidden">
            {/* Background Image with Parallax-like fixed attachment */}
            <div
                className="absolute inset-0 z-0 bg-cover bg-center bg-fixed"
                style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBcv5JxYgFEStwAi5_JPC5iVVgMfINWdRJHRG4OZGxTo7v-ElmU48vlwKlsrcpE_sQzWSXA_cWKhVWw_u0U5WP9R5-VFwU_Sa8u-osU7uuDc4BCT9VN1cI9kJosbPV5j9lxiRwoWLIPZ_LdqS52miRAoVnFSdZ5bibnHcdCYrbbTd0prsD73xUBUaYLxSFvM8Lr-c1s9FBb1jKj_E9CyfHQcVL4oIe_9D4KQWflDHHZAMUaav58Ik2bFqOibOxRbCepUFHYPuOv4w')" }}
            >
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-background-dark"></div>
            </div>

            <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-20 flex flex-col items-center gap-8">
                <div className="space-y-4 animate-fade-in-up">
                    <span className="inline-block py-1 px-3 border border-primary/30 rounded-full bg-black/30 backdrop-blur-sm text-primary text-xs font-bold tracking-[0.2em] uppercase mb-4">
                        New Arrival
                    </span>
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white leading-[1.1]">
                        TIMELESS <br /> <span className="text-gradient-gold">PRECISION</span>
                    </h1>
                    <p className="text-lg md:text-xl text-gray-300 font-light max-w-2xl mx-auto leading-relaxed tracking-wide">
                        The new Chrono-Masterpiece collection. Where engineering meets art in a symphony of gears.
                    </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 mt-8">
                    <button className="group relative px-8 py-4 bg-primary text-background-dark font-bold text-sm tracking-widest uppercase overflow-hidden rounded transition-transform hover:scale-105">
                        <span className="relative z-10">Explore Collection</span>
                        <div className="absolute inset-0 h-full w-full bg-white/20 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500"></div>
                    </button>
                    <button className="px-8 py-4 border border-white/20 hover:bg-white/5 text-white font-bold text-sm tracking-widest uppercase rounded transition-colors backdrop-blur-sm">
                        View Film
                    </button>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-white/50">
                <ChevronDown className="w-8 h-8" />
            </div>
        </section>
    );
};

export default Hero;
