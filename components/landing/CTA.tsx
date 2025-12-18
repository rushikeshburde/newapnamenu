import React from 'react';
import { QrCode, Globe, Mail, Phone, MapPin, Instagram, Facebook, Linkedin, Twitter } from 'lucide-react';
import { ContainerScroll } from '../ui/ContainerScroll';
import { Link } from 'react-router-dom';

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
                            Apna Menu helps restaurants run smarter with AI-powered digital menus, QR-based ordering, and modern dining tools. Simple to use, affordable, and built for Indian restaurants.
                        </p>
                        <div className="flex gap-4">
                            <a
                                href="https://www.instagram.com/apna_menu_official/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center hover:bg-pink-100 hover:text-pink-600 transition-colors cursor-pointer"
                            >
                                <Instagram size={18} />
                            </a>
                            <a
                                href="#"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center hover:bg-blue-100 hover:text-blue-600 transition-colors cursor-pointer"
                            >
                                <Facebook size={18} />
                            </a>
                            <a
                                href="#"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center hover:bg-blue-100 hover:text-blue-700 transition-colors cursor-pointer"
                            >
                                <Linkedin size={18} />
                            </a>
                            <a
                                href="#"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 hover:text-gray-900 transition-colors cursor-pointer"
                            >
                                <Twitter size={18} />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h4 className="text-gray-900 font-bold mb-6">Product</h4>
                        <ul className="space-y-4 text-sm text-gray-600">
                            <li><Link to="/about" className="hover:text-primary-600 transition-colors">About</Link></li>
                            <li><Link to="/features" className="hover:text-primary-600 transition-colors">Features</Link></li>
                            <li><Link to="/how-it-works" className="hover:text-primary-600 transition-colors">How It Works</Link></li>
                            <li><Link to="/pricing" className="hover:text-primary-600 transition-colors">Pricing</Link></li>
                            <li><Link to="/menu/demo" className="hover:text-primary-600 transition-colors">Demo Menu</Link></li>
                            <li><Link to="/features" className="hover:text-primary-600 transition-colors">AI Features</Link></li>
                            <li><Link to="/pricing" className="hover:text-primary-600 transition-colors">FAQs</Link></li>
                            <li><Link to="/contact" className="hover:text-primary-600 transition-colors">Contact</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-gray-900 font-bold mb-6">Resources</h4>
                        <ul className="space-y-4 text-sm text-gray-600">
                            <li><Link to="/blogs" className="hover:text-primary-600 transition-colors">Blog</Link></li>
                            <li><a href="#" className="hover:text-primary-600 transition-colors">Help Center</a></li>
                            <li><a href="#" className="hover:text-primary-600 transition-colors">QR Code Generator</a></li>
                            <li><a href="#" className="hover:text-primary-600 transition-colors">Restaurant Growth Tips</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-gray-900 font-bold mb-6">Contact</h4>
                        <ul className="space-y-4 text-sm text-gray-600">
                            <li className="flex items-start gap-3">
                                <MapPin size={18} className="text-primary-500 flex-shrink-0 mt-0.5" />
                                <a
                                    href="https://maps.google.com/?q=Plot No. 34, 1st Floor, Prakash Bhawan, Clark Town, near Kadbi Square, Sadar, Nagpur, Maharashtra 440004"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hover:text-primary-600 transition-colors"
                                >
                                    Plot No. 34, 1st Floor, Prakash Bhawan, Clark Town, near Kadbi Square, Sadar, Nagpur, Maharashtra 440004
                                </a>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail size={18} className="text-primary-500 flex-shrink-0" />
                                <a href="mailto:support@apnamenu.in" className="hover:text-primary-600 transition-colors">support@apnamenu.in</a>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone size={18} className="text-primary-500 flex-shrink-0" />
                                <a href="tel:+917588824229" className="hover:text-primary-600 transition-colors">+91 75888 24229</a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-gray-400">
                        © 2025 Apna Menu. All rights reserved.
                    </p>
                    <div className="flex gap-6 text-sm text-gray-500">
                        <Link to="/privacy-policy" className="hover:text-gray-900">Privacy Policy</Link>
                        <Link to="/terms-and-conditions" className="hover:text-gray-900">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};
