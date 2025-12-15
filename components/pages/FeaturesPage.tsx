import React from 'react';
import { motion } from 'framer-motion';
import {
    QrCode, Smartphone, Sparkles, LayoutDashboard, Bell,
    TrendingUp, Calendar, BarChart3, Shield, Check,
    ArrowRight, Zap, DollarSign, Clock
} from 'lucide-react';

const FeaturesPage: React.FC = () => {
    return (
        <div className="pt-20 bg-white">
            {/* Hero Section */}
            <section className="relative py-20 bg-gradient-to-br from-primary-50 via-white to-purple-50 overflow-hidden">
                <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
                            Everything Your Restaurant<br />
                            <span className="text-primary-600">Needs to Go Digital</span>
                        </h1>
                        <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto mb-10">
                            Reduce stress. Save money. Increase revenue. <br className="hidden md:block" />
                            The complete platform built for Indian restaurants.
                        </p>
                        <button className="bg-primary-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-primary-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-105 inline-flex items-center gap-2">
                            Start Free Trial <ArrowRight size={20} />
                        </button>
                    </motion.div>
                </div>
            </section>

            {/* Feature 1: Contactless Digital Menu */}
            <FeatureSection
                icon={<QrCode size={40} />}
                iconBg="bg-primary-100"
                iconColor="text-primary-600"
                title="Contactless Digital Menu"
                description="Say goodbye to dirty paper menus. Give your customers a modern, hygienic dining experience with instant QR code access to your full menu."
                benefits={[
                    "No app download needed - works on any phone",
                    "Beautiful food photos that increase orders",
                    "Filter by veg/non-veg, spicy, allergens",
                    "Multi-language support for tourists"
                ]}
                imageSrc="/images/features/digital-menu.png"
                imageAlt="Digital Menu Interface"
                reverse={false}
            />

            {/* Feature 2: Smart QR Code System */}
            <FeatureSection
                icon={<Smartphone size={40} />}
                iconBg="bg-purple-100"
                iconColor="text-purple-600"
                title="Smart QR Code System"
                description="Create branded QR codes for every table. Track which tables are ordering what, and manage your restaurant floor effortlessly."
                benefits={[
                    "Customizable QR codes with your logo & colors",
                    "Table-specific codes for better tracking",
                    "Download & print in seconds",
                    "Works with any smartphone camera"
                ]}
                imageSrc="/images/features/qr-generator.png"
                imageAlt="QR Code Generator"
                reverse={true}
            />

            {/* Feature 3: AI-Powered Dish Images */}
            <FeatureSection
                icon={<Sparkles size={40} />}
                iconBg="bg-pink-100"
                iconColor="text-pink-600"
                title="AI-Powered Dish Image Generator"
                description="No photographer? No problem. Generate professional, mouth-watering dish images using AI. Save thousands on food photography."
                benefits={[
                    "Generate stunning images in seconds",
                    "No expensive photoshoots needed",
                    "Consistent quality across all dishes",
                    "Update images anytime for seasonal menus"
                ]}
                imageSrc="/images/features/ai-generator.png"
                imageAlt="AI Image Generator"
                reverse={false}
            />

            {/* CTA Section 1 */}
            <CTASection
                title="Ready to Modernize Your Restaurant?"
                subtitle="Join 5,000+ restaurants saving time and increasing revenue"
                buttonText="Get Started Free"
            />

            {/* Feature 4: Live Menu Management Dashboard */}
            <FeatureSection
                icon={<LayoutDashboard size={40} />}
                iconBg="bg-blue-100"
                iconColor="text-blue-600"
                title="Live Menu Management Dashboard"
                description="Update prices, mark items out of stock, or add new dishes instantly. Changes reflect on customer phones in real-time. No more reprinting menus."
                benefits={[
                    "Update prices in 5 seconds",
                    "Hide out-of-stock items instantly",
                    "Schedule breakfast/lunch/dinner menus",
                    "Manage from anywhere - phone, tablet, or laptop"
                ]}
                imageSrc="/images/features/dashboard.png"
                imageAlt="Dashboard Interface"
                reverse={true}
            />

            {/* Feature 5: Customer Call & Notification System */}
            <FeatureSection
                icon={<Bell size={40} />}
                iconBg="bg-orange-100"
                iconColor="text-orange-600"
                title="Customer Call & Notification System"
                description="Send order confirmations, updates, and special offers directly to your customers. Build loyalty and keep them coming back."
                benefits={[
                    "Automated order confirmation messages",
                    "Send special offers & discounts",
                    "Birthday wishes with exclusive deals",
                    "Re-engage customers who haven't visited"
                ]}
                imageSrc="/images/features/notifications.png"
                imageAlt="Notification System"
                reverse={false}
            />

            {/* Feature 6: Smart Upselling & Offers */}
            <FeatureSection
                icon={<TrendingUp size={40} />}
                iconBg="bg-green-100"
                iconColor="text-green-600"
                title="Smart Upselling & Offers"
                description="Increase your average order value by 30% with intelligent upselling. Suggest add-ons, combos, and popular pairings automatically."
                benefits={[
                    "AI-powered product recommendations",
                    "Create combo offers in minutes",
                    "Limited-time flash sales",
                    "Automatic \"Frequently bought together\" suggestions"
                ]}
                imageSrc="/images/features/upselling.png"
                imageAlt="Upselling Interface"
                reverse={true}
            />

            {/* CTA Section 2 */}
            <CTASection
                title="Increase Revenue While Reducing Costs"
                subtitle="Our customers see 40% increase in orders within 3 months"
                buttonText="See Pricing Plans"
            />

            {/* Feature 7: Table Booking Feature */}
            <FeatureSection
                icon={<Calendar size={40} />}
                iconBg="bg-indigo-100"
                iconColor="text-indigo-600"
                title="Table Booking Feature"
                description="Let customers book tables online. Reduce no-shows, manage capacity better, and provide a seamless reservation experience."
                benefits={[
                    "Real-time table availability",
                    "Automated booking confirmations",
                    "Reduce no-shows with reminders",
                    "Manage peak hours efficiently"
                ]}
                imageSrc="/images/features/booking.png"
                imageAlt="Booking Calendar"
                reverse={false}
            />

            {/* Feature 8: Analytics & Insights */}
            <FeatureSection
                icon={<BarChart3 size={40} />}
                iconBg="bg-cyan-100"
                iconColor="text-cyan-600"
                title="Analytics & Insights"
                description="Make data-driven decisions. See what's selling, when it's selling, and who's buying. Optimize your menu for maximum profitability."
                benefits={[
                    "Track best-selling dishes in real-time",
                    "Identify peak ordering hours",
                    "Customer behavior insights",
                    "Revenue reports & forecasting"
                ]}
                imageSrc="/images/features/analytics.png"
                imageAlt="Analytics Dashboard"
                reverse={true}
            />

            {/* Feature 9: Cloud-Based Security */}
            <FeatureSection
                icon={<Shield size={40} />}
                iconBg="bg-emerald-100"
                iconColor="text-emerald-600"
                title="Cloud-Based Security"
                description="Your data is safe with enterprise-grade security. Automatic backups, 99.9% uptime, and GDPR compliance built-in."
                benefits={[
                    "Bank-level encryption for all data",
                    "Automatic daily backups",
                    "99.9% uptime guarantee",
                    "GDPR & data privacy compliant"
                ]}
                imageSrc="/images/features/security.png"
                imageAlt="Security Illustration"
                reverse={false}
            />

            {/* Card-Based Highlights */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Restaurant Owners Love Apna Menu</h2>
                        <p className="text-xl text-gray-600">Built specifically for the Indian restaurant industry</p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <HighlightCard
                            icon={<DollarSign size={32} />}
                            title="Save ₹50,000/year"
                            description="No more menu printing costs. Update prices anytime without reprinting."
                        />
                        <HighlightCard
                            icon={<Clock size={32} />}
                            title="Save 10 hours/week"
                            description="Automate order management, reduce phone calls, streamline operations."
                        />
                        <HighlightCard
                            icon={<TrendingUp size={32} />}
                            title="40% More Orders"
                            description="Beautiful photos and smart upselling increase average order value."
                        />
                        <HighlightCard
                            icon={<Zap size={32} />}
                            title="Setup in 15 Minutes"
                            description="No technical knowledge needed. We'll help you get started."
                        />
                        <HighlightCard
                            icon={<Smartphone size={32} />}
                            title="Works on Any Phone"
                            description="No app download. Customers scan QR and order instantly."
                        />
                        <HighlightCard
                            icon={<Shield size={32} />}
                            title="100% Secure"
                            description="Bank-level security. Your data is safe with automatic backups."
                        />
                    </div>
                </div>
            </section>

            {/* Final CTA */}
            <section className="py-20 bg-gradient-to-br from-primary-600 to-purple-700 text-white">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">
                        Start Your 14-Day Free Trial Today
                    </h2>
                    <p className="text-xl mb-10 text-primary-100">
                        No credit card required. Cancel anytime. Setup in 15 minutes.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button className="bg-white text-primary-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-all shadow-lg inline-flex items-center justify-center gap-2">
                            Get Started Free <ArrowRight size={20} />
                        </button>
                        <button className="border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-all">
                            Schedule a Demo
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
};

// Reusable Feature Section Component
interface FeatureSectionProps {
    icon: React.ReactNode;
    iconBg: string;
    iconColor: string;
    title: string;
    description: string;
    benefits: string[];
    imageSrc: string;
    imageAlt: string;
    reverse: boolean;
}

const FeatureSection: React.FC<FeatureSectionProps> = ({
    icon, iconBg, iconColor, title, description, benefits, imageSrc, imageAlt, reverse
}) => {
    return (
        <section className="py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className={`grid md:grid-cols-2 gap-12 items-center ${reverse ? 'md:flex-row-reverse' : ''}`}>
                    <motion.div
                        initial={{ opacity: 0, x: reverse ? 50 : -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className={reverse ? 'md:order-2' : ''}
                    >
                        <div className={`${iconBg} ${iconColor} p-4 rounded-2xl w-fit mb-6`}>
                            {icon}
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{title}</h2>
                        <p className="text-lg text-gray-600 mb-6 leading-relaxed">{description}</p>
                        <ul className="space-y-3">
                            {benefits.map((benefit, index) => (
                                <li key={index} className="flex items-start gap-3 text-gray-700">
                                    <Check size={20} className="text-primary-600 flex-shrink-0 mt-1" />
                                    <span>{benefit}</span>
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, x: reverse ? -50 : 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className={`bg-gradient-to-br from-gray-50 to-gray-100 rounded-3xl p-8 flex items-center justify-center ${reverse ? 'md:order-1' : ''}`}
                    >
                        <img
                            src={imageSrc}
                            alt={imageAlt}
                            className="w-full h-full object-contain rounded-2xl shadow-lg hover:scale-105 transition-transform duration-300"
                        />
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

// CTA Section Component
interface CTASectionProps {
    title: string;
    subtitle: string;
    buttonText: string;
}

const CTASection: React.FC<CTASectionProps> = ({ title, subtitle, buttonText }) => {
    return (
        <section className="py-16 bg-gradient-to-r from-primary-50 to-purple-50">
            <div className="max-w-4xl mx-auto px-4 text-center">
                <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{title}</h3>
                <p className="text-lg text-gray-600 mb-8">{subtitle}</p>
                <button className="bg-primary-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-primary-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-105 inline-flex items-center gap-2">
                    {buttonText} <ArrowRight size={20} />
                </button>
            </div>
        </section>
    );
};

// Highlight Card Component
interface HighlightCardProps {
    icon: React.ReactNode;
    title: string;
    description: string;
}

const HighlightCard: React.FC<HighlightCardProps> = ({ icon, title, description }) => {
    return (
        <motion.div
            whileHover={{ y: -5 }}
            className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-all"
        >
            <div className="text-primary-600 mb-4">{icon}</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
            <p className="text-gray-600">{description}</p>
        </motion.div>
    );
};

export default FeaturesPage;
