import React from 'react';
import { ArrowRight } from 'lucide-react';

const CraftsmanshipStory: React.FC = () => {
    return (
        <section className="py-20 bg-[#161616] overflow-hidden">
            <div className="max-w-[1440px] mx-auto px-6">
                <div className="text-center mb-20">
                    <span className="text-primary text-sm font-bold tracking-[0.3em] uppercase block mb-4">Heritage</span>
                    <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight">THE ART OF HOROLOGY</h2>
                </div>

                {/* Story Block 1 */}
                <div className="flex flex-col md:flex-row items-center gap-12 md:gap-24 mb-24">
                    <div className="w-full md:w-1/2 relative">
                        <div className="aspect-[4/3] rounded-lg overflow-hidden relative z-10">
                            <img
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCRzvA3YMw_ka_8Fz_3RGCko3No60EuXIJ8YrGLYVLdqSZjD_rOglu6xuPDgBe9bJSbCobIJipCr6Dr_A4djL6zJ8wlrGNy7Xgf_dVOCDkhZTIMKX7KQRO7r-YzpjxuEo2jbjWLLyYCUvi-hWU7ceqFx_EDtQsEkJIUbOlau_nK2_i1tLMRaX7gscMGxziMcryOqxFkOGHvExDJ8JkYDCLQPrOtPoFfqNA1j8nSLF29RNi5-vhoFWBle80C1L7j9JhGe9qorU8RxA"
                                alt="Watchmaker working with tools"
                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                            />
                        </div>
                        {/* Decorative element */}
                        <div className="absolute -bottom-6 -right-6 w-full h-full border border-primary/20 rounded-lg -z-0 hidden md:block"></div>
                    </div>
                    <div className="w-full md:w-1/2 space-y-6">
                        <h3 className="text-2xl md:text-3xl font-bold text-white">Hand-Assembled in Geneva</h3>
                        <p className="text-gray-400 leading-loose text-lg font-light">
                            Every Chronos timepiece is the result of over 400 hours of precision engineering. Our master watchmakers in Geneva ensure that every gear, spring, and jewel is placed with absolute perfection.
                        </p>
                        <a href="#" className="inline-flex items-center text-primary font-bold tracking-widest uppercase text-sm hover:text-white transition-colors gap-2 mt-4">
                            Discover Our Atelier <ArrowRight className="w-5 h-5" />
                        </a>
                    </div>
                </div>

                {/* Story Block 2 (Reverse) */}
                <div className="flex flex-col md:flex-row-reverse items-center gap-12 md:gap-24">
                    <div className="w-full md:w-1/2 relative">
                        <div className="aspect-[4/3] rounded-lg overflow-hidden relative z-10">
                            <img
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA3xLceZYpOTaOuTXkU9bd0WQxPNK5ZFJMNcNuROO1S1hZi_3kdkY0dXccE1IrooN3Rl6jA_hVwbpHKWm09Be6WXBxHpWNq62zkLO_oELCJw-fcEITIApzNN_Mlv7_vhRpZ8wBlZepfHYpMn91Wq6lv7SykhglcTooY-HTdGXxLkGIqYV2FCB7168PjO_FYLUXNTE2EGKdaaO-U4RFxIv8viFLu845Lgu6krPCtwR7Cu_rHApJrvCOqqe-Qath4mzAzyRsLOkNpdw"
                                alt="Macro shot of watch movement gears"
                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                            />
                        </div>
                        {/* Decorative element */}
                        <div className="absolute -top-6 -left-6 w-full h-full border border-white/10 rounded-lg -z-0 hidden md:block"></div>
                    </div>
                    <div className="w-full md:w-1/2 space-y-6">
                        <h3 className="text-2xl md:text-3xl font-bold text-white">Materials of Distinction</h3>
                        <p className="text-gray-400 leading-loose text-lg font-light">
                            We source only the finest materials—Grade 5 Titanium, 18k Rose Gold, and Scratch-Resistant Sapphire Crystal. Durability meets luxury in a form that withstands the test of time.
                        </p>
                        <a href="#" className="inline-flex items-center text-primary font-bold tracking-widest uppercase text-sm hover:text-white transition-colors gap-2 mt-4">
                            View Materials <ArrowRight className="w-5 h-5" />
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CraftsmanshipStory;
