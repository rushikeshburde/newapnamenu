import React, { useState } from 'react';
import { ChefHat, Lock, User, Eye, EyeOff } from 'lucide-react';
import { db } from '../lib/firebase';
import { collection, query, where, getDocs } from 'firebase/firestore';

interface ManagerLoginProps {
    onSuccess: () => void;
    onBack: () => void;
}

export const ManagerLogin: React.FC<ManagerLoginProps> = ({ onSuccess, onBack }) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            // 1. Verify credentials against database
            const managersRef = collection(db, 'restaurant_managers');
            const q = query(
                managersRef,
                where('username', '==', username),
                where('password', '==', password) // In production, verify hash
            );
            const snapshot = await getDocs(q);

            if (snapshot.empty) {
                throw new Error('Invalid username or password');
            }

            const data = snapshot.docs[0].data();
            const restaurantId = data.restaurant_id;

            // 2. Success: Store session
            // We store the restaurant_id too so we know which data to load!
            sessionStorage.setItem('managerAuth', 'true');
            sessionStorage.setItem('managerUsername', data.username);
            sessionStorage.setItem('managerRestaurantId', restaurantId.toString());

            onSuccess();
        } catch (err) {
            console.error("Login failed:", err);
            setError('Invalid username or password');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center p-4">
            <div className="max-w-md w-full">
                {/* Back Button */}
                <button
                    onClick={onBack}
                    className="mb-6 text-gray-400 hover:text-white transition-colors flex items-center gap-2 text-sm"
                >
                    ← Back to Home
                </button>

                {/* Login Card */}
                <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
                    {/* Header */}
                    <div className="bg-gradient-to-r from-gray-800 to-gray-900 p-8 text-center">
                        <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                            <ChefHat className="text-gray-900" size={32} />
                        </div>
                        <h1 className="text-2xl font-bold text-white mb-2">Manager Portal</h1>
                        <p className="text-gray-300 text-sm">Live Order Management System</p>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="p-8 space-y-6">
                        {/* Demo Credentials Info */}
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                            <p className="text-xs font-semibold text-blue-900 mb-2">Demo Credentials:</p>
                            <p className="text-xs text-blue-700">Username: <code className="bg-blue-100 px-2 py-0.5 rounded">manager</code></p>
                            <p className="text-xs text-blue-700">Password: <code className="bg-blue-100 px-2 py-0.5 rounded">manager123</code></p>
                        </div>

                        {/* Error Message */}
                        {error && (
                            <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-sm text-red-700 flex items-center gap-2">
                                <span className="w-1.5 h-1.5 bg-red-500 rounded-full"></span>
                                {error}
                            </div>
                        )}

                        {/* Username Field */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Username
                            </label>
                            <div className="relative">
                                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                                <input
                                    type="text"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-gray-500 outline-none transition-all"
                                    placeholder="Enter your username"
                                    required
                                />
                            </div>
                        </div>

                        {/* Password Field */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Password
                            </label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-gray-500 outline-none transition-all"
                                    placeholder="Enter your password"
                                    required
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-gray-900 text-white py-3 rounded-lg font-bold hover:bg-gray-800 transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                        >
                            {loading ? (
                                <>
                                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                    Signing in...
                                </>
                            ) : (
                                'Sign In'
                            )}
                        </button>

                        {/* Footer */}
                        <div className="text-center pt-4 border-t border-gray-100">
                            <p className="text-xs text-gray-500">
                                Manager access only • Restricted to order management
                            </p>
                        </div>
                    </form>
                </div>

                {/* Additional Info */}
                <div className="mt-6 text-center">
                    <p className="text-sm text-gray-400">
                        Need admin access? <button onClick={onBack} className="text-white hover:underline">Contact administrator</button>
                    </p>
                </div>
            </div>
        </div>
    );
};
