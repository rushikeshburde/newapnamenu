import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Plus, Minus, X, Bell, Sparkles } from 'lucide-react';
import { menuData, categories, MenuItem } from '../../data/menuData';

interface CartItem extends MenuItem {
    quantity: number;
}

const DemoMenuPage: React.FC = () => {
    const [cart, setCart] = useState<CartItem[]>([]);
    const [showCart, setShowCart] = useState(false);
    const [activeCategory, setActiveCategory] = useState(categories[0]);
    const [toast, setToast] = useState<string | null>(null);
    const categoryRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

    const addToCart = (item: MenuItem) => {
        setCart(prev => {
            const existing = prev.find(i => i.id === item.id);
            if (existing) {
                return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
            }
            return [...prev, { ...item, quantity: 1 }];
        });
        showToast('Added to cart');
    };

    const updateQuantity = (id: string, delta: number) => {
        setCart(prev => {
            const updated = prev.map(i => i.id === id ? { ...i, quantity: i.quantity + delta } : i);
            return updated.filter(i => i.quantity > 0);
        });
    };

    const clearCart = () => {
        setCart([]);
        showToast('Cart cleared');
    };

    const showToast = (message: string) => {
        setToast(message);
        setTimeout(() => setToast(null), 2000);
    };

    const scrollToCategory = (category: string) => {
        categoryRefs.current[category]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setActiveCategory(category);
    };

    const callWaiter = () => {
        showToast('Waiter called! 🔔');
    };

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    return (
        <div className="min-h-screen bg-gray-50">
            <AnimatePresence>
                {toast && (
                    <motion.div
                        initial={{ opacity: 0, y: -50 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -50 }}
                        className="fixed top-4 right-4 bg-primary-600 text-white px-6 py-3 rounded-full shadow-lg z-50"
                    >
                        {toast}
                    </motion.div>
                )}
            </AnimatePresence>

            <header className="bg-white shadow-sm sticky top-0 z-40">
                <div className="max-w-7xl mx-auto px-4 py-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">Apna Menu</h1>
                            <p className="text-sm text-gray-600">Demo Restaurant</p>
                        </div>
                        <button
                            onClick={callWaiter}
                            className="bg-primary-600 text-white px-4 py-2 rounded-full font-bold hover:bg-primary-700 transition-all flex items-center gap-2"
                        >
                            <Bell size={18} /> Call Waiter
                        </button>
                    </div>
                </div>
            </header>

            <div className="sticky top-[73px] bg-white border-b border-gray-200 z-30">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="flex gap-2 overflow-x-auto py-3 scrollbar-hide">
                        {categories.map(category => (
                            <button
                                key={category}
                                onClick={() => scrollToCategory(category)}
                                className={`px-4 py-2 rounded-full font-bold whitespace-nowrap transition-all ${activeCategory === category
                                        ? 'bg-primary-600 text-white'
                                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                    }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <main className="max-w-7xl mx-auto px-4 py-6 pb-24">
                {categories.map(category => (
                    <div
                        key={category}
                        ref={el => categoryRefs.current[category] = el}
                        className="mb-12"
                    >
                        <h2 className="text-2xl font-bold text-gray-900 mb-6">{category}</h2>
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {menuData.filter(item => item.category === category).map(item => (
                                <motion.div
                                    key={item.id}
                                    whileHover={{ y: -4 }}
                                    className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-all overflow-hidden"
                                >
                                    <div className="relative">
                                        <div className="h-48 bg-gradient-to-br from-primary-100 to-purple-100"></div>
                                        {item.isSpecial && (
                                            <div className="absolute top-3 right-3 bg-yellow-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                                                <Sparkles size={12} /> Chef's Special
                                            </div>
                                        )}
                                        <div className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold ${item.isVeg ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
                                            }`}>
                                            {item.isVeg ? '🟢 Veg' : '🔴 Non-Veg'}
                                        </div>
                                    </div>
                                    <div className="p-4">
                                        <h3 className="text-lg font-bold text-gray-900 mb-1">{item.name}</h3>
                                        <p className="text-sm text-gray-600 mb-3">{item.description}</p>
                                        <div className="flex items-center justify-between">
                                            <span className="text-xl font-bold text-primary-600">₹{item.price}</span>
                                            <button
                                                onClick={() => addToCart(item)}
                                                className="bg-primary-600 text-white px-4 py-2 rounded-full font-bold hover:bg-primary-700 transition-all flex items-center gap-2"
                                            >
                                                <Plus size={16} /> ADD
                                            </button>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                ))}
            </main>

            <button
                onClick={() => setShowCart(true)}
                className="fixed bottom-6 right-6 bg-primary-600 text-white w-16 h-16 rounded-full shadow-2xl hover:bg-primary-700 transition-all flex items-center justify-center z-40"
            >
                <ShoppingCart size={24} />
                {totalItems > 0 && (
                    <span className="absolute -top-2 -right-2 bg-red-500 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold">
                        {totalItems}
                    </span>
                )}
            </button>

            <AnimatePresence>
                {showCart && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 bg-black/50 z-50"
                            onClick={() => setShowCart(false)}
                        />
                        <motion.div
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: 'tween' }}
                            className="fixed right-0 top-0 bottom-0 w-full md:w-96 bg-white shadow-2xl z-50 flex flex-col"
                        >
                            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
                                <h2 className="text-2xl font-bold text-gray-900">Your Cart</h2>
                                <button
                                    onClick={() => setShowCart(false)}
                                    className="text-gray-500 hover:text-gray-700"
                                >
                                    <X size={24} />
                                </button>
                            </div>

                            <div className="flex-1 overflow-y-auto p-6">
                                {cart.length === 0 ? (
                                    <div className="text-center text-gray-500 py-12">
                                        <ShoppingCart size={48} className="mx-auto mb-4 opacity-50" />
                                        <p>Your cart is empty</p>
                                    </div>
                                ) : (
                                    <div className="space-y-4">
                                        {cart.map(item => (
                                            <div key={item.id} className="bg-gray-50 rounded-xl p-4">
                                                <div className="flex items-start justify-between mb-3">
                                                    <div className="flex-1">
                                                        <h3 className="font-bold text-gray-900">{item.name}</h3>
                                                        <p className="text-sm text-gray-600">₹{item.price}</p>
                                                    </div>
                                                    <span className={`px-2 py-1 rounded-full text-xs font-bold ${item.isVeg ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                                                        }`}>
                                                        {item.isVeg ? 'Veg' : 'Non-Veg'}
                                                    </span>
                                                </div>
                                                <div className="flex items-center justify-between">
                                                    <div className="flex items-center gap-3 bg-white rounded-full px-2 py-1">
                                                        <button
                                                            onClick={() => updateQuantity(item.id, -1)}
                                                            className="text-primary-600 hover:text-primary-700"
                                                        >
                                                            <Minus size={16} />
                                                        </button>
                                                        <span className="font-bold text-gray-900 w-8 text-center">{item.quantity}</span>
                                                        <button
                                                            onClick={() => updateQuantity(item.id, 1)}
                                                            className="text-primary-600 hover:text-primary-700"
                                                        >
                                                            <Plus size={16} />
                                                        </button>
                                                    </div>
                                                    <span className="font-bold text-gray-900">₹{item.price * item.quantity}</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {cart.length > 0 && (
                                <div className="p-6 border-t border-gray-200 bg-gray-50">
                                    <div className="flex items-center justify-between mb-4">
                                        <span className="text-lg font-bold text-gray-900">Total</span>
                                        <span className="text-2xl font-bold text-primary-600">₹{totalPrice}</span>
                                    </div>
                                    <button
                                        onClick={clearCart}
                                        className="w-full bg-gray-200 text-gray-700 px-6 py-3 rounded-full font-bold hover:bg-gray-300 transition-all mb-3"
                                    >
                                        Clear Cart
                                    </button>
                                    <div className="text-center text-sm text-gray-500">
                                        This is a demo. No payment required.
                                    </div>
                                </div>
                            )}
                        </motion.div>
                    </>
                )}
            </AnimatePresence>

            <footer className="bg-gray-900 text-white py-6 mt-12">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <p className="text-sm">Powered by <span className="font-bold text-primary-400">Apna Menu</span></p>
                </div>
            </footer>
        </div>
    );
};

export default DemoMenuPage;
