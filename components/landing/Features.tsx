import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { Zap, Wallet, Smartphone, LayoutDashboard, Palette } from 'lucide-react';
import ScrollStack, { ScrollStackItem } from '../ui/ScrollStack';
import SplitText from '../SplitText';

export const Features: React.FC = () => {
    const sectionRef = useRef<HTMLElement>(null);

    return (
        <section className="py-24 bg-white relative" id="features" ref={sectionRef}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-12">
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Why Choose Apna Menu?</h2>
                    <p className="text-xl text-gray-600 leading-relaxed">
                        Apna Menu is built specially for restaurants and cafés that want a fast, clean, and modern digital menu experience.
                        Ou QR-powered menu system helps you reduce printing costs, update prices instantly, and offer customers a smooth ordering journey — all from one simple dashboard.
                    </p>
                </div>

                <FeatureScroll />

                {/* Expanded Feature Cards Section - Wrapped in a container for the scroll stack to work */}
                <div className="mt-12 relative">
                    <div className="text-center mb-8">
                        <SplitText
                            text="Features"
                            className="inline-block text-primary-600 text-[40px] leading-tight font-bold tracking-wide uppercase"
                            delay={100}
                            duration={0.6}
                            ease="power3.out"
                            splitType="chars"
                            from={{ opacity: 0, y: 40 }}
                            to={{ opacity: 1, y: 0 }}
                            threshold={0.1}
                            rootMargin="-100px"
                            textAlign="center"
                        />
                    </div>
                    <FeatureCards />
                </div>
            </div>
        </section>
    );
};

const FeatureCards = () => {
    const cards = [
        {
            title: "Smart QR Code Menu",
            desc: "Create QR codes instantly for tables, counters, or takeaway. Customers scan and see your menu in one tap — no app needed.",
            image: "/images/smart_qr_code_menu.png",
            tag: "Instant Access"
        },
        {
            title: "AI-Enhanced Dish Images",
            desc: "Click any photo from a normal mobile camera. Our AI cleans, sharpens, and upgrades it into a high-quality, menu-ready image.",
            image: "/images/ai_enhanced_dish_images.png",
            tag: "AI Powered"
        },
        {
            title: "Fully Customizable QR Designs",
            desc: "Choose colors, shapes, frames, and branding styles. Make your QR codes look modern and match your restaurant’s theme.",
            image: "/images/customizable_qr_designs.png",
            tag: "Brand Identity"
        },
        {
            title: "Fast & Customer-Friendly Menu View",
            desc: "Your menu opens instantly on all smartphones. Clear categories, big photos, and smooth navigation for every customer.",
            image: "/images/fast_customer_menu_view.png",
            tag: "User Experience"
        },
        {
            title: "Professional Branding Options",
            desc: "Upload your logo, set your colors, and add header images. Give your digital menu a premium look that fits your brand.",
            image: "/images/professional_branding_options.png",
            tag: "Premium Look"
        }
    ];

    return (
        <ScrollStack
            itemDistance={50}
            itemScale={0.05}
            stackPosition="15%"
            className="w-full h-auto rounded-3xl"
            useWindowScroll={true}
        >
            {cards.map((card, idx) => (
                <ScrollStackItem key={idx} itemClassName="bg-white rounded-2xl md:rounded-3xl shadow-xl border border-gray-100 overflow-hidden transform transition-all duration-300">
                    <div className="flex flex-col md:grid md:grid-cols-2 h-full">
                        {/* Mobile Header (Visible < md) */}
                        <div className="md:hidden pt-6 px-5 pb-3 bg-white">
                            <span className="inline-block px-3 py-1 bg-primary-100/50 text-primary-700 text-xs font-bold rounded-full mb-3 tracking-wide uppercase">
                                {card.tag}
                            </span>
                            <div className="flex gap-3 items-start">
                                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-gray-900 text-white flex items-center justify-center font-bold text-xs mt-0.5">
                                    {idx + 1}
                                </span>
                                <h3 className="text-xl font-bold text-gray-900 leading-tight">
                                    {card.title}
                                </h3>
                            </div>
                        </div>

                        {/* Image Section */}
                        <div className={`relative w-full h-56 sm:h-64 md:h-full min-h-[220px] md:min-h-[400px] bg-gray-50 ${idx % 2 === 0 ? 'md:order-2' : 'md:order-1'}`}>
                            <img
                                src={card.image}
                                alt={card.title}
                                className="w-full h-full object-cover"
                            />
                            {/* Mobile Bottom Shade */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent md:hidden pointer-events-none"></div>
                        </div>

                        {/* Desktop Content & Mobile Body */}
                        <div className={`p-5 pt-4 md:p-10 md:flex md:flex-col md:justify-center bg-white ${idx % 2 === 0 ? 'md:order-1' : 'md:order-2'}`}>

                            {/* Desktop Header (Visible >= md) */}
                            <div className="hidden md:block mb-6">
                                <span className="inline-block px-4 py-1.5 bg-primary-100 text-primary-700 text-sm font-bold rounded-full mb-5 tracking-wide uppercase">
                                    {card.tag}
                                </span>
                                <div className="flex gap-4 items-start">
                                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gray-900 text-white flex items-center justify-center font-bold text-lg mt-1">
                                        {idx + 1}
                                    </div>
                                    <h3 className="text-3xl lg:text-4xl font-bold text-gray-900 leading-tight">
                                        {card.title}
                                    </h3>
                                </div>
                            </div>

                            <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-6 md:mb-8">
                                {card.desc}
                            </p>

                            <button className="text-primary-600 font-bold hover:text-primary-800 transition-colors flex items-center gap-2 group hover:gap-3 text-sm md:text-base">
                                Learn more <span className="transform transition-transform group-hover:translate-x-1">→</span>
                            </button>
                        </div>
                    </div>
                </ScrollStackItem>
            ))}
        </ScrollStack>
    );
};

const FeatureScroll = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start center", "end end"]
    });

    const rotate = useTransform(scrollYProgress, [0, 1], [0, 360]);

    const features = [
        {
            id: 1,
            title: "Update Your Menu in Seconds",
            desc: "Add new dishes, change prices, or edit photos anytime — and the update shows instantly on your QR menu.",
            icon: <Zap size={32} />
        },
        {
            id: 2,
            title: "Save Money on Menu Printing",
            desc: "No more reprinting menus every time something changes. Your digital menu stays updated 24/7 at zero extra cost.",
            icon: <Wallet size={32} />
        },
        {
            id: 3,
            title: "Smooth QR Menu Experience",
            desc: "Customers scan the QR and instantly see a clean, easy-to-read digital menu. No app download required.",
            icon: <Smartphone size={32} />
        },
        {
            id: 4,
            title: "Easy-to-Use Dashboard",
            desc: "Manage items, categories, prices, and QR codes from one simple dashboard — designed for restaurant owners, not tech experts.",
            icon: <LayoutDashboard size={32} />
        },
        {
            id: 5,
            title: "Custom Branding",
            desc: "Add your logo, colors, and images to create a menu that matches your restaurant’s style and identity.",
            icon: <Palette size={32} />
        }
    ];

    return (
        <div ref={containerRef} className="relative grid lg:grid-cols-2 gap-16 items-start">
            {/* Sticky Graphic Side */}
            <div className="hidden lg:block sticky top-32 h-[500px] flex items-center justify-center pointer-events-none">
                <div className="relative w-[400px] h-[400px] flex items-center justify-center">
                    {/* Rotating Circle Ring */}
                    <motion.div
                        style={{ rotate }}
                        className="absolute inset-0 rounded-full border-[2px] border-dashed border-primary-200"
                    >
                        {/* Decorative Icons on the ring */}
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white p-2 text-primary-300"><Zap size={20} /></div>
                        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 bg-white p-2 text-primary-300"><Palette size={20} /></div>
                        <div className="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white p-2 text-primary-300"><Smartphone size={20} /></div>
                        <div className="absolute right-0 top-1/2 translate-x-1/2 -translate-y-1/2 bg-white p-2 text-primary-300"><Wallet size={20} /></div>
                    </motion.div>

                    {/* Inner Graphic */}
                    <div className="w-64 h-64 bg-gradient-to-br from-primary-50 to-primary-100 rounded-full flex items-center justify-center shadow-xl relative z-10 overflow-hidden">
                        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary-500 to-transparent"></div>
                        <div className="text-center p-6">
                            <span className="block text-4xl font-bold text-primary-600 mb-1">5+</span>
                            <span className="text-sm text-primary-800 font-medium">Power Features</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Scrolling Content Side */}
            <div className="space-y-24 py-10">
                {features.map((feature, idx) => (
                    <FeatureItem key={feature.id} feature={feature} index={idx} />
                ))}
            </div>
        </div>
    );
};

const FeatureItem: React.FC<{ feature: any, index: number }> = ({ feature, index }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { margin: "-50% 0px -50% 0px" });

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0, filter: "blur(0px)" } : { opacity: 0.3, x: 0, filter: "blur(4px)" }}
            transition={{ duration: 0.5 }}
            className="flex gap-6 group transition-all duration-500"
        >
            <div className="flex-shrink-0 relative">
                <div className={`w-16 h-16 rounded-2xl border-2 flex items-center justify-center transition-all duration-300 z-10 relative ${isInView ? "bg-primary-600 text-white border-primary-600 shadow-lg" : "bg-white text-primary-600 border-primary-100 shadow-sm"}`}>
                    {feature.icon}
                </div>
                {/* Connecting Line (except last) */}
                {index !== 4 && (
                    <div className="absolute top-16 left-1/2 -translate-x-1/2 w-0.5 h-32 bg-gray-100 -z-0"></div>
                )}
            </div>
            <div className="pt-2">
                <span className={`inline-block px-3 py-1 text-xs font-bold rounded-full mb-3 transition-colors ${isInView ? "bg-primary-600 text-white" : "bg-primary-50 text-primary-700"}`}>0{feature.id}</span>
                <h3 className={`text-2xl font-bold mb-4 transition-colors ${isInView ? "text-gray-900" : "text-gray-400"}`}>{feature.title}</h3>
                <p className={`text-lg leading-relaxed transition-colors ${isInView ? "text-gray-600" : "text-gray-300"}`}>{feature.desc}</p>
            </div>
        </motion.div>
    );
};
