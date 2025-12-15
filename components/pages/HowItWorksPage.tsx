import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    CheckCircle2, Upload, QrCode, Smartphone, BarChart3, Sparkles,
    ArrowRight, Play, ChevronRight, Zap, Shield, TrendingUp, Clock,
    Users, Star, Phone, Bell, X
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import TransformationSection from '../how-it-works/TransformationSection';

const HowItWorksPage: React.FC = () => {
    const [activeStep, setActiveStep] = useState(1);
    const [toast, setToast] = useState<string | null>(null);
    const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

    const steps = [
        {
            id: 1,
            title: "Sign Up & Add Restaurant Details",
            subtitle: "Takes just 30 seconds",
            icon: <Upload size={24} />,
            color: "primary",
            points: [
                "Enter restaurant name, city & category",
                "No credit card required",
                "Dashboard ready instantly"
            ],
            mockup: "signup-restaurant-form",
            socialProof: "5,000+ restaurants started this way"
        },
        {
            id: 2,
            title: "Add Your Dishes with Photos",
            subtitle: "AI helps you create beautiful menus",
            icon: <Sparkles size={24} />,
            color: "purple",
            points: [
                "Add Paneer, Dal, Biryani - any dish",
                "AI generates professional photos",
                "Set prices in rupees, organize categories"
            ],
            mockup: "menu-builder-real",
            socialProof: "Most restaurants complete this in 10 minutes"
        },
        {
            id: 3,
            title: "Place QR on Tables & Relax",
            subtitle: "Print and display your custom QR",
            icon: <QrCode size={24} />,
            color: "pink",
            points: [
                "Customize with your logo & colors",
                "Download QR for each table",
                "Place on table stands or stickers"
            ],
            mockup: "qr-table-stand",
            socialProof: "Works with any smartphone camera"
        },
        {
            id: 4,
            title: "Customers Scan & Order Instantly",
            subtitle: "No app download needed",
            icon: <Smartphone size={24} />,
            color: "blue",
            points: [
                "Customer scans QR with phone camera",
                "Beautiful menu opens instantly",
                "One-tap waiter call button"
            ],
            mockup: "customer-scan-phone",
            socialProof: "40% faster than traditional ordering"
        },
        {
            id: 5,
            title: "Track Orders & Grow Revenue",
            subtitle: "See what's working in real-time",
            icon: <BarChart3 size={24} />,
            color: "green",
            points: [
                "See which dishes sell most",
                "Track orders and revenue live",
                "Update menu prices anytime"
            ],
            mockup: "analytics-orders-dashboard",
            socialProof: "Restaurants see 40% more orders on average"
        }
    ];

    const handleStepClick = (stepId: number) => {
        setActiveStep(stepId);
        stepRefs.current[stepId - 1]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    };

    const showToast = (message: string) => {
        setToast(message);
        setTimeout(() => setToast(null), 3000);
    };

    return (
        <div className="pt-20 bg-white">
            <AnimatePresence>
                {toast && (
                    <motion.div
                        initial={{ opacity: 0, y: -50 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -50 }}
                        className="fixed top-24 right-4 bg-primary-600 text-white px-6 py-3 rounded-full shadow-lg z-50 flex items-center gap-2"
                    >
                        <CheckCircle2 size={20} />
                        {toast}
                    </motion.div>
                )}
            </AnimatePresence>

            <HeroSection />

            <section className="py-20 bg-gradient-to-b from-white to-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="mb-16">
                        <h2 className="text-4xl font-bold text-center text-gray-900 mb-4">
                            5 Simple Steps to Go Digital
                        </h2>
                        <p className="text-xl text-center text-gray-600 mb-12">
                            Click on any step to see how it works
                        </p>

                        <div className="relative">
                            <div className="absolute top-8 left-0 right-0 h-1 bg-gray-200 hidden md:block">
                                <motion.div
                                    className="h-full bg-primary-600"
                                    initial={{ width: "0%" }}
                                    animate={{ width: `${((activeStep - 1) / (steps.length - 1)) * 100}%` }}
                                    transition={{ duration: 0.3 }}
                                />
                            </div>

                            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 relative z-10">
                                {steps.map((step) => (
                                    <motion.button
                                        key={step.id}
                                        onClick={() => handleStepClick(step.id)}
                                        className={`p-4 rounded-2xl text-center transition-all ${activeStep === step.id
                                            ? 'bg-primary-600 text-white shadow-lg scale-105'
                                            : 'bg-white text-gray-700 hover:bg-gray-50 shadow-sm'
                                            }`}
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                    >
                                        <div className={`w-16 h-16 mx-auto mb-3 rounded-full flex items-center justify-center ${activeStep === step.id ? 'bg-white/20' : 'bg-primary-100'
                                            }`}>
                                            <div className={activeStep === step.id ? 'text-white' : 'text-primary-600'}>
                                                {step.icon}
                                            </div>
                                        </div>
                                        <div className="text-sm font-bold mb-1">Step {step.id}</div>
                                        <div className="text-xs opacity-90 line-clamp-2">{step.title}</div>
                                    </motion.button>
                                ))}
                            </div>
                        </div>
                    </div>

                    <AnimatePresence mode="wait">
                        {steps.map((step) => (
                            activeStep === step.id && (
                                <motion.div
                                    key={step.id}
                                    ref={(el) => (stepRefs.current[step.id - 1] = el)}
                                    initial={{ opacity: 0, x: 50 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -50 }}
                                    transition={{ duration: 0.3 }}
                                    className="grid md:grid-cols-2 gap-12 items-center"
                                >
                                    <div>
                                        <div className="inline-block px-4 py-2 bg-primary-100 text-primary-600 rounded-full text-sm font-bold mb-4">
                                            Step {step.id} of 5
                                        </div>
                                        <h3 className="text-4xl font-bold text-gray-900 mb-2">{step.title}</h3>
                                        <p className="text-xl text-gray-600 mb-8">{step.subtitle}</p>

                                        <ul className="space-y-4 mb-6">
                                            {step.points.map((point, idx) => (
                                                <motion.li
                                                    key={idx}
                                                    initial={{ opacity: 0, x: -20 }}
                                                    animate={{ opacity: 1, x: 0 }}
                                                    transition={{ delay: idx * 0.1 }}
                                                    className="flex items-start gap-3"
                                                >
                                                    <CheckCircle2 size={24} className="text-primary-600 flex-shrink-0 mt-0.5" />
                                                    <span className="text-lg text-gray-700">{point}</span>
                                                </motion.li>
                                            ))}
                                        </ul>

                                        <div className="mb-6 p-4 bg-primary-50 rounded-xl border border-primary-100">
                                            <p className="text-sm text-primary-700 flex items-center gap-2">
                                                <Users size={16} />
                                                {step.socialProof}
                                            </p>
                                        </div>

                                        <div className="flex gap-4">
                                            {step.id < steps.length && (
                                                <button
                                                    onClick={() => handleStepClick(step.id + 1)}
                                                    className="bg-primary-600 text-white px-6 py-3 rounded-full font-bold hover:bg-primary-700 transition-all inline-flex items-center gap-2 shadow-lg hover:shadow-xl"
                                                >
                                                    Next Step <ChevronRight size={20} />
                                                </button>
                                            )}
                                            {step.id === steps.length && (
                                                <button className="bg-primary-600 text-white px-6 py-3 rounded-full font-bold hover:bg-primary-700 transition-all inline-flex items-center gap-2 shadow-lg hover:shadow-xl">
                                                    Start Free Trial <ArrowRight size={20} />
                                                </button>
                                            )}
                                        </div>
                                    </div>

                                    <DeviceMockup mockupType={step.mockup} />
                                </motion.div>
                            )
                        ))}
                    </AnimatePresence>
                </div>
            </section>

            <LiveDemoSection showToast={showToast} />
            <TransformationSection />
            <TrustSection />
            <FinalCTA />
        </div>
    );
};

const HeroSection: React.FC = () => {
    return (
        <section className="relative py-20 bg-gradient-to-br from-primary-50 via-white to-purple-50 overflow-hidden">
            <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="inline-block mb-6">
                        <motion.div
                            animate={{ scale: [1, 1.1, 1] }}
                            transition={{ duration: 2, repeat: Infinity }}
                            className="w-24 h-24 mx-auto bg-primary-100 rounded-3xl flex items-center justify-center"
                        >
                            <QrCode size={48} className="text-primary-600" />
                        </motion.div>
                    </div>
                    <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
                        From Paper Menu to<br />
                        <span className="text-primary-600">Digital in 15 Minutes</span>
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto mb-10">
                        No technical skills needed. No expensive setup.<br className="hidden md:block" />
                        Just a simple, guided process that works.
                    </p>
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-primary-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-primary-700 transition-all shadow-lg hover:shadow-xl inline-flex items-center gap-2"
                    >
                        <Play size={20} /> Watch How It Works
                    </motion.button>
                </motion.div>
            </div>
        </section>
    );
};

interface DeviceMockupProps {
    mockupType: string;
}

const DeviceMockup: React.FC<DeviceMockupProps> = ({ mockupType }) => {
    const mockupImages: Record<string, string> = {
        'signup-restaurant-form': '/images/features/digital-menu.png',
        'menu-builder-real': '/images/features/dashboard.png',
        'qr-table-stand': '/images/features/qr-generator.png',
        'customer-scan-phone': '/images/features/digital-menu.png',
        'analytics-orders-dashboard': '/images/features/analytics.png'
    };

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.4 }}
            className="relative"
        >
            <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-3xl p-8 shadow-2xl">
                <img
                    src={mockupImages[mockupType] || mockupImages['signup-restaurant-form']}
                    alt={mockupType}
                    className="w-full h-auto rounded-2xl shadow-lg"
                />
            </div>
            <div className="absolute -inset-4 bg-gradient-to-r from-primary-400 to-purple-400 rounded-3xl opacity-20 blur-2xl -z-10"></div>
        </motion.div>
    );
};

interface LiveDemoSectionProps {
    showToast: (message: string) => void;
}

const LiveDemoSection: React.FC<LiveDemoSectionProps> = ({ showToast }) => {
    const handleQRClick = () => {
        window.open('/demo/apna-menu-restaurant', '_blank');
        showToast("Welcome to Apna Menu Demo 🎉");
    };

    return (
        <section className="py-20 bg-gray-900 text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold mb-4">Scan & Experience Real Menu</h2>
                    <p className="text-xl text-gray-300">Click the QR code to see the actual customer experience</p>
                </div>

                <div className="max-w-md mx-auto text-center">
                    <motion.button
                        onClick={handleQRClick}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-white p-8 rounded-3xl shadow-2xl inline-block mb-6"
                    >
                        <QRCodeSVG
                            value="https://your-production-domain.com/demo/apna-menu-restaurant"
                            size={200}
                            level="H"
                            includeMargin={false}
                        />
                    </motion.button>
                    <p className="text-gray-300 text-lg">👆 Click to open live demo menu</p>
                    <p className="text-gray-400 text-sm mt-2">Opens in new tab - no signup needed</p>
                </div>
            </div>
        </section>
    );
};

const TrustSection: React.FC = () => {
    const trustItems = [
        { icon: <Zap size={32} />, title: "15 Min Setup", desc: "From signup to live" },
        { icon: <Shield size={32} />, title: "100% Secure", desc: "Bank-level encryption" },
        { icon: <TrendingUp size={32} />, title: "40% More Orders", desc: "Average increase" },
        { icon: <Clock size={32} />, title: "24/7 Support", desc: "Always here to help" },
        { icon: <Users size={32} />, title: "5000+ Restaurants", desc: "Trust Apna Menu" },
        { icon: <Star size={32} />, title: "4.9/5 Rating", desc: "Loved by owners" }
    ];

    return (
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold text-gray-900 mb-4">Trusted by Restaurant Owners</h2>
                </div>
                <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-6">
                    {trustItems.map((item, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="text-center p-6 bg-gray-50 rounded-2xl hover:shadow-lg transition-shadow"
                        >
                            <div className="text-primary-600 mb-3 flex justify-center">{item.icon}</div>
                            <div className="font-bold text-gray-900 mb-1">{item.title}</div>
                            <div className="text-sm text-gray-600">{item.desc}</div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const FinalCTA: React.FC = () => {
    return (
        <section className="py-20 bg-gradient-to-br from-primary-600 to-purple-700 text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
            <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">
                        Ready to Transform Your Restaurant?
                    </h2>
                    <p className="text-xl mb-10 text-primary-100">
                        Join 5,000+ restaurants saving time and increasing revenue
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="bg-white text-primary-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-all shadow-lg inline-flex items-center justify-center gap-2"
                        >
                            Start Free Trial <ArrowRight size={20} />
                        </motion.button>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-all inline-flex items-center justify-center gap-2"
                        >
                            <Phone size={20} /> Schedule Demo
                        </motion.button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default HowItWorksPage;
