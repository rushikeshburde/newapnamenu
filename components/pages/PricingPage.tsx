import React from 'react';
import { Check, HelpCircle, Sparkles, Zap, TrendingUp, Shield } from 'lucide-react';

const PricingPage: React.FC = () => {
    return (
        <div className="pt-24 pb-16 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-12">
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Simple, Transparent Pricing — Powered by AI</h1>
                    <p className="text-xl text-gray-600">Start with a ₹499 trial. Continue at ₹899/month. Cancel anytime.</p>
                </div>

                {/* Main Pricing Section */}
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
                    </div>

                    {/* Professional Plan (Center - Highlighted) */}
                    <div className="bg-gray-900 rounded-3xl p-8 shadow-2xl transform scale-100 md:scale-105 border border-gray-800 relative z-10">
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-primary-600 to-purple-600 text-white px-6 py-1.5 rounded-full text-sm font-bold uppercase tracking-wide shadow-lg whitespace-nowrap">
                            Most Popular Choice
                        </div>

                        <div className="text-center mb-8">
                            <h3 className="text-2xl font-bold text-white mb-2">Professional Plan</h3>
                            <div className="inline-block bg-primary-900/50 text-primary-300 px-4 py-1 rounded-full text-sm font-bold mb-4 border border-primary-500/30">
                                ₹499 Trial Month
                            </div>
                            <div className="text-5xl font-bold text-white mb-2">₹499<span className="text-lg text-gray-400 font-normal"> / 1st mo</span></div>
                            <p className="text-gray-400 text-sm">Then ₹899 per month • Cancel anytime</p>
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
                    </div>
                </div>

                {/* FAQ Section */}
                <div className="max-w-3xl mx-auto">
                    <h2 className="text-2xl font-bold text-center mb-8">Frequently Asked Questions</h2>
                    <div className="space-y-4">
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                            <h3 className="font-bold text-lg mb-2 flex items-center gap-2"><HelpCircle size={20} className="text-primary-600" /> What happens after the trial?</h3>
                            <p className="text-gray-600">After your first month at ₹499, your subscription renews at the standard rate of ₹899/month. You continue to get full access to all AI features and updates.</p>
                        </div>
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                            <h3 className="font-bold text-lg mb-2 flex items-center gap-2"><HelpCircle size={20} className="text-primary-600" /> Can I cancel anytime?</h3>
                            <p className="text-gray-600">Yes, absolutely. There are no lock-in contracts. You can cancel your subscription instantly from your dashboard.</p>
                        </div>
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                            <h3 className="font-bold text-lg mb-2 flex items-center gap-2"><HelpCircle size={20} className="text-primary-600" /> Do I need to buy hardware?</h3>
                            <p className="text-gray-600">No! Apna Menu works on any smartphone, tablet, or computer. You don't need expensive POS machines.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PricingPage;
