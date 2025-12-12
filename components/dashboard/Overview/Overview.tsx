import React, { useState, useMemo } from 'react';
import { ResponsiveContainer, AreaChart, Area, CartesianGrid, XAxis, YAxis, Tooltip } from 'recharts';
import { DollarSign, ShoppingBag, ChefHat, Eye, TrendingUp, Calendar, X } from 'lucide-react';
import { Order, MenuItem } from '../../types';

interface OverviewProps {
    orders: Order[];
    menuItems: MenuItem[];
    restaurantName?: string;
}

export const Overview: React.FC<OverviewProps> = ({ orders, menuItems, restaurantName }) => {
    const [filterType, setFilterType] = useState('7days');
    const [customRange, setCustomRange] = useState({
        start: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        end: new Date().toISOString().split('T')[0]
    });

    // Calculate dynamic data based on filter
    const { chartData, periodTotal, periodLabel } = useMemo(() => {
        let data = [];
        let total = 0;
        let label = '';

        if (filterType === '7days') {
            label = 'Income over the last 7 days';
            const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
            data = days.map(day => {
                const sales = Math.floor(Math.random() * 5000) + 2000;
                total += sales;
                return { name: day, sales };
            });
        } else if (filterType === '30days') {
            label = 'Income over the last 30 days';
            for (let i = 29; i >= 0; i--) {
                const d = new Date();
                d.setDate(d.getDate() - i);
                const sales = Math.floor(Math.random() * 4000) + 1500;
                total += sales;
                data.push({
                    name: d.getDate().toString(),
                    sales
                });
            }
        } else if (filterType === 'custom') {
            const start = new Date(customRange.start);
            const end = new Date(customRange.end);
            label = `Income from ${start.toLocaleDateString()} to ${end.toLocaleDateString()}`;

            // Generate distinct days between start and end
            const diffTime = Math.abs(end.getTime() - start.getTime());
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;

            // Limit to reasonable number of data points for display
            const step = diffDays > 31 ? Math.ceil(diffDays / 30) : 1;

            for (let i = 0; i < diffDays; i += step) {
                const d = new Date(start);
                d.setDate(d.getDate() + i);
                const sales = Math.floor(Math.random() * 5000) + 1000;
                total += sales * (step); // Rough approximation for skipped days if any
                data.push({
                    name: d.toLocaleDateString('default', { day: 'numeric', month: 'short' }),
                    sales
                });
            }
        }

        return { chartData: data, periodTotal: total, periodLabel: label };
    }, [filterType, customRange]);

    // Global stats
    const globalRevenue = orders.reduce((acc, curr) => acc + curr.total, 12450);
    const totalOrders = 48 + orders.length;
    const activeOrders = orders.filter(o => o.status !== 'completed').length;

    return (
        <div className="space-y-6 max-w-7xl mx-auto">
            <div className="mb-2">
                <h1 className="text-2xl font-bold text-gray-900">
                    {restaurantName ? `Welcome back, ${restaurantName}` : 'Business Overview'}
                </h1>
                <p className="text-gray-500 text-sm mt-1">Here's what's happening in your restaurant.</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
                <StatCard
                    title="Total Revenue"
                    value={`₹${globalRevenue.toLocaleString()}`}
                    trend="+12.5%"
                    positive={true}
                    icon={<DollarSign size={20} className="text-emerald-600" />}
                    bg="bg-emerald-50"
                />
                <StatCard
                    title="Total Orders"
                    value={totalOrders.toString()}
                    trend="+8.2%"
                    positive={true}
                    icon={<ShoppingBag size={20} className="text-blue-600" />}
                    bg="bg-blue-50"
                />
                <StatCard
                    title="Active Orders"
                    value={activeOrders.toString()}
                    trend="Processing"
                    positive={true}
                    icon={<ChefHat size={20} className="text-orange-600" />}
                    bg="bg-orange-50"
                />
                <StatCard
                    title="Menu Views"
                    value="1,242"
                    trend="+24%"
                    positive={true}
                    icon={<Eye size={20} className="text-purple-600" />}
                    bg="bg-purple-50"
                />
            </div>

            {/* Charts Area */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main Revenue Chart */}
                <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm lg:col-span-2">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                        <div>
                            <h3 className="text-lg font-bold text-gray-900">Revenue Analytics</h3>
                            <p className="text-xs text-gray-500">{periodLabel}</p>
                            <p className="text-lg font-bold text-primary-700 mt-1">
                                Total: ₹{periodTotal.toLocaleString()}
                            </p>
                        </div>
                        <div className="flex items-center gap-2">
                            {filterType === 'custom' && (
                                <div className="flex items-center gap-2 animate-in fade-in slide-in-from-right-4 duration-300">
                                    <div className="relative">
                                        <input
                                            type="date"
                                            value={customRange.start}
                                            onChange={(e) => setCustomRange({ ...customRange, start: e.target.value })}
                                            className="bg-white border border-gray-200 text-gray-700 text-xs rounded-lg p-2 outline-none focus:ring-2 focus:ring-primary-100 pl-8 w-32 shadow-sm"
                                        />
                                        <span className="absolute left-8 top-1/2 -translate-y-1/2 text-xs text-gray-400 pointer-events-none hidden">From</span>
                                        <Calendar size={14} className="absolute left-2.5 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" />
                                    </div>
                                    <span className="text-gray-400 text-xs font-medium">to</span>
                                    <div className="relative">
                                        <input
                                            type="date"
                                            value={customRange.end}
                                            onChange={(e) => setCustomRange({ ...customRange, end: e.target.value })}
                                            className="bg-white border border-gray-200 text-gray-700 text-xs rounded-lg p-2 outline-none focus:ring-2 focus:ring-primary-100 pl-8 w-32 shadow-sm"
                                        />
                                        <Calendar size={14} className="absolute left-2.5 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" />
                                    </div>
                                </div>
                            )}
                            <select
                                value={filterType}
                                onChange={(e) => setFilterType(e.target.value)}
                                className="bg-white border border-gray-200 text-gray-700 text-sm rounded-lg p-2 outline-none focus:ring-2 focus:ring-primary-100 shadow-sm font-medium cursor-pointer"
                            >
                                <option value="7days">Last 7 Days</option>
                                <option value="30days">Last 30 Days</option>
                                <option value="custom">Custom Range</option>
                            </select>
                        </div>
                    </div>
                    <div className="h-80 w-full min-w-0">
                        {chartData && chartData.length > 0 ? (
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={chartData}>
                                    <defs>
                                        <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.2} />
                                            <stop offset="95%" stopColor="#7c3aed" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} dy={10} />
                                    <YAxis axisLine={false} tickLine={false} tickFormatter={(value) => `₹${value}`} tick={{ fill: '#64748b', fontSize: 12 }} />
                                    <Tooltip
                                        formatter={(value: number) => [`₹${value}`, 'Revenue']}
                                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
                                    />
                                    <Area type="monotone" dataKey="sales" stroke="#7c3aed" strokeWidth={3} fillOpacity={1} fill="url(#colorSales)" />
                                </AreaChart>
                            </ResponsiveContainer>
                        ) : (
                            <div className="h-full flex items-center justify-center text-gray-400 text-sm">
                                No data available for chart
                            </div>
                        )}
                    </div>
                </div>

                {/* Top Items */}
                <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm flex flex-col">
                    <h3 className="text-lg font-bold text-gray-900 mb-6">Trending Items</h3>
                    <div className="space-y-4 flex-1 overflow-y-auto pr-2 custom-scrollbar">
                        {menuItems.sort((a, b) => b.orders - a.orders).slice(0, 5).map((item, i) => (
                            <div key={i} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-xl transition-colors border border-transparent hover:border-gray-100">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center text-lg">
                                        {item.category === 'Beverages' ? '🥤' : item.category === 'Dessert' ? '🍰' : '🥘'}
                                    </div>
                                    <div>
                                        <p className="font-semibold text-sm text-gray-800">{item.name}</p>
                                        <p className="text-xs text-gray-500">{item.orders} orders</p>
                                    </div>
                                </div>
                                <span className="font-bold text-gray-700 text-sm">₹{item.price}</span>
                            </div>
                        ))}
                    </div>
                    <button className="w-full mt-4 py-2 text-sm font-medium text-primary-600 bg-primary-50 rounded-lg hover:bg-primary-100 transition-colors">
                        View Full Menu Report
                    </button>
                </div>
            </div>
        </div>
    );
};

const StatCard = ({ title, value, trend, positive, icon, bg }: any) => (
    <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
        <div className="flex justify-between items-start">
            <div>
                <p className="text-gray-500 text-xs font-medium uppercase tracking-wide">{title}</p>
                <h3 className="text-2xl font-bold text-gray-900 mt-1">{value}</h3>
            </div>
            <div className={`${bg} p-2.5 rounded-xl`}>
                {icon}
            </div>
        </div>
        <p className={`text-xs mt-4 flex items-center gap-1 font-medium ${positive ? 'text-emerald-600' : 'text-red-600'}`}>
            <TrendingUp size={14} /> {trend} from last month
        </p>
    </div>
);
