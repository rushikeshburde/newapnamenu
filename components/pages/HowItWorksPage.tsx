import React from 'react';
import { CheckCircle2, Upload, QrCode, Smartphone, PartyPopper } from 'lucide-react';

const HowItWorksPage: React.FC = () => {
    return (
        <div className="pt-24 pb-16 bg-white min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h1 className="text-4xl font-bold text-gray-900 mb-6">How ApnaMenu Works</h1>
                    <p className="text-xl text-gray-600">Get your restaurant online in 4 simple steps. No technical skills required.</p>
                </div>

                <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
                    <div>
                        <div className="space-y-12">
                            {[
                                {
                                    icon: <Upload size={24} />,
                                    title: "1. Create Account & Upload Menu",
                                    desc: "Sign up in seconds. Manually add your dishes or simply upload a PDF/Image of your existing menu and our AI will digitize it for you."
                                },
                                {
                                    icon: <QrCode size={24} />,
                                    title: "2. Generate Custom QR Codes",
                                    desc: "Choose from our beautiful QR code templates. Add your logo, brand colors, and table numbers. Download and print them out."
                                },
                                {
                                    icon: <Smartphone size={24} />,
                                    title: "3. Place on Tables",
                                    desc: "Stick the QR stickers on your tables. We recommend placing them on table stands or directly on the table surface for easy scanning."
                                },
                                {
                                    icon: <PartyPopper size={24} />,
                                    title: "4. Start Serving",
                                    desc: "Customers scan the QR code with their phone camera to view your stunning digital menu. They no longer need to wait for a waiter to bring a menu."
                                }
                            ].map((step, idx) => (
                                <div key={idx} className="flex gap-6">
                                    <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-primary-100 flex items-center justify-center text-primary-600 shadow-sm">
                                        {step.icon}
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                                        <p className="text-gray-600 leading-relaxed">{step.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="relative">
                        <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-4 shadow-2xl relative z-10">
                            <img
                                src="https://images.unsplash.com/photo-1595617353301-526113987803?q=80&w=1587&auto=format&fit=crop"
                                alt="Restaurant Setup"
                                className="rounded-2xl opacity-90"
                            />
                            {/* Overlay Card */}
                            <div className="absolute bottom-8 left-8 right-8 bg-white/10 backdrop-blur-lg border border-white/20 p-6 rounded-xl text-white">
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                                        <CheckCircle2 size={24} className="text-white" />
                                    </div>
                                    <div>
                                        <p className="font-bold text-lg">Setup Complete</p>
                                        <p className="text-white/70 text-sm">Ready to take orders</p>
                                    </div>
                                </div>
                                <div className="w-full bg-white/20 h-2 rounded-full overflow-hidden">
                                    <div className="bg-green-500 h-full w-full"></div>
                                </div>
                            </div>
                        </div>
                        {/* Decorative blobs */}
                        <div className="absolute -top-10 -right-10 w-64 h-64 bg-primary-200 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
                        <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-secondary-200 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>
                    </div>
                </div>

                {/* Video/Demo Section Placeholder */}
                <div className="bg-gray-900 rounded-3xl p-8 md:p-16 text-center text-white overflow-hidden relative">
                    <div className="relative z-10 max-w-2xl mx-auto">
                        <h2 className="text-3xl font-bold mb-6">See it in action</h2>
                        <p className="text-gray-300 mb-8 text-lg">Watch how hundreds of restaurants are saving time and money with ApnaMenu.</p>
                        <button className="bg-white text-gray-900 px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition-colors inline-flex items-center gap-2">
                            Watch Demo
                        </button>
                    </div>
                    <div className="absolute top-0 left-0 w-full h-full bg-[url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-10"></div>
                </div>
            </div>
        </div>
    );
};

export default HowItWorksPage;
