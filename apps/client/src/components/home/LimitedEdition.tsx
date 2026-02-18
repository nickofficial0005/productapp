import React from 'react';

const LimitedEdition: React.FC = () => {
    return (
        <section className="relative py-32 overflow-hidden flex items-center">
            <div className="absolute inset-0 z-0">
                <div
                    className="absolute inset-0 bg-cover bg-center bg-fixed opacity-30"
                    style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCUaBYaVGeu9qQ8Y-MI8DBff_FKw6JDPyyin1CkrtFvOkPoYmHn7x0lKarrueBLlRQkuMxXjkbA3NdI4bQieMi-_ieZ9gJdzsrcT0Bf5YKdsetroZlb6D0uAJirHAoh_Za6T9WLfXroXrnIQKA7WYomDwba9jMffZ0LwF7-WOlVtJ2IFUo4DXphQDukPu2NV99CedSF6oZRgZFkzejs5VT48RKnpm06wLS3twPvLKP9Wo8JkcLF8Y_MGEhK-rQC6wq1-JLSETvvDw')" }}
                ></div>
                <div className="absolute inset-0 bg-gradient-radial from-transparent to-background-dark"></div>
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="max-w-5xl mx-auto glass-card rounded-2xl p-8 md:p-12 border border-primary/20 bg-black/40">
                    <div className="flex flex-col md:flex-row items-center gap-12">
                        <div className="w-full md:w-1/2 flex justify-center">
                            <img
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDqcCZUsq4DWFigE35mTJPMmik5Tk-vvRFgP-mREaFOXz69WAwQRetZXfpRb3nhIT_LnSFSuNA20-nM39ITuEn0i803WYR5kFVNO9As2SwI24mlUwtJp7Ht4YzGscd3Gk3_-laOGylEqc5VM9Y645ob8AsvfUkwaX0hz-BF2NX8C4VS5oGGq3OgbZfgFROM1mk5Q3_Ac_JF_NQmMQYe4wRRiuaYlaUrN50SawvRKcht-ZilrgHRqQMa9Q0JfMkYbgJKOS07s58qrA"
                                alt="Limited Edition Watch"
                                className="w-64 md:w-80 drop-shadow-2xl filter brightness-110 contrast-125 rounded-lg"
                            />
                        </div>
                        <div className="w-full md:w-1/2 text-center md:text-left">
                            <span className="inline-block py-1 px-3 bg-primary/20 text-primary border border-primary/20 rounded text-xs font-bold tracking-widest uppercase mb-6">
                                Limited Edition • 500 Units
                            </span>
                            <h2 className="text-4xl md:text-5xl font-bold text-white mb-2">Obsidian Gold Mk. IV</h2>
                            <p className="text-gray-400 mb-8 font-light">
                                The darkest shade of black meets the brilliance of pure gold.
                                Secure your piece of history before time runs out.
                            </p>

                            {/* Timer */}
                            <div className="flex justify-center md:justify-start gap-4 mb-10">
                                <div className="text-center">
                                    <div className="bg-surface-dark border border-white/10 w-16 h-16 md:w-20 md:h-20 rounded flex items-center justify-center mb-2">
                                        <span className="text-2xl md:text-3xl font-bold text-primary font-mono">02</span>
                                    </div>
                                    <span className="text-xs text-gray-500 uppercase tracking-wider">Days</span>
                                </div>
                                <div className="text-center">
                                    <div className="bg-surface-dark border border-white/10 w-16 h-16 md:w-20 md:h-20 rounded flex items-center justify-center mb-2">
                                        <span className="text-2xl md:text-3xl font-bold text-primary font-mono">14</span>
                                    </div>
                                    <span className="text-xs text-gray-500 uppercase tracking-wider">Hours</span>
                                </div>
                                <div className="text-center">
                                    <div className="bg-surface-dark border border-white/10 w-16 h-16 md:w-20 md:h-20 rounded flex items-center justify-center mb-2">
                                        <span className="text-2xl md:text-3xl font-bold text-primary font-mono">32</span>
                                    </div>
                                    <span className="text-xs text-gray-500 uppercase tracking-wider">Mins</span>
                                </div>
                            </div>

                            <button className="w-full md:w-auto px-10 py-4 bg-primary text-background-dark font-bold text-sm tracking-widest uppercase rounded hover:bg-white transition-colors shadow-[0_0_20px_rgba(238,173,43,0.3)]">
                                Reserve Now
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default LimitedEdition;
