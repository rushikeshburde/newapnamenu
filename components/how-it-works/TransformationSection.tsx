import React, { useState } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import {
    X, CheckCircle2, TrendingUp, Users, Clock,
    AlertCircle, Zap, Target, BarChart3
} from 'lucide-react';

type Role = 'owner' | 'staff' | 'customer';

const TransformationSection: React.FC = () => {
    const [selectedRole, setSelectedRole] = useState<Role>('owner');
    const sliderX = useMotionValue(50);

    const leftOpacity = useTransform(sliderX, [0, 50, 100], [1, 0.7, 0.3]);
    const rightOpacity = useTransform(sliderX, [0, 50, 100], [0.3, 0.7, 1]);
    const leftBlur = useTransform(sliderX, [0, 50, 100], [0, 2, 8]);
    const rightBlur = useTransform(sliderX, [0, 50, 100], [8, 2, 0]);
    const showStats = useTransform(sliderX, [45, 55], [0, 1]);

    const roleContent = {
        owner: {
            chaos: [
                { icon: <AlertCircle size={20} />, text: "Running everywhere, no control" },
                { icon: <X size={20} />, text: "Reprinting menus costs ₹5000/month" },
                { icon: <AlertCircle size={20} />, text: "No data on what sells" },
                { icon: <X size={20} />, text: "Staff stressed, customers waiting" },
                { icon: <AlertCircle size={20} />, text: "Losing money on missed upsells" },
                { icon: <X size={20} />, text: "Can't update prices quickly" }
            ],
            control: [
                { icon: <CheckCircle2 size={20} />, text: "Full control from your phone" },
                { icon: <CheckCircle2 size={20} />, text: "Zero printing costs" },
                { icon: <BarChart3 size={20} />, text: "Real-time dish performance data" },
                { icon: <CheckCircle2 size={20} />, text: "Happy staff, faster service" },
                { icon: <TrendingUp size={20} />, text: "40% more revenue from upsells" },
                { icon: <Zap size={20} />, text: "Update menu in 5 seconds" }
            ]
        },
        staff: {
            chaos: [
                { icon: <X size={20} />, text: "Customers asking same questions" },
                { icon: <AlertCircle size={20} />, text: "Running to kitchen for menu changes" },
                { icon: <X size={20} />, text: "Explaining dishes repeatedly" },
                { icon: <AlertCircle size={20} />, text: "Handling dirty paper menus" },
                { icon: <X size={20} />, text: "Stress during rush hours" },
                { icon: <AlertCircle size={20} />, text: "Missed orders, angry customers" }
            ],
            control: [
                { icon: <CheckCircle2 size={20} />, text: "Customers self-serve menu" },
                { icon: <CheckCircle2 size={20} />, text: "One-tap waiter call system" },
                { icon: <CheckCircle2 size={20} />, text: "All info on customer's phone" },
                { icon: <Zap size={20} />, text: "Clean, contactless service" },
                { icon: <CheckCircle2 size={20} />, text: "Calm even during peak hours" },
                { icon: <Target size={20} />, text: "Focus on hospitality, not menus" }
            ]
        },
        customer: {
            chaos: [
                { icon: <X size={20} />, text: "Waiting 10 mins just for menu" },
                { icon: <AlertCircle size={20} />, text: "Dirty, torn paper menus" },
                { icon: <X size={20} />, text: "Can't see dish photos" },
                { icon: <AlertCircle size={20} />, text: "Calling waiter multiple times" },
                { icon: <X size={20} />, text: "Unclear about allergens" },
                { icon: <AlertCircle size={20} />, text: "Slow, frustrating experience" }
            ],
            control: [
                { icon: <CheckCircle2 size={20} />, text: "Instant menu access via QR" },
                { icon: <CheckCircle2 size={20} />, text: "Beautiful food photos" },
                { icon: <CheckCircle2 size={20} />, text: "Clear prices & descriptions" },
                { icon: <Zap size={20} />, text: "One-tap waiter call" },
                { icon: <CheckCircle2 size={20} />, text: "Filter by veg/allergens" },
                { icon: <Target size={20} />, text: "Fast, modern dining experience" }
            ]
        }
    };

    const content = roleContent[selectedRole];

    return (
        <section className="py-12 md:py-20 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 md:mb-12">
                <div className="text-center mb-6 md:mb-8">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 md:mb-4">
                        The Transformation
                    </h2>
                    <p className="text-lg md:text-xl text-gray-600">
                        Drag the slider to feel the difference
                    </p>
                </div>

                <div className="flex flex-wrap justify-center gap-2 mb-6 md:mb-8">
                    {(['owner', 'staff', 'customer'] as Role[]).map((role) => (
                        <button
                            key={role}
                            onClick={() => setSelectedRole(role)}
                            className={`px-4 md:px-6 py-2 rounded-full font-bold capitalize transition-all text-sm md:text-base ${selectedRole === role
                                    ? 'bg-primary-600 text-white shadow-lg'
                                    : 'bg-white text-gray-600 hover:bg-gray-50'
                                }`}
                        >
                            {role}
                        </button>
                    ))}
                </div>
            </div>

            <div className="relative h-[500px] md:h-[600px] lg:h-[700px] overflow-hidden">
                <motion.div
                    style={{
                        opacity: leftOpacity,
                        filter: useTransform(leftBlur, (v) => `blur(${v}px)`)
                    }}
                    className="absolute inset-0 bg-gradient-to-br from-red-50 via-orange-50 to-red-100"
                >
                    <div className="h-full flex items-center justify-center p-4 md:p-8">
                        <div className="max-w-lg w-full">
                            <motion.div
                                animate={{ x: [-2, 2, -2] }}
                                transition={{ duration: 0.5, repeat: Infinity }}
                            >
                                <h3 className="text-2xl md:text-3xl font-bold text-red-900 mb-6 md:mb-8 flex items-center gap-2 md:gap-3">
                                    <span className="text-3xl md:text-4xl">❌</span> WITHOUT APNA MENU
                                </h3>
                            </motion.div>
                            <div className="space-y-3 md:space-y-4">
                                {content.chaos.map((item, idx) => (
                                    <motion.div
                                        key={idx}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: idx * 0.1 }}
                                        className="flex items-start gap-2 md:gap-3 bg-white/60 backdrop-blur-sm p-3 md:p-4 rounded-xl border border-red-200"
                                        style={{
                                            transform: `rotate(${Math.random() * 2 - 1}deg)`
                                        }}
                                    >
                                        <div className="text-red-600 flex-shrink-0 mt-0.5">
                                            {item.icon}
                                        </div>
                                        <span className="text-sm md:text-base text-gray-800 font-medium">{item.text}</span>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    style={{
                        opacity: rightOpacity,
                        filter: useTransform(rightBlur, (v) => `blur(${v}px)`)
                    }}
                    className="absolute inset-0 bg-gradient-to-br from-green-50 via-emerald-50 to-primary-50"
                >
                    <div className="h-full flex items-center justify-center p-4 md:p-8">
                        <div className="max-w-lg w-full">
                            <h3 className="text-2xl md:text-3xl font-bold text-green-900 mb-6 md:mb-8 flex items-center gap-2 md:gap-3">
                                <span className="text-3xl md:text-4xl">✅</span> WITH APNA MENU
                            </h3>
                            <div className="space-y-3 md:space-y-4">
                                {content.control.map((item, idx) => (
                                    <motion.div
                                        key={idx}
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: idx * 0.1 }}
                                        whileHover={{ scale: 1.02 }}
                                        className="flex items-start gap-2 md:gap-3 bg-white/80 backdrop-blur-sm p-3 md:p-4 rounded-xl border border-green-200 shadow-sm"
                                    >
                                        <div className="text-green-600 flex-shrink-0 mt-0.5">
                                            {item.icon}
                                        </div>
                                        <span className="text-sm md:text-base text-gray-800 font-medium">{item.text}</span>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>
                </motion.div>

                <div className="absolute inset-0 pointer-events-none">
                    <div className="relative h-full">
                        <motion.div
                            drag="x"
                            dragConstraints={{ left: 0, right: 0 }}
                            dragElastic={0}
                            dragMomentum={false}
                            onDrag={(_, info) => {
                                const containerWidth = typeof window !== 'undefined' ? window.innerWidth : 1024;
                                const percentage = ((info.point.x / containerWidth) * 100);
                                sliderX.set(Math.max(0, Math.min(100, percentage)));
                            }}
                            className="absolute top-0 bottom-0 w-1 bg-gray-900 cursor-ew-resize pointer-events-auto touch-none"
                            style={{
                                left: useTransform(sliderX, (v) => `${v}%`)
                            }}
                        >
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 md:w-16 md:h-16 bg-white rounded-full shadow-2xl border-4 border-gray-900 flex items-center justify-center">
                                <div className="flex gap-1">
                                    <div className="w-0.5 md:w-1 h-4 md:h-6 bg-gray-900 rounded"></div>
                                    <div className="w-0.5 md:w-1 h-4 md:h-6 bg-gray-900 rounded"></div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>

                <motion.div
                    style={{ opacity: showStats }}
                    className="absolute top-4 left-1/2 -translate-x-1/2 z-20 pointer-events-none px-4 w-full max-w-2xl"
                >
                    <div className="bg-white/95 backdrop-blur-lg rounded-2xl shadow-2xl p-4 md:p-6 border border-gray-200">
                        <div className="grid grid-cols-3 gap-3 md:gap-6 text-center">
                            <div>
                                <div className="text-2xl md:text-3xl font-bold text-green-600 mb-1">↑40%</div>
                                <div className="text-xs md:text-sm text-gray-600">Faster Ordering</div>
                            </div>
                            <div>
                                <div className="text-2xl md:text-3xl font-bold text-green-600 mb-1">↓60%</div>
                                <div className="text-xs md:text-sm text-gray-600">Menu Questions</div>
                            </div>
                            <div>
                                <div className="text-2xl md:text-3xl font-bold text-green-600 mb-1">↑35%</div>
                                <div className="text-xs md:text-sm text-gray-600">Table Turnover</div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mt-8 md:mt-12 px-4"
            >
                <p className="text-xl md:text-2xl font-bold text-gray-900 mb-4 md:mb-6">
                    This is how modern restaurants run today.
                </p>
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-primary-600 text-white px-6 md:px-8 py-3 md:py-4 rounded-full font-bold text-base md:text-lg hover:bg-primary-700 transition-all shadow-lg hover:shadow-xl inline-flex items-center gap-2"
                >
                    Start Free Trial
                    <motion.span
                        animate={{ x: [0, 5, 0] }}
                        transition={{ duration: 1, repeat: Infinity }}
                    >
                        →
                    </motion.span>
                </motion.button>
            </motion.div>
        </section>
    );
};

export default TransformationSection;
