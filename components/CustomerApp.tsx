

import React, { useState, useEffect } from 'react';
import { ShoppingBag, Plus, Minus, Search, Star, ArrowLeft, ChevronRight, Clock, CheckCircle2, Utensils } from 'lucide-react';
import { MenuItem, Order } from './types';

interface CustomerAppProps {
    tableNumber: string;
    restaurantId: string | null;
    menuItems: MenuItem[];
    onPlaceOrder: (items: { item: MenuItem; count: number }[], total: number) => Promise<void>;
    activeOrder: Order | null;
    onBack: () => void;
}

export const CustomerApp: React.FC<CustomerAppProps> = ({ tableNumber, restaurantId, menuItems, onPlaceOrder, activeOrder, onBack }) => {
    const [view, setView] = useState<'menu' | 'cart' | 'track'>('menu');
    const [cart, setCart] = useState<{ [key: string]: number }>({});
    const [activeCategory, setActiveCategory] = useState('All');
    const [searchTerm, setSearchTerm] = useState('');

    const hasRedirected = React.useRef(false);

    // Automatically switch to track view if there is an active order (only once)
    useEffect(() => {
        if (activeOrder && activeOrder.status !== 'completed' && !hasRedirected.current) {
            setView('track');
            hasRedirected.current = true;
        }
    }, [activeOrder]);

    const handleBack = () => {
        if (view === 'cart' || view === 'track') {
            setView('menu');
        } else {
            onBack();
        }
    };

    const categories = ['All', ...Array.from(new Set(menuItems.map(i => i.category)))];

    const addToCart = (id: string) => {
        setCart(prev => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
    };

    const removeFromCart = (id: string) => {
        setCart(prev => {
            const newCount = (prev[id] || 0) - 1;
            if (newCount <= 0) {
                const { [id]: _, ...rest } = prev;
                return rest;
            }
            return { ...prev, [id]: newCount };
        });
    };

    const cartItemCount = (Object.values(cart) as number[]).reduce((a, b) => a + b, 0);

    const cartTotal = Object.entries(cart).reduce((total: number, [id, count]: [string, number]) => {
        const item = menuItems.find(i => i.id === id);
        return total + (item ? item.price * count : 0);
    }, 0);

    const handlePlaceOrder = async () => {
        const orderItems = Object.entries(cart).map(([id, count]) => ({
            item: menuItems.find(i => i.id === id)!,
            count
        }));

        await onPlaceOrder(orderItems, cartTotal);
        setCart({});
        setView('track');
    };

    const filteredItems = menuItems.filter(item => {
        const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
        // Default stock to true if undefined
        const inStock = item.stock !== false;
        return matchesSearch && matchesCategory && inStock;
    });

    if (view === 'track' && activeOrder) {
        return (
            <div className="min-h-screen bg-gray-50 flex flex-col relative overflow-hidden">
                <div className="bg-white p-4 shadow-sm z-10 flex items-center gap-3">
                    <button onClick={handleBack} className="p-2 -ml-2 hover:bg-gray-100 rounded-full">
                        <ArrowLeft size={24} />
                    </button>
                    <div>
                        <h1 className="text-xl font-bold text-gray-900">Order Status</h1>
                        <p className="text-sm text-gray-500">Order ID: {activeOrder.id}</p>
                    </div>
                </div>

                <div className="flex-1 p-6 flex flex-col items-center justify-center text-center">
                    <div className="mb-8 relative">
                        {/* Status Pulse */}
                        <div className={`w-40 h-40 rounded-full flex items-center justify-center mb-6 transition-colors duration-500 ${activeOrder.status === 'pending' ? 'bg-orange-100 text-orange-600' :
                            activeOrder.status === 'preparing' ? 'bg-blue-100 text-blue-600' :
                                'bg-green-100 text-green-600'
                            }`}>
                            {activeOrder.status === 'pending' && <Clock size={64} className="animate-pulse" />}
                            {activeOrder.status === 'preparing' && <Utensils size={64} className="animate-bounce" />}
                            {activeOrder.status === 'ready' && <CheckCircle2 size={64} />}
                        </div>

                        <h2 className="text-2xl font-bold text-gray-900 capitalize mb-2">
                            {activeOrder.status === 'pending' && 'Order Sent!'}
                            {activeOrder.status === 'preparing' && 'Cooking...'}
                            {activeOrder.status === 'ready' && 'Ready to Serve!'}
                        </h2>
                        <p className="text-gray-500 max-w-xs mx-auto">
                            {activeOrder.status === 'pending' && 'The kitchen has received your order and will start shortly.'}
                            {activeOrder.status === 'preparing' && 'Your food is being prepared with love by our chefs.'}
                            {activeOrder.status === 'ready' && 'Your food is ready! It will be served to your table momentarily.'}
                        </p>
                    </div>

                    <div className="w-full max-w-sm bg-white rounded-xl p-4 shadow-sm border border-gray-200 text-left">
                        <h3 className="font-bold text-gray-900 mb-3 pb-3 border-b border-gray-100">Order Summary</h3>
                        <div className="space-y-2">
                            {activeOrder.items.map((item, i) => (
                                <div key={i} className="text-sm text-gray-600 flex justify-between">
                                    <span>{item}</span>
                                </div>
                            ))}
                        </div>
                        <div className="mt-4 pt-3 border-t border-gray-100 flex justify-between font-bold text-gray-900">
                            <span>Total</span>
                            <span>₹{activeOrder.total}</span>
                        </div>
                    </div>
                </div>

                {
                    activeOrder.status === 'ready' && (
                        <div className="p-4">
                            <button onClick={() => setView('menu')} className="w-full bg-primary-600 text-white py-4 rounded-xl font-bold shadow-lg shadow-primary-200">
                                Order More Items
                            </button>
                        </div>
                    )
                }
            </div >
        );
    }

    if (view === 'cart') {
        return (
            <div className="min-h-screen bg-white flex flex-col">
                <div className="p-4 border-b border-gray-100 flex items-center gap-4 sticky top-0 bg-white z-10">
                    <button onClick={handleBack} className="p-2 hover:bg-gray-100 rounded-full">
                        <ArrowLeft size={24} />
                    </button>
                    <h1 className="text-xl font-bold">Your Cart</h1>
                </div>

                <div className="flex-1 p-4 overflow-y-auto">
                    {Object.keys(cart).length === 0 ? (
                        <div className="h-full flex flex-col items-center justify-center text-gray-400">
                            <ShoppingBag size={48} className="mb-4 opacity-20" />
                            <p>Your cart is empty</p>
                            <button onClick={() => setView('menu')} className="mt-4 text-primary-600 font-bold text-sm">Browse Menu</button>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {Object.entries(cart).map(([id, count]: [string, number]) => {
                                const item = menuItems.find(i => i.id === id);
                                if (!item) return null;
                                return (
                                    <div key={id} className="flex items-center justify-between py-2">
                                        <div>
                                            <h4 className="font-bold text-gray-900">{item.name}</h4>
                                            <p className="text-primary-600 text-sm font-bold">₹{item.price * count}</p>
                                        </div>
                                        <div className="flex items-center gap-3 bg-gray-100 rounded-lg p-1">
                                            <button onClick={() => removeFromCart(item.id)} className="w-8 h-8 bg-white rounded-md shadow-sm flex items-center justify-center text-gray-600"><Minus size={16} /></button>
                                            <span className="font-bold w-4 text-center">{count}</span>
                                            <button onClick={() => addToCart(item.id)} className="w-8 h-8 bg-primary-600 text-white rounded-md shadow-sm flex items-center justify-center"><Plus size={16} /></button>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>

                <div className="p-4 bg-gray-50 border-t border-gray-200">
                    <div className="flex justify-between items-center mb-4">
                        <span className="text-gray-500">Total</span>
                        <span className="text-2xl font-bold text-gray-900">₹{cartTotal}</span>
                    </div>
                    <button
                        disabled={cartItemCount === 0}
                        onClick={handlePlaceOrder}
                        className="w-full bg-black text-white py-4 rounded-xl font-bold text-lg shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2"
                    >
                        Place Order <ChevronRight size={20} />
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
            {/* Header */}
            <header className="bg-white px-4 pt-4 pb-2 sticky top-0 z-20 shadow-sm">
                <div className="flex justify-between items-center mb-4">
                    <div className="flex items-center gap-3">
                        <button onClick={handleBack} className="p-2 -ml-2 text-gray-400 hover:text-gray-900">
                            <ArrowLeft size={20} />
                        </button>
                        <div>
                            <h2 className="font-bold text-gray-900 text-lg leading-none">Apna Menu</h2>
                            <p className="text-xs text-gray-500 mt-1">Table {tableNumber}</p>
                        </div>
                    </div>
                    <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                        <Search size={20} className="text-gray-600" />
                    </div>
                </div>

                {/* Categories */}
                <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={`px-5 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all ${activeCategory === cat
                                ? 'bg-black text-white shadow-md'
                                : 'bg-white border border-gray-200 text-gray-600'
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </header>

            {/* Menu List */}
            <div className="flex-1 p-4 space-y-4 pb-24 overflow-y-auto">
                {filteredItems.map((item) => (
                    <div key={item.id} className="bg-white p-3 rounded-2xl shadow-sm border border-gray-100 flex gap-4">
                        <div className="w-24 h-24 bg-gray-100 rounded-xl flex-shrink-0 overflow-hidden relative">
                            {item.image ? (
                                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center bg-primary-50 text-2xl">
                                    {item.category === 'Beverages' ? '🥤' : item.category === 'Dessert' ? '🍰' : '🥘'}
                                </div>
                            )}
                        </div>
                        <div className="flex-1 flex flex-col justify-between py-1">
                            <div>
                                <div className="flex justify-between items-start">
                                    <h4 className="font-bold text-gray-900 leading-tight mb-1">{item.name}</h4>
                                </div>
                                <p className="text-xs text-gray-500 line-clamp-2">{item.category}</p>
                            </div>
                            <div className="flex justify-between items-center mt-2">
                                <span className="font-bold text-gray-900">₹{item.price}</span>
                                {cart[item.id] ? (
                                    <div className="flex items-center gap-2 bg-black text-white rounded-lg px-2 py-1 h-8">
                                        <button onClick={() => removeFromCart(item.id)}><Minus size={12} /></button>
                                        <span className="text-sm font-bold">{cart[item.id]}</span>
                                        <button onClick={() => addToCart(item.id)}><Plus size={12} /></button>
                                    </div>
                                ) : (
                                    <button
                                        onClick={() => addToCart(item.id)}
                                        className="w-8 h-8 bg-primary-50 text-primary-600 rounded-full flex items-center justify-center hover:bg-primary-600 hover:text-white transition-colors"
                                    >
                                        <Plus size={16} />
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
                {filteredItems.length === 0 && (
                    <div className="text-center py-12 text-gray-500">
                        No items found in this category.
                    </div>
                )}
            </div>

            {/* Floating Cart Button */}
            {cartItemCount > 0 && (
                <div className="fixed bottom-4 left-4 right-4 z-30">
                    <button
                        onClick={() => setView('cart')}
                        className="w-full bg-black text-white h-16 rounded-2xl shadow-2xl flex justify-between items-center px-6 transform active:scale-95 transition-all"
                    >
                        <div className="flex items-center gap-3">
                            <div className="bg-white/20 backdrop-blur-sm rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">{cartItemCount}</div>
                            <div className="flex flex-col items-start">
                                <span className="text-xs text-gray-400">Total</span>
                                <span className="text-base font-bold">₹{cartTotal}</span>
                            </div>
                        </div>
                        <div className="flex items-center gap-2 font-bold text-sm">
                            View Cart <ChevronRight size={18} />
                        </div>
                    </button>
                </div>
            )}
        </div>
    );
};
