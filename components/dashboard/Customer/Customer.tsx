import React from 'react';
import { Download, MoreVertical, Mail, Phone } from 'lucide-react';
import { Customer as CustomerType } from '../../types';

interface CustomerProps {
    customers: CustomerType[];
}

export const Customer: React.FC<CustomerProps> = ({ customers }) => {
    const handleExportCSV = () => {
        // Define CSV headers
        const headers = ['ID,Name,Email,Phone,Visits,Total Spent,Last Visit'];

        // Convert customer data to CSV rows
        const rows = customers.map(c =>
            `${c.id},"${c.name}",${c.email},${c.phone},${c.visits},${c.totalSpent},"${c.lastVisit}"`
        );

        // Combine headers and rows
        const csvContent = [headers, ...rows].join('\n');

        // Create blob and download link
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);

        link.setAttribute('href', url);
        link.setAttribute('download', 'customers.csv');
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="max-w-7xl mx-auto">
            <div className="mb-6 flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Customers</h1>
                    <p className="text-gray-500 text-sm">Track loyal customers and visit history.</p>
                </div>
                <button
                    onClick={handleExportCSV}
                    className="bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-gray-50 active:bg-gray-100 transition-colors"
                >
                    <Download size={16} /> Export CSV
                </button>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                <table className="w-full text-left">
                    <thead>
                        <tr className="bg-gray-50 border-b border-gray-100">
                            <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Customer</th>
                            <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Contact</th>
                            <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Visits</th>
                            <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Total Spent</th>
                            <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Last Visit</th>
                            <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider text-right">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {customers.map((c) => (
                            <tr key={c.id} className="hover:bg-gray-50 transition-colors">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center font-bold text-xs">
                                            {c.name.split(' ').map(n => n[0]).join('')}
                                        </div>
                                        <span className="font-medium text-gray-900 text-sm">{c.name}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex flex-col">
                                        <span className="text-xs text-gray-500 flex items-center gap-1"><Mail size={10} /> {c.email}</span>
                                        <span className="text-xs text-gray-500 flex items-center gap-1 mt-0.5"><Phone size={10} /> {c.phone}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-sm text-gray-700">{c.visits}</td>
                                <td className="px-6 py-4 text-sm font-bold text-gray-900">₹{c.totalSpent}</td>
                                <td className="px-6 py-4 text-sm text-gray-500">{c.lastVisit}</td>
                                <td className="px-6 py-4 text-right">
                                    <button className="text-gray-400 hover:text-gray-600"><MoreVertical size={16} /></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};
