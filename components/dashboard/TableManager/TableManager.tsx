import React, { useState, useEffect } from 'react';
import { QrCode, CheckCircle, Clock, Users, DollarSign, MoreVertical, Edit, Download, X } from 'lucide-react';
import { tableService, DbTable } from '../../../services/tableService';

interface TableManagerProps {
    restaurantId: string | null;
}

interface Toast {
    id: number;
    message: string;
    type: 'success' | 'info' | 'warning';
}

export const TableManager: React.FC<TableManagerProps> = ({ restaurantId }) => {
    const [selectedTable, setSelectedTable] = useState<string | null>(null); // Changed to string
    const [toasts, setToasts] = useState<Toast[]>([]);
    const [tables, setTables] = useState<DbTable[]>([]); // Using imported DbTable type
    const [isLoading, setIsLoading] = useState(false);

    // Fetch tables from DB
    useEffect(() => {
        if (restaurantId) {
            loadTables();
        }
    }, [restaurantId]);

    const loadTables = async () => {
        if (!restaurantId) return;
        setIsLoading(true);
        try {
            const data = await tableService.fetchTables(restaurantId);
            setTables(data);
        } catch (error) {
            console.error("Failed to load tables", error);
            showToast("Failed to load tables", "warning");
        } finally {
            setIsLoading(false);
        }
    };

    const showToast = (message: string, type: 'success' | 'info' | 'warning' = 'success') => {
        const id = Date.now();
        setToasts(prev => [...prev, { id, message, type }]);
        setTimeout(() => {
            setToasts(prev => prev.filter(t => t.id !== id));
        }, 3000);
    };

    const availableCount = tables.filter(t => t.status === 'available').length;
    const occupiedCount = tables.filter(t => t.status === 'occupied').length;
    // Revenue logic would need order integration, keeping simple for now
    const totalRevenue = 0;

    const selectedTableData = selectedTable ? tables.find(t => t.id === selectedTable) : null;

    // Handler functions
    const handleMarkAsAvailable = async (tableId: string) => {
        if (!restaurantId) return;
        try {
            await tableService.updateTableStatus(restaurantId, tableId, 'available');
            setTables(prev => prev.map(t => t.id === tableId ? { ...t, status: 'available', guests: null } : t));
            showToast(`Table marked as available`, 'success');
        } catch (e) {
            showToast("Failed to update status", "warning");
        }
    };

    const handleMarkAsOccupied = async (tableId: string) => {
        if (!restaurantId) return;
        const guestCount = Math.floor(Math.random() * 6) + 1; // Input for guests could be added to UI
        try {
            await tableService.updateTableStatus(restaurantId, tableId, 'occupied', guestCount);
            setTables(prev => prev.map(t => t.id === tableId ? { ...t, status: 'occupied', guests: guestCount } : t));
            showToast(`Table marked as occupied with ${guestCount} guests`, 'info');
        } catch (e) {
            showToast("Failed to update status", "warning");
        }
    };

    const handleDownloadQR = (tableNumber: number) => {
        showToast(`Go to QR Builder and set table number to ${tableNumber}, then download`, 'info');
    };

    // Edit table handler removed per requirement to simplify, or updated if kept
    const handleEditTable = async (tableId: string) => {
        // Logic to edit table number if needed, currently not in basic service
        showToast("Edit feature coming soon", "info");
    };

    const handleViewOrderDetails = (tableId: string) => {
        const table = tables.find(t => t.id === tableId);
        if (table) {
            showToast(`Viewing order details for Table ${table.number} - Check Live Orders tab`, 'info');
        }
    };

    return (
        <div className="max-w-7xl mx-auto">
            {/* Toast Notifications */}
            <div className="fixed top-4 right-4 z-50 space-y-2">
                {toasts.map((toast) => (
                    <div
                        key={toast.id}
                        className={`flex items-center gap-3 px-4 py-3 rounded-lg shadow-lg border animate-in slide-in-from-top-2 fade-in duration-300 ${toast.type === 'success' ? 'bg-green-50 border-green-200 text-green-800' :
                            toast.type === 'warning' ? 'bg-orange-50 border-orange-200 text-orange-800' :
                                'bg-blue-50 border-blue-200 text-blue-800'
                            }`}
                    >
                        {toast.type === 'success' && <CheckCircle size={18} />}
                        {toast.type === 'info' && <Clock size={18} />}
                        {toast.type === 'warning' && <Clock size={18} />}
                        <span className="text-sm font-medium">{toast.message}</span>
                        <button
                            onClick={() => setToasts(prev => prev.filter(t => t.id !== toast.id))}
                            className="ml-2 hover:opacity-70"
                        >
                            <X size={14} />
                        </button>
                    </div>
                ))}
            </div>

            <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-900">Table Manager</h1>
                <p className="text-gray-500 text-sm">Manage your restaurant tables and monitor real-time status.</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-gray-500 text-xs font-medium uppercase tracking-wide">Total Tables</p>
                            <h3 className="text-2xl font-bold text-gray-900 mt-1">{tables.length}</h3>
                        </div>
                        <div className="bg-primary-50 p-2.5 rounded-xl">
                            <QrCode size={20} className="text-primary-600" />
                        </div>
                    </div>
                </div>
                <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-gray-500 text-xs font-medium uppercase tracking-wide">Available</p>
                            <h3 className="text-2xl font-bold text-green-600 mt-1">{availableCount}</h3>
                        </div>
                        <div className="bg-green-50 p-2.5 rounded-xl">
                            <CheckCircle size={20} className="text-green-600" />
                        </div>
                    </div>
                </div>
                <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-gray-500 text-xs font-medium uppercase tracking-wide">Occupied</p>
                            <h3 className="text-2xl font-bold text-red-600 mt-1">{occupiedCount}</h3>
                        </div>
                        <div className="bg-red-50 p-2.5 rounded-xl">
                            <Clock size={20} className="text-red-600" />
                        </div>
                    </div>
                </div>
                <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-gray-500 text-xs font-medium uppercase tracking-wide">Active Revenue</p>
                            <h3 className="text-2xl font-bold text-primary-600 mt-1">₹{totalRevenue}</h3>
                        </div>
                        <div className="bg-primary-50 p-2.5 rounded-xl">
                            <DollarSign size={20} className="text-primary-600" />
                        </div>
                    </div>
                </div>
            </div>

            {tables.length === 0 ? (
                <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-12 text-center">
                    <QrCode size={48} className="mx-auto text-gray-300 mb-4" />
                    <h3 className="text-lg font-bold text-gray-900 mb-2">No Tables Yet</h3>
                    <p className="text-gray-500 text-sm mb-6">Generate QR codes in the QR Builder to create tables automatically.</p>
                    <button className="bg-primary-600 text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-primary-700 shadow-lg shadow-primary-200">
                        Go to QR Builder
                    </button>
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Table Grid */}
                    <div className="lg:col-span-2">
                        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="text-lg font-bold text-gray-900">Table Layout</h3>
                                <div className="flex items-center gap-4 text-xs">
                                    <div className="flex items-center gap-2">
                                        <div className="w-3 h-3 bg-green-500 rounded"></div>
                                        <span className="text-gray-600">Available</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <div className="w-3 h-3 bg-red-500 rounded"></div>
                                        <span className="text-gray-600">Occupied</span>
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-8 gap-3">
                                {tables.map((table) => (
                                    <button
                                        key={table.id}
                                        onClick={() => setSelectedTable(table.id)}
                                        className={`aspect-square rounded-xl border-2 transition-all duration-200 flex flex-col items-center justify-center p-2 ${selectedTable === table.id
                                            ? 'border-primary-600 bg-primary-50 shadow-lg scale-105'
                                            : table.status === 'available'
                                                ? 'border-green-200 bg-green-50 hover:border-green-400 hover:shadow-md'
                                                : 'border-red-200 bg-red-50 hover:border-red-400 hover:shadow-md'
                                            }`}
                                    >
                                        <div className={`text-lg font-bold ${selectedTable === table.id
                                            ? 'text-primary-700'
                                            : table.status === 'available'
                                                ? 'text-green-700'
                                                : 'text-red-700'
                                            }`}>
                                            {table.number}
                                        </div>
                                        {table.guests && (
                                            <div className="flex items-center gap-0.5 mt-1">
                                                <Users size={10} className="text-gray-500" />
                                                <span className="text-[10px] text-gray-600">{table.guests}</span>
                                            </div>
                                        )}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Table Details Panel */}
                    <div className="lg:col-span-1">
                        {selectedTableData ? (
                            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
                                <div className="flex items-center justify-between mb-6">
                                    <div>
                                        <h3 className="text-2xl font-bold text-gray-900">Table {selectedTableData.number}</h3>
                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium mt-2 ${selectedTableData.status === 'available'
                                            ? 'bg-green-100 text-green-800 border border-green-200'
                                            : 'bg-red-100 text-red-800 border border-red-200'
                                            }`}>
                                            {selectedTableData.status === 'available' ? '✓ Available' : '● Occupied'}
                                        </span>
                                    </div>
                                    <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                                        <MoreVertical size={20} className="text-gray-400" />
                                    </button>
                                </div>

                                <div className="space-y-4">
                                    {selectedTableData.status === 'occupied' && (
                                        <>
                                            {selectedTableData.guests && (
                                                <div className="flex items-center justify-between py-3 border-b border-gray-100">
                                                    <div className="flex items-center gap-2 text-gray-600">
                                                        <Users size={16} />
                                                        <span className="text-sm">Guests</span>
                                                    </div>
                                                    <span className="font-bold text-gray-900">{selectedTableData.guests}</span>
                                                </div>
                                            )}
                                            {selectedTableData.currentOrder && (
                                                <div className="flex items-center justify-between py-3 border-b border-gray-100">
                                                    <div className="flex items-center gap-2 text-gray-600">
                                                        <DollarSign size={16} />
                                                        <span className="text-sm">Current Bill</span>
                                                    </div>
                                                    <span className="font-bold text-gray-900">₹{selectedTableData.currentOrder}</span>
                                                </div>
                                            )}
                                            {selectedTableData.orderTime && (
                                                <div className="flex items-center justify-between py-3 border-b border-gray-100">
                                                    <div className="flex items-center gap-2 text-gray-600">
                                                        <Clock size={16} />
                                                        <span className="text-sm">Duration</span>
                                                    </div>
                                                    <span className="font-medium text-gray-700">{selectedTableData.orderTime}</span>
                                                </div>
                                            )}
                                        </>
                                    )}

                                    <div className="flex items-center justify-between py-3 border-b border-gray-100">
                                        <div className="flex items-center gap-2 text-gray-600">
                                            <QrCode size={16} />
                                            <span className="text-sm">QR Code</span>
                                        </div>
                                        <span className="text-xs text-green-600 font-medium">✓ Generated</span>
                                    </div>

                                    {selectedTableData.lastOrder && (
                                        <div className="flex items-center justify-between py-3">
                                            <span className="text-sm text-gray-600">Last Order</span>
                                            <span className="text-xs text-gray-500">{selectedTableData.lastOrder}</span>
                                        </div>
                                    )}
                                </div>

                                <div className="mt-6 pt-6 border-t border-gray-100 space-y-2">
                                    {selectedTableData.status === 'occupied' ? (
                                        <>
                                            <button
                                                onClick={() => handleMarkAsAvailable(selectedTableData.id)}
                                                className="w-full bg-primary-600 text-white py-2.5 rounded-lg font-medium hover:bg-primary-700 transition-colors flex items-center justify-center gap-2"
                                            >
                                                <CheckCircle size={16} /> Mark as Available
                                            </button>
                                            <button
                                                onClick={() => handleViewOrderDetails(selectedTableData.id)}
                                                className="w-full bg-gray-100 text-gray-700 py-2.5 rounded-lg font-medium hover:bg-gray-200 transition-colors"
                                            >
                                                View Order Details
                                            </button>
                                        </>
                                    ) : (
                                        <>
                                            <button
                                                onClick={() => handleMarkAsOccupied(selectedTableData.id)}
                                                className="w-full bg-red-600 text-white py-2.5 rounded-lg font-medium hover:bg-red-700 transition-colors flex items-center justify-center gap-2"
                                            >
                                                <Users size={16} /> Mark as Occupied
                                            </button>
                                            <button
                                                onClick={() => handleDownloadQR(selectedTableData.number)}
                                                className="w-full bg-gray-100 text-gray-700 py-2.5 rounded-lg font-medium hover:bg-gray-200 transition-colors flex items-center justify-center gap-2"
                                            >
                                                <Download size={16} /> Download QR Code
                                            </button>
                                        </>
                                    )}
                                    <button
                                        onClick={() => handleEditTable(selectedTableData.id)}
                                        className="w-full border border-gray-300 text-gray-700 py-2.5 rounded-lg font-medium hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
                                    >
                                        <Edit size={16} /> Edit Table
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-12 text-center">
                                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <QrCode size={32} className="text-gray-400" />
                                </div>
                                <h3 className="text-lg font-bold text-gray-900 mb-2">Select a Table</h3>
                                <p className="text-gray-500 text-sm">Click on any table to view details and manage status.</p>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};
