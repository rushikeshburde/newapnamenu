import React from 'react';
import { QrCode, Smartphone, BarChart2, Globe, Clock, Shield, Star, Menu } from 'lucide-react';

const FeaturesPage: React.FC = () => {
    return (
        <div className="pt-24 pb-16 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h1 className="text-4xl font-bold text-gray-900 mb-6">Features content built for growth</h1>
                    <p className="text-xl text-gray-600">Everything you need to modernize your restaurant and delight your customers.</p>
                </div>

                <div className="space-y-24">
                    {/* Feature 1: Digital Menu */}
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div className="order-2 md:order-1">
                            <div className="bg-primary-50 p-3 rounded-2xl w-fit mb-6">
                                <QrCode className="text-primary-600" size={32} />
                            </div>
                            <h2 className="text-3xl font-bold text-gray-900 mb-4">Contactless Digital Menu</h2>
                            <p className="text-lg text-gray-600 mb-6">
                                Replace dirty paper menus with a hygienic, interactive digital experience. Customers scan a QR code to view your menu instantly on their phone.
                            </p>
                            <ul className="space-y-3">
                                <li className="flex items-center gap-3 text-gray-700"><Star size={20} className="text-yellow-500" /> No app download required</li>
                                <li className="flex items-center gap-3 text-gray-700"><Star size={20} className="text-yellow-500" /> Beautiful photos for every dish</li>
                                <li className="flex items-center gap-3 text-gray-700"><Star size={20} className="text-yellow-500" /> Filter by veg/non-veg or allergens</li>
                            </ul>
                        </div>
                        <div className="order-1 md:order-2 bg-gray-100 rounded-3xl p-8 aspect-square flex items-center justify-center">
                            {/* Placeholder for feature image */}
                            <img src="https://images.unsplash.com/photo-1596524430615-b46475ddff6e?q=80&w=2070&auto=format&fit=crop" alt="QR Menu" className="rounded-xl shadow-2xl skew-y-3 hover:skew-y-0 transition-all duration-500 max-w-[80%]" />
                        </div>
                    </div>

                    {/* Feature 2: Real-time Updates */}
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div className="bg-gray-100 rounded-3xl p-8 aspect-square flex items-center justify-center">
                            <img src="https://images.unsplash.com/photo-1556742049-09329e2666ba?q=80&w=2070&auto=format&fit=crop" alt="Real time updates" className="rounded-xl shadow-2xl -skew-y-3 hover:skew-y-0 transition-all duration-500 max-w-[80%]" />
                        </div>
                        <div>
                            <div className="bg-rose-50 p-3 rounded-2xl w-fit mb-6">
                                <Clock className="text-rose-600" size={32} />
                            </div>
                            <h2 className="text-3xl font-bold text-gray-900 mb-4">Instant Menu Updates</h2>
                            <p className="text-lg text-gray-600 mb-6">
                                86ing an item? Changing prices for happy hour? Update your menu instantly from your dashboard. No more reprinting costs or crossing out items with a pen.
                            </p>
                            <ul className="space-y-3">
                                <li className="flex items-center gap-3 text-gray-700"><Menu size={20} className="text-rose-500" /> Change prices in seconds</li>
                                <li className="flex items-center gap-3 text-gray-700"><Menu size={20} className="text-rose-500" /> Hide out-of-stock items instantly</li>
                                <li className="flex items-center gap-3 text-gray-700"><Menu size={20} className="text-rose-500" /> Schedule menus for breakfast/lunch/dinner</li>
                            </ul>
                        </div>
                    </div>

                    {/* Feature 3: Analytics */}
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div className="order-2 md:order-1">
                            <div className="bg-blue-50 p-3 rounded-2xl w-fit mb-6">
                                <BarChart2 className="text-blue-600" size={32} />
                            </div>
                            <h2 className="text-3xl font-bold text-gray-900 mb-4">Data-Driven Insights</h2>
                            <p className="text-lg text-gray-600 mb-6">
                                Understand what's selling and what's not. Make informed decisions to optimize your menu profitability.
                            </p>
                            <ul className="space-y-3">
                                <li className="flex items-center gap-3 text-gray-700"><Shield size={20} className="text-blue-500" /> Track most popular items</li>
                                <li className="flex items-center gap-3 text-gray-700"><Shield size={20} className="text-blue-500" /> Identify peak ordering times</li>
                                <li className="flex items-center gap-3 text-gray-700"><Shield size={20} className="text-blue-500" /> Export sales reports</li>
                            </ul>
                        </div>
                        <div className="order-1 md:order-2 bg-gray-100 rounded-3xl p-8 aspect-square flex items-center justify-center">
                            <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop" alt="Analytics Dashboard" className="rounded-xl shadow-2xl skew-y-3 hover:skew-y-0 transition-all duration-500 max-w-[80%]" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FeaturesPage;
