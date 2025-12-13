import React from 'react';
import { QrCode, Globe } from 'lucide-react';
import { ContainerScroll } from '../ui/ContainerScroll';

interface CTAProps {
    scrollToSection: (id: string) => void;
    setView: (view: any) => void;
}

export const CTA: React.FC<CTAProps> = ({ scrollToSection, setView }) => {
    return (
        <section className="bg-gray-50 overflow-hidden">
            <ContainerScroll
                titleComponent={
                    <div className="flex flex-col items-center justify-center">
                        <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6 tracking-tight">
                            Ready to modernize <br />
                            <span className="text-primary-600">your restaurant?</span>
                        </h2>
                        <p className="text-gray-600 text-lg mb-10 max-w-2xl mx-auto">
                            Join 5,000+ restaurants using Apna Menu to streamline operations and delight customers today.
                        </p>
                        <div className="flex flex-col sm:flex-row justify-center gap-4">
                            <button onClick={() => scrollToSection('pricing')} className="bg-primary-600 text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg hover:bg-primary-700 hover:scale-105 transition-all">
                                Start Your 14-Day Free Trial
                            </button>
                            <button onClick={() => setView('dashboard')} className="bg-white border border-gray-200 text-gray-900 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-50 transition-all">
                                Schedule a Demo
                            </button>
                        </div>
                        <p className="mt-6 text-gray-500 text-sm">No credit card required. Cancel anytime.</p>
                    </div>
                }
            >
                <img
                    src="/images/smart_qr_code_menu.png"
                    alt="Apna Menu Dashboard"
                    height={720}
                    width={1400}
                    className="mx-auto rounded-2xl object-cover h-full object-left-top draggable-false"
                />
            </ContainerScroll>
        </section>
    );
};

export const Footer: React.FC = () => {
    return (
        <footer className="bg-white pt-16 pb-8 border-t border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid md:grid-cols-4 gap-12 mb-12">
                    <div className="col-span-1 md:col-span-1">
                        <div className="flex items-center gap-2 mb-6 text-gray-900">
                            <div className="bg-primary-600 text-white p-1.5 rounded-lg">
                                <QrCode size={20} />
                            </div>
                            <span className="font-bold text-xl tracking-tight">Apna Menu</span>
                        </div>
                        <p className="text-sm text-gray-500 leading-relaxed mb-6">
                            Helping restaurants go contactless with beautiful digital menus. Simple, fast, and affordable.
                        </p>
                        <div className="flex gap-4">
                            {[1, 2, 3].map(i => (
                                <div key={i} className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center hover:bg-primary-100 hover:text-primary-600 transition-colors cursor-pointer">
                                    <div className="w-4 h-4 bg-current rounded-sm"></div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 className="text-gray-900 font-bold mb-6">Product</h4>
                        <ul className="space-y-4 text-sm text-gray-600">
                            <li><a href="#" className="hover:text-primary-600 transition-colors">Features</a></li>
                            <li><a href="#" className="hover:text-primary-600 transition-colors">Pricing</a></li>
                            <li><a href="#" className="hover:text-primary-600 transition-colors">Showcase</a></li>
                            <li><a href="#" className="hover:text-primary-600 transition-colors">Integration</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-gray-900 font-bold mb-6">Resources</h4>
                        <ul className="space-y-4 text-sm text-gray-600">
                            <li><a href="#" className="hover:text-primary-600 transition-colors">Blog</a></li>
                            <li><a href="#" className="hover:text-primary-600 transition-colors">Help Center</a></li>
                            <li><a href="#" className="hover:text-primary-600 transition-colors">QR Code Generator</a></li>
                            <li><a href="#" className="hover:text-primary-600 transition-colors">Restaurant Tips</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-gray-900 font-bold mb-6">Contact</h4>
                        <ul className="space-y-4 text-sm text-gray-600">
                            <li className="flex items-center gap-2"><Globe size={16} className="text-primary-500" /> Mumbai, India</li>
                            <li className="flex items-center gap-2">support@apnamenu.com</li>
                            <li className="flex items-center gap-2">+91 98765 43210</li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-gray-400">
                        © 2025 Apna Menu. All rights reserved.
                    </p>
                    <div className="flex gap-6 text-sm text-gray-500">
                        <a href="#" className="hover:text-gray-900">Privacy Policy</a>
                        <a href="#" className="hover:text-gray-900">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};
