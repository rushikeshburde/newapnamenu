import React, { useState, useEffect } from 'react';
import { ShoppingBag, TrendingUp, Menu, Settings as SettingsIcon, LogOut, QrCode, ChefHat, Eye, Users } from 'lucide-react';
import { MenuItem, Order, Customer, Notification } from './types';
import { useAuth } from '../contexts/AuthContext';
import { db } from '../lib/firebase'; // Updated import
import { collection, query, where, getDocs } from 'firebase/firestore'; // Updated import

// Modular Component Imports
import { TableManager } from './dashboard/TableManager/TableManager';
import { QRBuilder } from './dashboard/QRBuilder/QRBuilder';
import { Overview } from './dashboard/Overview/Overview';
import { LiveOrder } from './dashboard/LiveOrder/LiveOrder';
import { MenuManager } from './dashboard/MenuManager/MenuManager';
import { Customer as Customers } from './dashboard/Customer/Customer';
import { Settings } from './dashboard/Settings/Settings';

// --- Props Interface ---
interface DashboardProps {
    onBack: () => void;
    orders: Order[];
    menuItems: MenuItem[];
    customers: Customer[];
    notifications: Notification[];
    onUpdateOrderStatus: (id: string, status: Order['status']) => void;
    onDeleteOrder: (id: string) => void;
    onUpdateMenuItem: (item: MenuItem) => void;
    onDeleteMenuItem: (id: string) => void;
    onSimulateScan: () => void;
    onDismissNotification: (id: string) => void;
    restaurantId: string | null;
}

export const Dashboard: React.FC<DashboardProps> = ({
    onBack,
    orders,
    menuItems,
    customers,
    onUpdateOrderStatus,
    onDeleteOrder,
    onUpdateMenuItem,
    onDeleteMenuItem,
    onSimulateScan,
    notifications,
    onDismissNotification,
    restaurantId
}) => {
    const { currentUser, signOut } = useAuth();
    const [activeTab, setActiveTab] = useState('overview');
    const [restaurantName, setRestaurantName] = useState<string>('');
    const [qrCount, setQrCount] = useState(0);

    useEffect(() => {
        if (currentUser) {
            const fetchProfile = async () => {
                try {
                    const restaurantsRef = collection(db, 'restaurants');
                    const q = query(restaurantsRef, where('owner_id', '==', currentUser.uid));
                    const snapshot = await getDocs(q);

                    if (!snapshot.empty) {
                        const data = snapshot.docs[0].data();
                        setRestaurantName(data.name);
                    }
                } catch (err) {
                    console.warn("Firestore fetch failed", err);
                }
            };
            fetchProfile();
        }
    }, [currentUser]);

    const handleSignOut = async () => {
        try {
            await signOut();
            onBack();
        } catch (error) {
            console.error("Error signing out:", error);
        }
    };

    const handleQRCountChange = (increment: number) => {
        setQrCount(prev => prev + increment);
    };

    const renderContent = () => {
        switch (activeTab) {
            case 'overview':
                return <Overview orders={orders} menuItems={menuItems} restaurantName={restaurantName} />;
            case 'orders':
                return <LiveOrder orders={orders} onStatusChange={onUpdateOrderStatus} onDelete={onDeleteOrder} />;
            case 'menu':
                return <MenuManager
                    items={menuItems}
                    onToggleStock={(id: number | string) => {
                        // Ensure ID type match
                        // eslint-disable-next-line eqeqeq
                        const item = menuItems.find(i => i.id == id);
                        if (item) onUpdateMenuItem({ ...item, stock: !item.stock });
                    }}
                    onDelete={onDeleteMenuItem}
                    onSave={onUpdateMenuItem}
                />;
            case 'customers':
                return <Customers customers={customers} />;
            case 'qrcode':
                return <QRBuilder onSimulateScan={onSimulateScan} onQRCountChange={handleQRCountChange} />;
            case 'tables':
                return <TableManager restaurantId={restaurantId || ''} />;
            case 'settings':
                return <Settings restaurantId={restaurantId} />;
            default:
                return <Overview orders={orders} menuItems={menuItems} restaurantName={restaurantName} />;
        }
    };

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
                        <span className="text-[10px] uppercase tracking-widest text-gray-400 font-semibold">Partner</span>
                    </div>
                </div>

                <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto custom-scrollbar">
                    <p className="px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Main Menu</p>
                    <NavItem icon={<TrendingUp size={18} />} label="Overview" active={activeTab === 'overview'} onClick={() => setActiveTab('overview')} />
                    <NavItem icon={<ShoppingBag size={18} />} label="Live Orders" active={activeTab === 'orders'} onClick={() => setActiveTab('orders')} badge={orders.filter(o => o.status !== 'completed').length.toString()} />
                    <NavItem icon={<Menu size={18} />} label="Menu Manager" active={activeTab === 'menu'} onClick={() => setActiveTab('menu')} />
                    <NavItem icon={<Users size={18} />} label="Customers" active={activeTab === 'customers'} onClick={() => setActiveTab('customers')} />

                    <p className="px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 mt-6">Configuration</p>
                    <NavItem icon={<QrCode size={18} />} label="QR Builder" active={activeTab === 'qrcode'} onClick={() => setActiveTab('qrcode')} />
                    <NavItem icon={<ChefHat size={18} />} label="Table Manager" active={activeTab === 'tables'} onClick={() => setActiveTab('tables')} badge={qrCount > 0 ? qrCount.toString() : undefined} />
                    <NavItem icon={<SettingsIcon size={18} />} label="Settings" active={activeTab === 'settings'} onClick={() => setActiveTab('settings')} />
                </nav>

                <div className="p-4 border-t border-gray-100">
                    <button onClick={handleSignOut} className="flex items-center gap-3 px-4 py-3 w-full text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all group font-medium text-sm">
                        <LogOut size={18} className="group-hover:translate-x-1 transition-transform" />
                        <span>Sign Out</span>
                    </button>
                    <div className="mt-4 px-4 text-xs text-gray-400 text-center">
                        <p>v2.4.0 • <a href="#" className="hover:text-primary-600">Support</a></p>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col h-full overflow-hidden relative">
                {/* Top Bar */}
                <header className="h-20 bg-white border-b border-gray-200 flex justify-between items-center px-6 lg:px-8 z-10 flex-shrink-0">
                    <div className="md:hidden font-bold text-lg text-gray-900">Apna Menu</div>
                    <div className="hidden md:block">
                        <h2 className="text-lg font-bold text-gray-900 capitalize">{activeTab.replace('-', ' ')}</h2>
                    </div>
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => setActiveTab('orders')}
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
                    {renderContent()}
                </div>
            </main>
        </div>
    );
};

const NavItem = ({ icon, label, active, onClick, badge }: any) => (
    <div
        onClick={onClick}
        className={`flex items-center justify-between px-4 py-2.5 rounded-lg font-medium text-sm cursor-pointer transition-all duration-200 ${active
            ? 'bg-primary-50 text-primary-700 shadow-sm ring-1 ring-primary-100'
            : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
            }`}
    >
        <div className="flex items-center gap-3">
            {icon}
            <span>{label}</span>
        </div>
        {badge && parseInt(badge) > 0 && (
            <span className="bg-primary-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-md min-w-[1.25rem] text-center">{badge}</span>
        )}
    </div>
);
