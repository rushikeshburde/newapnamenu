import React from 'react';
import { Check, Sparkles, Zap, TrendingUp, Shield } from 'lucide-react';

import LightRays from '../LightRays';

interface PricingProps {
    scrollToSection: (id: string) => void;
}

export const Pricing: React.FC<PricingProps> = ({ scrollToSection }) => {
    const [billingCycle, setBillingCycle] = React.useState<'monthly' | 'yearly'>('monthly');

    const prices = {
        starter: { monthly: 499, yearly: 399 },
        pro: { monthly: 899, yearly: 719 },
        business: { monthly: 1499, yearly: 1199 }
    };

    return (
        <section id="pricing" className="py-24 bg-gray-50 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full z-0 font-sans pointer-events-none">
                <LightRays
                    raysOrigin="top-center"
                    raysColor="#000202ff"
                    raysSpeed={1.5}
                    lightSpread={0.8}
                    rayLength={1.2}
                    followMouse={true}
                    mouseInfluence={0.1}
                    noiseAmount={0.1}
                    distortion={0.05}
                    className="custom-rays"
                />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-16">
<<<<<<< HEAD
                    <h2 className="text-base font-semibold text-primary-600 uppercase tracking-wide mb-2">Flexible Pricing</h2>
                    <h3 className="text-3xl font-bold text-gray-900 mb-4">Choose the plan that fits your growth</h3>
                    <p className="text-gray-600 text-lg">No hidden fees. No contracts. Cancel anytime.</p>

                    {/* Toggle */}
                    <div className="mt-8 inline-flex bg-white p-1 rounded-full border border-gray-200 relative cursor-pointer" onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'yearly' : 'monthly')}>
                        <div
                            className={`w-1/2 h-full absolute top-0 bg-primary-100 rounded-full transition-all duration-300 ease-in-out ${billingCycle === 'monthly' ? 'left-0' : 'left-1/2'}`}
                        ></div>
                        <button
                            className={`px-6 py-2 rounded-full text-sm font-bold relative z-10 transition-colors duration-300 ${billingCycle === 'monthly' ? 'text-primary-700' : 'text-gray-500'}`}
                            onClick={(e) => { e.stopPropagation(); setBillingCycle('monthly'); }}
                        >
                            Monthly
                        </button>
                        <button
                            className={`px-6 py-2 rounded-full text-sm font-bold relative z-10 transition-colors duration-300 ${billingCycle === 'yearly' ? 'text-primary-700' : 'text-gray-500'}`}
                            onClick={(e) => { e.stopPropagation(); setBillingCycle('yearly'); }}
                        >
                            Yearly <span className="text-[10px] text-green-600 font-extrabold ml-1">-20%</span>
                        </button>
                    </div>
                </div>

                <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {/* Starter Plan */}
                    <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-200 hover:shadow-md transition-all flex flex-col">
                        <div className="mb-4">
                            <h3 className="text-lg font-bold text-gray-900">Starter</h3>
                            <p className="text-gray-500 text-sm mt-1">For small cafes & trucks</p>
                        </div>
                        <div className="flex items-baseline gap-1 mb-6">
                            <span className="text-4xl font-bold text-gray-900">₹{prices.starter[billingCycle]}</span>
                            <span className="text-gray-500">/mo</span>
                        </div>
                        <div className="flex-1">
                            <ul className="space-y-4 mb-8">
                                <li className="flex items-center gap-3 text-gray-600 text-sm"><CheckCircle2 size={18} className="text-primary-600 flex-shrink-0" /> Digital Menu (View Only)</li>
                                <li className="flex items-center gap-3 text-gray-600 text-sm"><CheckCircle2 size={18} className="text-primary-600 flex-shrink-0" /> Unlimited Scans</li>
                                <li className="flex items-center gap-3 text-gray-600 text-sm"><CheckCircle2 size={18} className="text-primary-600 flex-shrink-0" /> 1 Location</li>
                                <li className="flex items-center gap-3 text-gray-600 text-sm"><CheckCircle2 size={18} className="text-primary-600 flex-shrink-0" /> Basic Analytics</li>
                            </ul>
                        </div>
                        <button className="w-full py-3 border-2 border-gray-900 rounded-xl font-bold text-gray-900 hover:bg-gray-900 hover:text-white transition-colors">Start Free Trial</button>
=======
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Simple, Transparent Pricing — Powered by AI</h2>
                    <p className="text-xl text-gray-600">Start with a ₹499 trial. Continue at ₹899/month. Cancel anytime.</p>
                </div>

                <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-20 items-start">

                    {/* Enterprise / Multi-Outlet (Left) */}
                    <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-200 mt-4 md:mt-8">
                        <h3 className="text-xl font-bold text-gray-900 mb-4">Enterprise</h3>
                        <p className="text-gray-500 mb-6">For chains & franchises managing multiple locations.</p>
                        <ul className="space-y-4 mb-8">
                            <li className="flex gap-3 text-gray-700"><Check className="text-green-500 flex-shrink-0" /> Multi-location Support</li>
                            <li className="flex gap-3 text-gray-700"><Check className="text-green-500 flex-shrink-0" /> Custom Integrations</li>
                            <li className="flex gap-3 text-gray-700"><Check className="text-green-500 flex-shrink-0" /> Dedicated Account Manager</li>
                            <li className="flex gap-3 text-gray-700"><Check className="text-green-500 flex-shrink-0" /> SLAs & Priority Support</li>
                        </ul>
                        <button className="w-full py-3 border-2 border-gray-200 text-gray-700 font-bold rounded-xl hover:border-gray-900 hover:text-gray-900 transition-colors">Contact Sales</button>
>>>>>>> f2b5a940d7b879b292a6bc7f59dee627c17017f8
                    </div>

                    {/* Professional Plan (Center - Highlighted) */}
                    <div className="bg-gray-900 rounded-3xl p-8 shadow-2xl transform scale-100 md:scale-105 border border-gray-800 relative z-10">
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-primary-600 to-purple-600 text-white px-6 py-1.5 rounded-full text-sm font-bold uppercase tracking-wide shadow-lg whitespace-nowrap">
                            Most Popular Choice
                        </div>
<<<<<<< HEAD
                        <div className="flex items-baseline gap-1 mb-6">
                            <span className="text-5xl font-bold text-white">₹{prices.pro[billingCycle]}</span>
                            <span className="text-gray-400">/mo</span>
=======

                        <div className="text-center mb-8">
                            <h3 className="text-2xl font-bold text-white mb-2">Professional Plan</h3>
                            <div className="inline-block bg-primary-900/50 text-primary-300 px-4 py-1 rounded-full text-sm font-bold mb-4 border border-primary-500/30">
                                ₹499 Trial Month
                            </div>
                            <div className="text-5xl font-bold text-white mb-2">₹499<span className="text-lg text-gray-400 font-normal"> / 1st mo</span></div>
                            <p className="text-gray-400 text-sm">Then ₹899 per month • Cancel anytime</p>
>>>>>>> f2b5a940d7b879b292a6bc7f59dee627c17017f8
                        </div>

                        {/* AI Features Highlight */}
                        <div className="bg-gradient-to-br from-purple-900/50 to-primary-900/50 rounded-2xl p-6 mb-6 border border-primary-500/20">
                            <div className="flex items-center gap-2 mb-4">
                                <Sparkles className="text-purple-400" size={20} />
                                <span className="text-purple-100 font-bold">Included AI Power-Ups</span>
                            </div>
                            <ul className="space-y-3">
                                <li className="flex gap-3 text-gray-200 text-sm"><Check className="text-purple-400 flex-shrink-0" size={18} /> AI-Generated Dish Images</li>
                                <li className="flex gap-3 text-gray-200 text-sm"><Check className="text-purple-400 flex-shrink-0" size={18} /> Smart Menu Optimization</li>
                                <li className="flex gap-3 text-gray-200 text-sm"><Check className="text-purple-400 flex-shrink-0" size={18} /> Auto-Highlight Best Sellers</li>
                                <li className="flex gap-3 text-gray-200 text-sm"><Check className="text-purple-400 flex-shrink-0" size={18} /> Intelligent Upselling</li>
                            </ul>
                        </div>

                        <div className="space-y-6 mb-8">
                            <div>
                                <h4 className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-3">Core Features</h4>
                                <ul className="space-y-3">
                                    <li className="flex gap-3 text-gray-300"><Check className="text-primary-500 flex-shrink-0" /> Unlimited Digital Menu</li>
                                    <li className="flex gap-3 text-gray-300"><Check className="text-primary-500 flex-shrink-0" /> QR Code (Unlimited Scans)</li>
                                    <li className="flex gap-3 text-gray-300"><Check className="text-primary-500 flex-shrink-0" /> Order Management (KOT)</li>
                                    <li className="flex gap-3 text-gray-300"><Check className="text-primary-500 flex-shrink-0" /> Analytics & Reports</li>
                                </ul>
                            </div>
                        </div>

                        <button className="w-full py-4 bg-primary-600 text-white font-bold rounded-xl hover:bg-primary-700 transition-colors shadow-lg shadow-primary-900/50 text-lg">
                            Start ₹499 Trial
                        </button>
                        <p className="text-center text-gray-500 text-xs mt-4">Full access. No contract. Cancel anytime.</p>
                    </div>

<<<<<<< HEAD
                    {/* Premium Plan */}
                    <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-200 hover:shadow-md transition-all flex flex-col">
                        <div className="mb-4">
                            <h3 className="text-lg font-bold text-gray-900">Business</h3>
                            <p className="text-gray-500 text-sm mt-1">For chains & franchises</p>
                        </div>
                        <div className="flex items-baseline gap-1 mb-6">
                            <span className="text-4xl font-bold text-gray-900">₹{prices.business[billingCycle]}</span>
                            <span className="text-gray-500">/mo</span>
                        </div>
                        <div className="flex-1">
                            <ul className="space-y-4 mb-8">
                                <li className="flex items-center gap-3 text-gray-600 text-sm"><CheckCircle2 size={18} className="text-primary-600 flex-shrink-0" /> Everything in Pro</li>
                                <li className="flex items-center gap-3 text-gray-600 text-sm"><CheckCircle2 size={18} className="text-primary-600 flex-shrink-0" /> Multi-outlet Management</li>
                                <li className="flex items-center gap-3 text-gray-600 text-sm"><CheckCircle2 size={18} className="text-primary-600 flex-shrink-0" /> Staff Permissions</li>
                                <li className="flex items-center gap-3 text-gray-600 text-sm"><CheckCircle2 size={18} className="text-primary-600 flex-shrink-0" /> Advanced Analytics Export</li>
                            </ul>
                        </div>
                        <button className="w-full py-3 border-2 border-gray-200 rounded-xl font-bold text-gray-700 hover:border-gray-900 hover:text-gray-900 transition-colors">Contact Sales</button>
=======
                    {/* Why Choose Us (Right) */}
                    <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-200 mt-4 md:mt-8">
                        <h3 className="text-xl font-bold text-gray-900 mb-6">Why Apna Menu?</h3>
                        <ul className="space-y-6">
                            <li>
                                <div className="font-bold text-gray-900 mb-1 flex items-center gap-2">
                                    <Zap className="text-yellow-500" size={18} /> Setup in 10 Mins
                                </div>
                                <p className="text-sm text-gray-600">No technical skills needed. Just upload menu and go live.</p>
                            </li>
                            <li>
                                <div className="font-bold text-gray-900 mb-1 flex items-center gap-2">
                                    <TrendingUp className="text-green-500" size={18} /> Increase Orders
                                </div>
                                <p className="text-sm text-gray-600">Visual menus with AI imagery boost appetite and order value.</p>
                            </li>
                            <li>
                                <div className="font-bold text-gray-900 mb-1 flex items-center gap-2">
                                    <Shield className="text-blue-500" size={18} /> Reliable & Secure
                                </div>
                                <p className="text-sm text-gray-600">99.9% uptime. Your data is safe and always accessible.</p>
                            </li>
                        </ul>
>>>>>>> f2b5a940d7b879b292a6bc7f59dee627c17017f8
                    </div>
                </div>
            </div>
        </section>
    );
};
