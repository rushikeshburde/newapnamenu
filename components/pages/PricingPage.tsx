import React from 'react';
import { Check, HelpCircle } from 'lucide-react';

const PricingPage: React.FC = () => {
    return (
        <div className="pt-24 pb-16 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h1 className="text-4xl font-bold text-gray-900 mb-6">Simple, Transparent Pricing</h1>
                    <p className="text-xl text-gray-600">No setup fees. No hidden charges. Choose the plan that fits your restaurant.</p>
                </div>

                {/* Pricing Cards */}
                <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-20">
                    {/* Basic */}
                    <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-200">
                        <h3 className="text-xl font-bold text-gray-900 mb-2">Basic</h3>
                        <div className="text-4xl font-bold mb-6">₹499<span className="text-lg text-gray-500 font-normal">/mo</span></div>
                        <p className="text-gray-500 mb-8">Perfect for small cafes and food trucks starting out.</p>
                        <ul className="space-y-4 mb-8">
                            <li className="flex gap-3 text-gray-700"><Check className="text-green-500 flex-shrink-0" /> Digital Menu</li>
                            <li className="flex gap-3 text-gray-700"><Check className="text-green-500 flex-shrink-0" /> Unlimited QR Scans</li>
                            <li className="flex gap-3 text-gray-700"><Check className="text-green-500 flex-shrink-0" /> 1 User Account</li>
                            <li className="flex gap-3 text-gray-400"><Check className="text-gray-300 flex-shrink-0" /> Order Management</li>
                        </ul>
                        <button className="w-full py-3 border-2 border-primary-600 text-primary-600 font-bold rounded-xl hover:bg-primary-50 transition-colors">Start Free Trial</button>
                    </div>

                    {/* Pro */}
                    <div className="bg-gray-900 rounded-3xl p-8 shadow-2xl transform scale-100 md:scale-105 border border-gray-800 relative my-4 md:my-0">
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary-600 text-white px-4 py-1 rounded-full text-xs font-bold uppercase">Popular</div>
                        <h3 className="text-xl font-bold text-white mb-2">Pro</h3>
                        <div className="text-4xl font-bold text-white mb-6">₹899<span className="text-lg text-gray-400 font-normal">/mo</span></div>
                        <p className="text-gray-400 mb-8">For growing restaurants that need order management.</p>
                        <ul className="space-y-4 mb-8">
                            <li className="flex gap-3 text-gray-300"><Check className="text-primary-400 flex-shrink-0" /> Everything in Basic</li>
                            <li className="flex gap-3 text-gray-300"><Check className="text-primary-400 flex-shrink-0" /> Order Management System</li>
                            <li className="flex gap-3 text-gray-300"><Check className="text-primary-400 flex-shrink-0" /> Kitchen Display System</li>
                            <li className="flex gap-3 text-gray-300"><Check className="text-primary-400 flex-shrink-0" /> 5 User Accounts</li>
                        </ul>
                        <button className="w-full py-3 bg-primary-600 text-white font-bold rounded-xl hover:bg-primary-700 transition-colors shadow-lg shadow-primary-900/50">Get Started</button>
                    </div>

                    {/* Enterprise */}
                    <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-200">
                        <h3 className="text-xl font-bold text-gray-900 mb-2">Enterprise</h3>
                        <div className="text-4xl font-bold mb-6">₹1499<span className="text-lg text-gray-500 font-normal">/mo</span></div>
                        <p className="text-gray-500 mb-8">Advanced features for chains and large restaurants.</p>
                        <ul className="space-y-4 mb-8">
                            <li className="flex gap-3 text-gray-700"><Check className="text-green-500 flex-shrink-0" /> Everything in Pro</li>
                            <li className="flex gap-3 text-gray-700"><Check className="text-green-500 flex-shrink-0" /> Inventory Management</li>
                            <li className="flex gap-3 text-gray-700"><Check className="text-green-500 flex-shrink-0" /> Multi-location Support</li>
                            <li className="flex gap-3 text-gray-700"><Check className="text-green-500 flex-shrink-0" /> Dedicated Account Manager</li>
                        </ul>
                        <button className="w-full py-3 border-2 border-gray-200 text-gray-700 font-bold rounded-xl hover:border-gray-900 hover:text-gray-900 transition-colors">Contact Sales</button>
                    </div>
                </div>

                {/* FAQ Section */}
                <div className="max-w-3xl mx-auto">
                    <h2 className="text-2xl font-bold text-center mb-8">Frequently Asked Questions</h2>
                    <div className="space-y-4">
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                            <h3 className="font-bold text-lg mb-2 flex items-center gap-2"><HelpCircle size={20} className="text-primary-600" /> Can I cancel anytime?</h3>
                            <p className="text-gray-600">Yes, there are no long-term contracts. You can cancel your subscription at any time instantly from your dashboard.</p>
                        </div>
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                            <h3 className="font-bold text-lg mb-2 flex items-center gap-2"><HelpCircle size={20} className="text-primary-600" /> Do I need special hardware?</h3>
                            <p className="text-gray-600">No! ApnaMenu works on any smartphone, tablet, or computer. You don't need to buy expensive POS hardware.</p>
                        </div>
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                            <h3 className="font-bold text-lg mb-2 flex items-center gap-2"><HelpCircle size={20} className="text-primary-600" /> Is there a limit on menu items?</h3>
                            <p className="text-gray-600">No, all plans come with unlimited menu items and categories. Upload as many dishes as you like.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PricingPage;
