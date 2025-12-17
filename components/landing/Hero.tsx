import React from 'react';
import { Play, Star, ShoppingBag, CheckCircle2 } from 'lucide-react';
import { MobileMenu } from './MobileMenu';
import BlurText from '../BlurText';

interface HeroProps {
    setView: (view: any) => void;
    currentUser: any;
}

export const Hero: React.FC<HeroProps> = ({ setView, currentUser }) => {
    return (
        <section className="relative pt-24 pb-20 lg:pt-32 lg:pb-32 overflow-hidden">
            {/* Abstract Background Blobs */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
                <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-purple-100/60 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob will-change-transform"></div>
                <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-blue-100/60 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000 will-change-transform"></div>
                <div className="absolute bottom-[-20%] left-[20%] w-[600px] h-[600px] bg-pink-100/60 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-4000 will-change-transform"></div>
                {/* Grid Pattern */}
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                <div className="flex flex-col lg:flex-row items-center gap-16">

                    {/* Text Content */}
                    <div className="lg:w-1/2 text-center lg:text-left z-10">
                        <div className="inline-flex items-center gap-2 bg-white/60 backdrop-blur-sm border border-white/60 rounded-full px-4 py-1.5 mb-8 shadow-sm ring-1 ring-gray-200/50">
                            <span className="flex h-2 w-2 relative">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-500"></span>
                            </span>
                            <span className="text-xs font-semibold text-primary-800 uppercase tracking-wide">#1 Digital Menu for Restaurants</span>
                        </div>

                        <div className="mb-8">
                            <BlurText
                                text="The Future of Dining is Here."
                                delay={150}
                                animateBy="words"
                                direction="top"
                                className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-gray-900 leading-[1.1] tracking-tight [&>span:nth-of-type(2)]:text-transparent [&>span:nth-of-type(2)]:bg-clip-text [&>span:nth-of-type(2)]:bg-gradient-to-r [&>span:nth-of-type(2)]:from-primary-600 [&>span:nth-of-type(2)]:to-secondary-600"
                            />
                        </div>

                        <p className="text-xl text-gray-600 mb-10 leading-relaxed max-w-2xl mx-auto lg:mx-0 font-light">
                            Transform your restaurant with a stunning contactless digital menu. Boost order value by <span className="font-bold text-gray-900">20%</span> and streamline your operations today.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                            <button
                                onClick={() => setView(currentUser ? 'dashboard' : 'login')}
                                className="bg-gray-900 text-white px-8 py-4 rounded-full font-bold text-lg shadow-xl hover:bg-gray-800 hover:scale-105 transition-all duration-200"
                            >
                                {currentUser ? 'Go to Dashboard' : 'Login as Owner'}
                            </button>
                            <button
                                onClick={() => setView('customer_menu')}
                                className="bg-white text-gray-900 border border-gray-200 px-8 py-4 rounded-full font-bold text-lg shadow-sm hover:bg-gray-50 hover:border-gray-300 transition-all duration-200 flex items-center justify-center gap-3 group"
                            >
                                <span className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center text-primary-700 group-hover:bg-primary-600 group-hover:text-white transition-colors"><Play size={14} fill="currentColor" /></span>
                                Watch Demo
                            </button>
                        </div>

                        <div className="mt-12 flex items-center justify-center lg:justify-start gap-8">
                            <div className="flex -space-x-3">
                                {[1, 2, 3, 4].map(i => (
                                    <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-gray-200 overflow-hidden">
                                        <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="User" />
                                    </div>
                                ))}
                                <div className="w-10 h-10 rounded-full border-2 border-white bg-gray-900 text-white flex items-center justify-center text-xs font-bold">+2k</div>
                            </div>
                            <div className="text-sm">
                                <div className="flex text-yellow-400 mb-1">
                                    {[1, 2, 3, 4, 5].map(i => <Star key={i} size={14} fill="currentColor" />)}
                                </div>
                                <p className="text-gray-500 font-medium">Trusted by 2,000+ venues</p>
                            </div>
                        </div>
                    </div>

                    {/* Hero Image / Phone Mockup */}
                    <div className="lg:w-1/2 flex justify-center lg:justify-end relative z-10">
                        <div className="relative animate-float">
                            {/* Background Glow behind phone */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[100%] bg-gradient-to-tr from-primary-200/40 to-secondary-200/40 rounded-full blur-3xl -z-10"></div>
                            <MobileMenu />

                            {/* Floating Elements */}
                            <div className="absolute left-1/2 -translate-x-1/2 top-[10%] bg-white p-4 rounded-2xl shadow-xl border border-gray-100 animate-bounce duration-[3000ms] z-50 w-max">
                                <div className="flex items-center gap-3">
                                    <div className="bg-green-100 p-2 rounded-full text-green-600"><ShoppingBag size={20} /></div>
                                    <div>
                                        <p className="text-xs text-gray-500 font-medium">New Order</p>
                                        <p className="font-bold text-gray-900">₹1,240.00</p>
                                    </div>
                                </div>
                            </div>

                            <div className="absolute -left-8 bottom-32 bg-white p-4 rounded-2xl shadow-xl border border-gray-100 animate-bounce duration-[4000ms]">
                                <div className="flex items-center gap-3">
                                    <div className="bg-yellow-100 p-2 rounded-full text-yellow-600"><Star size={20} fill="currentColor" /></div>
                                    <div>
                                        <p className="text-xs text-gray-500 font-medium">Customer Rating</p>
                                        <p className="font-bold text-gray-900">4.9/5.0</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
