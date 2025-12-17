import React from 'react';
import { CheckCircle2, ChefHat } from 'lucide-react';
import { motion } from 'framer-motion';

export const HowItWorks: React.FC = () => {
    return (
        <section className="py-24 bg-slate-900 text-white relative overflow-hidden" id="how-it-works">
            {/* Decorative BG */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary-900/50 to-transparent"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="flex flex-col lg:flex-row gap-16 items-center">
                    <div className="lg:w-1/2">
                        <h2 className="text-base font-semibold text-primary-400 uppercase tracking-wide mb-2">Simple Process</h2>
                        <h3 className="text-4xl font-bold text-white mb-6">Go digital in minutes, not days.</h3>
                        <p className="text-gray-400 text-lg mb-10">We've simplified the onboarding process so you can focus on cooking great food.</p>

                        <div className="space-y-8">
                            {[
                                { step: "01", title: "Create your account", desc: "Sign up and access your dashboard instantly." },
                                { step: "02", title: "Upload your menu", desc: "Add items, prices, and photos. Or send us a PDF and we'll do it." },
                                { step: "03", title: "Generate QR Codes", desc: "Download your custom branded QR codes and place them on tables." },
                                { step: "04", title: "Start taking orders", desc: "Customers scan, view, and order. You see orders in real-time." }
                            ].map((item, i) => (
                                <div key={i} className="flex gap-6 group">
                                    <div className="flex-shrink-0 w-12 h-12 rounded-full border border-gray-700 flex items-center justify-center text-primary-400 font-bold font-mono group-hover:bg-primary-600 group-hover:text-white group-hover:border-primary-600 transition-all">
                                        {item.step}
                                    </div>
                                    <div>
                                        <h4 className="text-xl font-bold text-white mb-1">{item.title}</h4>
                                        <p className="text-gray-400 text-sm">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="lg:w-1/2 flex items-center justify-center relative min-h-[500px]">
                        <SeeSawAnimation />
                    </div>
                </div>
            </div>
        </section>
    );
};



const SeeSawAnimation = () => {
    return (
        <div className="relative w-full max-w-[500px] h-[300px] flex items-center justify-center">
            {/* Base/Fulcrum */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[30px] border-l-transparent border-r-[30px] border-r-transparent border-b-[50px] border-b-gray-700 z-0"></div>

            <div className="w-full relative z-10 group perspective-1000">
                <SeeSawPlank />
            </div>
        </div>
    );
};

const SeeSawPlank = () => {
    const [tilt, setTilt] = React.useState(0); // 0 = balanced, 10 = right down, -10 = left down

    return (
        <motion.div
            className="w-full h-4 bg-gray-600 rounded-full relative flex items-center justify-between px-4 origin-center"
            animate={{ rotate: tilt }}
            transition={{ type: "spring", stiffness: 100, damping: 10 }}
        >
            {/* Left Side: Apna Menu Logo */}
            <motion.div
                className="relative -top-16 cursor-pointer"
                onHoverStart={() => setTilt(-15)}
                onHoverEnd={() => setTilt(0)}
                whileHover={{ scale: 1.1 }}
            >
                <div className="w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 bg-white rounded-2xl shadow-xl flex flex-col items-center justify-center border-4 border-primary-500 relative z-20">
                    <ChefHat size={48} className="text-primary-600 mb-2" />
                    <span className="font-bold text-gray-900 text-lg">Apna Menu</span>
                    <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 w-1 h-12 bg-gray-400"></div>
                </div>
            </motion.div>

            {/* Right Side: Old Menu */}
            <motion.div
                className="relative -top-16 cursor-pointer"
                onHoverStart={() => setTilt(15)}
                onHoverEnd={() => setTilt(0)}
                whileHover={{ scale: 1.1 }}
            >
                <div className="w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 bg-gray-200 rounded-2xl shadow-xl overflow-hidden relative z-20 transform rotate-3 border-4 border-gray-300 filter sepia-[.3]">
                    <img
                        src="/images/old_worn_paper_menu.png"
                        alt="Old Menu"
                        className="w-full h-full object-cover opacity-80"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/10">
                        <span className="bg-red-600 text-white px-2 py-1 text-xs font-bold -rotate-12 rounded mt-8">OUTDATED</span>
                    </div>
                    <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 w-1 h-12 bg-gray-400"></div>
                </div>
            </motion.div>
        </motion.div>
    );
};
