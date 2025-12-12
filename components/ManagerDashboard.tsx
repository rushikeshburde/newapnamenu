import React, { useState, useEffect } from 'react';
import { ShoppingBag, LogOut, Eye, Clock, ChefHat } from 'lucide-react';
import { Order } from './types';
import { useAuth } from '../contexts/AuthContext';
import { db } from '../lib/firebase';
import { doc, getDoc } from 'firebase/firestore';
import { LiveOrder } from './dashboard/LiveOrder/LiveOrder';

interface ManagerDashboardProps {
    onBack: () => void;
    orders: Order[];
    onUpdateOrderStatus: (id: string, status: Order['status']) => void;
    onDeleteOrder: (id: string) => void;
    onSimulateScan: () => void;
}

export const ManagerDashboard: React.FC<ManagerDashboardProps> = ({
    onBack,
    orders,
    onUpdateOrderStatus,
    onDeleteOrder,
    onSimulateScan
}) => {
    const [restaurantName, setRestaurantName] = useState<string>('');

    useEffect(() => {
        const fetchProfile = async () => {
            // Managers are authenticated via session, not Firebase auth context
            const managerRestaurantId = sessionStorage.getItem('managerRestaurantId');
            if (managerRestaurantId) {
                try {
                    const docRef = doc(db, 'restaurants', managerRestaurantId);
                    const docSnap = await getDoc(docRef);

                    if (docSnap.exists()) {
                        setRestaurantName(docSnap.data().name);
                    }
                } catch (err) {
                    console.warn("Firestore fetch failed", err);
                }
            }
        };
        fetchProfile();
    }, []);

    // Check manager authentication on mount
    useEffect(() => {
        const isManagerAuth = sessionStorage.getItem('managerAuth');
        if (!isManagerAuth) {
            // Redirect back if not authenticated
            onBack();
        }
    }, [onBack]);

    const handleSignOut = () => {
        // Clear manager session
        sessionStorage.removeItem('managerAuth');
        sessionStorage.removeItem('managerUsername');
        onBack();
    };

    const activeOrdersCount = orders.filter(o => o.status !== 'completed').length;

    return (
        <div className="flex h-screen bg-gray-50 font-sans text-gray-900 overflow-hidden">
            {/* Sidebar */}
            <aside className="w-64 bg-white border-r border-gray-200 flex flex-col z-20 shadow-sm relative">
                <div className="p-6 flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center shadow-lg shadow-primary-200">
                        <ChefHat className="text-white" size={24} />
                    </div>
                    <div>
                        <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-700 to-primary-900 tracking-tight">Apna Menu</h1>
                        <span className="text-[10px] uppercase tracking-widest text-gray-400 font-semibold">Manager</span>
                    </div>
                </div>

                <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto custom-scrollbar">
                    <p className="px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Order Management</p>
                    <div className="flex items-center justify-between px-4 py-2.5 rounded-lg font-medium text-sm bg-primary-50 text-primary-700 shadow-sm ring-1 ring-primary-100">
                        <div className="flex items-center gap-3">
                            <ShoppingBag size={18} />
                            <span>Live Orders</span>
                        </div>
                        {activeOrdersCount > 0 && (
                            <span className="bg-primary-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-md min-w-[1.25rem] text-center">{activeOrdersCount}</span>
                        )}
                    </div>
                </nav>

                <div className="p-4 border-t border-gray-100">
                    <button onClick={handleSignOut} className="flex items-center gap-3 px-4 py-3 w-full text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all group font-medium text-sm">
                        <LogOut size={18} className="group-hover:translate-x-1 transition-transform" />
                        <span>Sign Out</span>
                    </button>
                    <div className="mt-4 px-4 text-xs text-gray-400 text-center">
                        <p>Manager Portal v1.0</p>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col h-full overflow-hidden relative">
                {/* Top Bar */}
                <header className="h-20 bg-white border-b border-gray-200 flex justify-between items-center px-6 lg:px-8 z-10 flex-shrink-0">
                    <div>
                        <h2 className="text-lg font-bold text-gray-900">Orders</h2>
                        <p className="text-xs text-gray-500">
                            {restaurantName ? `${restaurantName} - Manager View` : 'Manager View'}
                        </p>
                    </div>
                    <div className="flex items-center gap-4">
                        <button
                            className="p-2 text-gray-400 hover:text-gray-600 transition-colors relative"
                        >
                            <ShoppingBag size={20} />
                            {orders.filter(o => o.status === 'pending').length > 0 && (
                                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white animate-pulse"></span>
                            )}
                        </button>
                        <button onClick={onSimulateScan} className="flex items-center gap-2 px-4 py-2 bg-primary-50 text-primary-600 rounded-lg text-sm font-medium hover:bg-primary-100 transition-colors">
                            <Eye size={16} /> View Customer Menu
                        </button>
                    </div>
                </header>

                {/* Scrollable Content Area */}
                <div className="flex-1 overflow-y-auto bg-slate-50 p-4 md:p-8">
                    <LiveOrder
                        orders={orders}
                        onStatusChange={onUpdateOrderStatus}
                        onDelete={onDeleteOrder}
                    />
                </div>
            </main>
        </div>
    );
};
