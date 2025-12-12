import React from 'react';
import { Clock, ChefHat, CheckCircle, XCircle } from 'lucide-react';
import { Order } from '../../types';

interface LiveOrderProps {
    orders: Order[];
    onStatusChange: (id: string, status: Order['status']) => void;
    onDelete: (id: string) => void;
}

export const LiveOrder: React.FC<LiveOrderProps> = ({ orders, onStatusChange, onDelete }) => {
    const pending = orders.filter(o => o.status === 'pending');
    const preparing = orders.filter(o => o.status === 'preparing');
    const ready = orders.filter(o => o.status === 'ready');

    return (
        <div className="max-w-full mx-auto h-full flex flex-col">
            <div className="flex justify-between items-center mb-6 flex-shrink-0">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Live Orders (KOT)</h1>
                    <p className="text-gray-500 text-sm">Manage incoming orders from tables instantly.</p>
                </div>
                <div className="flex gap-3">
                    <button className="bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-gray-50">
                        <Clock size={16} /> Order History
                    </button>
                </div>
            </div>

            <div className="flex gap-6 overflow-x-auto pb-4 flex-1 min-h-0">
                <KanbanColumn title="New Orders" count={pending.length} color="bg-orange-500" orders={pending} onStatusChange={onStatusChange} onDelete={onDelete} />
                <KanbanColumn title="Preparing" count={preparing.length} color="bg-blue-500" orders={preparing} onStatusChange={onStatusChange} onDelete={onDelete} />
                <KanbanColumn title="Ready to Serve" count={ready.length} color="bg-green-500" orders={ready} onStatusChange={onStatusChange} onDelete={onDelete} />
            </div>
        </div>
    );
};

const KanbanColumn = ({ title, count, color, orders, onStatusChange, onDelete }: any) => (
    <div className="flex-1 min-w-[320px] max-w-[400px] bg-gray-100/50 rounded-2xl p-4 flex flex-col h-full">
        <div className="flex items-center gap-2 mb-4 flex-shrink-0">
            <div className={`w-3 h-3 ${color} rounded-full`}></div>
            <h3 className="font-bold text-gray-700">{title} ({count})</h3>
        </div>
        <div className="space-y-3 overflow-y-auto flex-1 pr-2 custom-scrollbar">
            {orders.length === 0 ? (
                <div className="h-32 flex flex-col items-center justify-center text-gray-400 border-2 border-dashed border-gray-200 rounded-xl">
                    <ChefHat size={24} className="mb-2 opacity-50" />
                    <span className="text-sm">No orders</span>
                </div>
            ) : (
                orders.map((order: Order) => (
                    <OrderCard key={order.id} order={order} onStatusChange={onStatusChange} onDelete={onDelete} />
                ))
            )}
        </div>
    </div>
);

interface OrderCardProps {
    order: Order;
    onStatusChange: (id: string, status: Order['status']) => void;
    onDelete: (id: string) => void;
}

const OrderCard: React.FC<OrderCardProps> = ({ order, onStatusChange, onDelete }) => (
    <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-all animate-in fade-in slide-in-from-bottom-4 duration-300">
        <div className="flex justify-between items-start mb-3">
            <div>
                <span className="font-bold text-gray-900 text-lg">{order.table}</span>
                <span className="text-xs text-gray-500 block mt-0.5">{order.id}</span>
            </div>
            <span className="text-xs font-medium bg-gray-50 text-gray-600 px-2 py-1 rounded-md border border-gray-100 flex items-center gap-1">
                <Clock size={10} /> {order.time}
            </span>
        </div>
        <div className="space-y-2 mb-4 border-b border-gray-100 pb-3">
            {order.items.map((item, i) => (
                <div key={i} className="text-sm text-gray-700 flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-primary-400 rounded-full"></div> {item}
                </div>
            ))}
        </div>
        <div className="flex justify-between items-center pt-1">
            <span className="font-bold text-gray-900">₹{order.total}</span>
            <div className="flex gap-2">
                {order.status === 'pending' && (
                    <>
                        <button onClick={() => onDelete(order.id)} className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors" title="Reject"><XCircle size={18} /></button>
                        <button onClick={() => onStatusChange(order.id, 'preparing')} className="px-4 py-2 bg-primary-600 text-white text-xs font-bold rounded-lg hover:bg-primary-700 shadow-sm shadow-primary-200 transition-all hover:scale-105">Accept</button>
                    </>
                )}
                {order.status === 'preparing' && (
                    <button onClick={() => onStatusChange(order.id, 'ready')} className="px-4 py-2 bg-blue-600 text-white text-xs font-bold rounded-lg hover:bg-blue-700 w-full shadow-sm shadow-blue-200 transition-all">Mark Ready</button>
                )}
                {order.status === 'ready' && (
                    <button onClick={() => onStatusChange(order.id, 'completed')} className="px-4 py-2 bg-green-600 text-white text-xs font-bold rounded-lg hover:bg-green-700 w-full shadow-sm shadow-green-200 transition-all flex items-center justify-center gap-2"><CheckCircle size={14} /> Served</button>
                )}
            </div>
        </div>
    </div>
);
