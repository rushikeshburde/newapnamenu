import React from 'react';
import { CheckCircle2 } from 'lucide-react';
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
        <section className="py-24 bg-gray-50 relative overflow-hidden" id="pricing">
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
                    </div>

                    {/* Pro Plan (Best Value) */}
                    <div className="bg-gray-900 rounded-3xl p-8 shadow-2xl border border-gray-800 relative transform md:-translate-y-4 flex flex-col">
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-primary-600 to-secondary-600 text-white px-4 py-1 rounded-full text-xs font-bold tracking-wide uppercase shadow-lg">Most Popular</div>
                        <div className="mb-4">
                            <h3 className="text-lg font-bold text-white">Professional</h3>
                            <p className="text-gray-400 text-sm mt-1">For busy restaurants</p>
                        </div>
                        <div className="flex items-baseline gap-1 mb-6">
                            <span className="text-5xl font-bold text-white">₹{prices.pro[billingCycle]}</span>
                            <span className="text-gray-400">/mo</span>
                        </div>
                        <div className="flex-1">
                            <ul className="space-y-4 mb-8">
                                <li className="flex items-center gap-3 text-gray-300 text-sm"><CheckCircle2 size={18} className="text-primary-400 flex-shrink-0" /> Everything in Starter</li>
                                <li className="flex items-center gap-3 text-gray-300 text-sm"><CheckCircle2 size={18} className="text-primary-400 flex-shrink-0" /> Order Management (KOT)</li>
                                <li className="flex items-center gap-3 text-gray-300 text-sm"><CheckCircle2 size={18} className="text-primary-400 flex-shrink-0" /> Payment Integration</li>
                                <li className="flex items-center gap-3 text-gray-300 text-sm"><CheckCircle2 size={18} className="text-primary-400 flex-shrink-0" /> Inventory Management</li>
                                <li className="flex items-center gap-3 text-gray-300 text-sm"><CheckCircle2 size={18} className="text-primary-400 flex-shrink-0" /> Priority Support</li>
                            </ul>
                        </div>
                        <button className="w-full py-3 bg-primary-600 rounded-xl font-bold text-white hover:bg-primary-700 transition-colors shadow-lg shadow-primary-900/50">Get Started Now</button>
                    </div>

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
                    </div>
                </div>
            </div>
        </section>
    );
};
