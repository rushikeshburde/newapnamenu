import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Loader2, ArrowRight, MessageSquare } from 'lucide-react';
import LightRays from '../LightRays';

const ContactUsPage: React.FC = () => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        // Simulate API call
        setTimeout(() => {
            setIsSubmitting(false);
            setSubmitted(true);
        }, 1500);
    };

    return (
        <div className="pt-24 pb-24 bg-gray-50 min-h-screen relative overflow-hidden">
            {/* Background Effects */}
            <div className="absolute top-0 left-0 w-full h-full z-0 font-sans pointer-events-none">
                <LightRays
                    raysOrigin="top-center"
                    raysColor="#4f46e5"
                    raysSpeed={1.5}
                    lightSpread={0.8}
                    rayLength={1.2}
                    followMouse={true}
                    mouseInfluence={0.1}
                    noiseAmount={0.05}
                    distortion={0.1}
                    className="opacity-30"
                />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 tracking-tight">
                        Get in Touch
                    </h1>
                    <p className="text-xl text-gray-600 leading-relaxed">
                        Have questions about ApnaMenu? We're here to help you digitize your restaurant and grow your business.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 items-start">
                    {/* Contact Info Sidebar */}
                    <div className="lg:col-span-1 space-y-6">
                        <div className="bg-white/80 backdrop-blur-md p-6 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                            <div className="flex items-start gap-5">
                                <div className="p-3 bg-gradient-to-br from-primary-100 to-primary-50 rounded-2xl text-primary-600 shadow-sm">
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 text-lg mb-1">Email Us</h3>
                                    <p className="text-gray-500 text-sm mb-2">For support and queries</p>
                                    <a href="mailto:support@apnamenu.in" className="text-primary-600 font-bold hover:text-primary-700 transition-colors">support@apnamenu.in</a>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white/80 backdrop-blur-md p-6 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                            <div className="flex items-start gap-5">
                                <div className="p-3 bg-gradient-to-br from-primary-100 to-primary-50 rounded-2xl text-primary-600 shadow-sm">
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 text-lg mb-1">Call Us</h3>
                                    <p className="text-gray-500 text-sm mb-2">Mon-Fri from 9am to 6pm</p>
                                    <a href="tel:+917588824229" className="text-primary-600 font-bold hover:text-primary-700 transition-colors">+91 75888 24229</a>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white/80 backdrop-blur-md p-6 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                            <div className="flex items-start gap-5">
                                <div className="p-3 bg-gradient-to-br from-primary-100 to-primary-50 rounded-2xl text-primary-600 shadow-sm">
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 text-lg mb-1">Visit Us</h3>
                                    <p className="text-gray-500 text-sm leading-relaxed">
                                        Plot No. 34, 1st Floor,<br />
                                        Prakash Bhawan, Clark Town,<br />
                                        Nagpur, Maharashtra 440004
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="lg:col-span-2">
                        <div className="bg-white rounded-[2rem] shadow-xl shadow-gray-200/50 p-8 md:p-12 border border-gray-100 relative overflow-hidden">
                            {/* Decorative gradient blob */}
                            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-primary-50 to-purple-50 rounded-full blur-3xl opacity-60 -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

                            {submitted ? (
                                <div className="text-center py-16 relative z-10">
                                    <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8 animate-bounce-slow">
                                        <Send size={36} />
                                    </div>
                                    <h3 className="text-3xl font-bold text-gray-900 mb-4">Message Sent!</h3>
                                    <p className="text-xl text-gray-600 mb-8 max-w-md mx-auto">Thank you for reaching out. Our team will get back to you within 24 hours.</p>
                                    <button
                                        onClick={() => setSubmitted(false)}
                                        className="inline-flex items-center gap-2 text-primary-600 font-bold hover:text-primary-800 transition-colors"
                                    >
                                        Send another message <ArrowRight size={18} />
                                    </button>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                                    <div className="flex items-center gap-3 mb-2">
                                        <div className="p-2 bg-primary-50 rounded-lg text-primary-600">
                                            <MessageSquare size={20} />
                                        </div>
                                        <h2 className="text-2xl font-bold text-gray-900">Send us a message</h2>
                                    </div>

                                    <div className="grid md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">First Name</label>
                                            <input type="text" className="w-full px-5 py-3.5 rounded-xl border border-gray-200 bg-gray-50/50 focus:bg-white focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all" placeholder="John" required />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">Last Name</label>
                                            <input type="text" className="w-full px-5 py-3.5 rounded-xl border border-gray-200 bg-gray-50/50 focus:bg-white focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all" placeholder="Doe" required />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                                        <input type="email" className="w-full px-5 py-3.5 rounded-xl border border-gray-200 bg-gray-50/50 focus:bg-white focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all" placeholder="john@example.com" required />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">Subject</label>
                                        <div className="relative">
                                            <select className="appearance-none w-full px-5 py-3.5 rounded-xl border border-gray-200 bg-gray-50/50 focus:bg-white focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all text-gray-600">
                                                <option>General Inquiry</option>
                                                <option>Sales & Pricing</option>
                                                <option>Technical Support</option>
                                                <option>Partnership</option>
                                            </select>
                                            <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                                                <ArrowRight size={16} className="rotate-90" />
                                            </div>
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">Message</label>
                                        <textarea rows={5} className="w-full px-5 py-3.5 rounded-xl border border-gray-200 bg-gray-50/50 focus:bg-white focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all resize-none" placeholder="Tell us about your restaurant..." required></textarea>
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="w-full py-4 bg-primary-600 hover:bg-primary-700 text-white font-bold text-lg rounded-xl transition-all shadow-lg shadow-primary-500/30 hover:shadow-primary-500/50 flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed transform hover:-translate-y-0.5 active:translate-y-0"
                                    >
                                        {isSubmitting ? (
                                            <>
                                                <Loader2 className="animate-spin" size={22} /> Starting...
                                            </>
                                        ) : (
                                            <>
                                                Get Started Free <ArrowRight size={22} />
                                            </>
                                        )}
                                    </button>
                                    <p className="text-center text-xs text-gray-400 mt-4">
                                        By submitting this form, you agree to our Terms of Service and Privacy Policy.
                                    </p>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactUsPage;
