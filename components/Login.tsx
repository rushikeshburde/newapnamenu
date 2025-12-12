import React, { useState } from 'react';
import { auth, db } from '../lib/firebase';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, signInWithPopup, GoogleAuthProvider, sendEmailVerification, signOut } from 'firebase/auth';
import { doc, setDoc, collection, addDoc } from 'firebase/firestore';
import { Mail, Lock, Loader, ArrowRight, CheckCircle2, User, Store, ShieldCheck, RefreshCw } from 'lucide-react';

interface LoginProps {
    onSuccess: () => void;
    onBack: () => void;
}

export const Login: React.FC<LoginProps> = ({ onSuccess, onBack }) => {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [restaurantName, setRestaurantName] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Verification State
    const [awaitingVerification, setAwaitingVerification] = useState(false);
    const [verificationUser, setVerificationUser] = useState<any>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            if (isLogin) {
                const userCredential = await signInWithEmailAndPassword(auth, email, password);
                const user = userCredential.user;

                // Optional: Enforce email verification on Login too?
                // For now, let's only enforce it for NEW signups as per request, 
                // but checking here is good practice.
                // if (!user.emailVerified) { ... }

                onSuccess();
            } else {
                // SIGN UP FLOW
                const userCredential = await createUserWithEmailAndPassword(auth, email, password);
                const user = userCredential.user;

                // 1. Create Restaurant Profile
                if (user) {
                    try {
                        const newRestaurant = {
                            name: restaurantName,
                            owner_id: user.uid,
                            created_at: new Date().toISOString(),
                            email: user.email,
                            email_verified: false // Initially false
                        };

                        await addDoc(collection(db, 'restaurants'), newRestaurant);

                        // 2. Send Verification Email
                        await sendEmailVerification(user);

                        // 3. Show Verification UI instead of onSuccess
                        setVerificationUser(user);
                        setAwaitingVerification(true);

                    } catch (dbError: any) {
                        console.error("Error creating profile:", dbError);
                        throw new Error("Account created but failed to setup profile: " + dbError.message);
                    }
                }
            }
        } catch (err: any) {
            console.error(err);
            setError(err.message || 'An error occurred. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleLogin = async () => {
        setLoading(true);
        setError(null);
        try {
            const provider = new GoogleAuthProvider();
            const result = await signInWithPopup(auth, provider);

            // Google accounts are auto-verified
            onSuccess();
        } catch (err: any) {
            setError(err.message || 'Google sign in failed');
        } finally {
            setLoading(false);
        }
    };

    const checkVerification = async () => {
        setLoading(true);
        try {
            // Reload user to get latest emailVerified status
            await verificationUser.reload();
            const refreshedUser = auth.currentUser;

            if (refreshedUser?.emailVerified) {
                // Success!
                onSuccess();
            } else {
                setError("Email not verified yet. Please check your inbox and click the link.");
            }
        } catch (e: any) {
            setError("Error checking verification: " + e.message);
        } finally {
            setLoading(false);
        }
    };

    const handleResendLink = async () => {
        setLoading(true);
        try {
            await sendEmailVerification(verificationUser);
            setError(null); // Clear error if any
            alert("Verification email resent!");
        } catch (e: any) {
            setError("Failed to resend: " + e.message);
        } finally {
            setLoading(false);
        }
    };

    if (awaitingVerification) {
        return (
            <div className="flex min-h-screen bg-white font-sans text-gray-900 justify-center items-center px-4">
                <div className="max-w-md w-full bg-white p-8 rounded-2xl border border-gray-100 shadow-xl text-center">
                    <div className="w-16 h-16 bg-primary-50 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Mail className="text-primary-600" size={32} />
                    </div>

                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Verify your email</h2>
                    <p className="text-gray-500 mb-6">
                        We've sent a verification link to <span className="font-semibold text-gray-900">{email}</span>.
                        <br />Please check your inbox and click the link to continue.
                    </p>

                    {error && (
                        <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm mb-6 flex items-start justify-center gap-2">
                            <span className="mt-0.5">⚠️</span> {error}
                        </div>
                    )}

                    <button
                        onClick={checkVerification}
                        disabled={loading}
                        className="w-full bg-primary-600 text-white rounded-xl py-3 font-bold hover:bg-primary-700 transition-all flex items-center justify-center gap-2 mb-4"
                    >
                        {loading ? <Loader className="animate-spin" size={20} /> : "I've Verified My Email"}
                    </button>

                    <div className="space-y-3">
                        <button
                            onClick={handleResendLink}
                            disabled={loading}
                            className="text-sm text-primary-600 hover:text-primary-700 font-medium flex items-center justify-center gap-1 mx-auto"
                        >
                            <RefreshCw size={14} /> Resend Link
                        </button>

                        <button
                            onClick={() => {
                                setAwaitingVerification(false);
                                setIsLogin(true);
                            }}
                            className="text-sm text-gray-400 hover:text-gray-600"
                        >
                            Back to Sign In
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="flex min-h-screen bg-white font-sans text-gray-900">
            {/* Left Column: Form */}
            <div className="w-full lg:w-1/2 flex flex-col justify-center px-8 sm:px-16 py-12">
                <div className="max-w-md mx-auto w-full">
                    <button onClick={onBack} className="text-sm text-gray-500 hover:text-gray-900 mb-8 flex items-center gap-1">
                        &larr; Back to Home
                    </button>

                    <div className="mb-10">
                        <h2 className="text-3xl font-bold text-gray-900 mb-3">
                            {isLogin ? 'Welcome back' : 'Start your journey'}
                        </h2>
                        <p className="text-gray-500">
                            {isLogin
                                ? 'Enter your details to manage your restaurant.'
                                : 'Join thousands of restaurants managing their menu digitally.'}
                        </p>
                    </div>

                    {error && (
                        <div className="bg-red-50 text-red-600 p-4 rounded-lg text-sm mb-6 border border-red-100 flex items-start gap-2">
                            <span className="mt-0.5">⚠️</span> {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {!isLogin && (
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Restaurant Name</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Store size={20} className="text-gray-400" />
                                    </div>
                                    <input
                                        type="text"
                                        required
                                        value={restaurantName}
                                        onChange={(e) => setRestaurantName(e.target.value)}
                                        className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all outline-none"
                                        placeholder="e.g. Spice Garden"
                                    />
                                </div>
                            </div>
                        )}

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Mail size={20} className="text-gray-400" />
                                </div>
                                <input
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all outline-none"
                                    placeholder="name@example.com"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Lock size={20} className="text-gray-400" />
                                </div>
                                <input
                                    type="password"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all outline-none"
                                    placeholder="••••••••"
                                    minLength={6}
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-primary-600 text-white rounded-lg py-3 font-bold hover:bg-primary-700 focus:ring-4 focus:ring-primary-100 transition-all flex items-center justify-center gap-2"
                        >
                            {loading ? (
                                <Loader className="animate-spin" size={20} />
                            ) : (
                                <>
                                    {isLogin ? 'Sign In' : 'Create Account'}
                                    <ArrowRight size={20} />
                                </>
                            )}
                        </button>
                    </form>

                    <div className="my-8 flex items-center">
                        <div className="flex-1 border-t border-gray-200"></div>
                        <span className="px-4 text-sm text-gray-500">or continue with</span>
                        <div className="flex-1 border-t border-gray-200"></div>
                    </div>

                    <button
                        onClick={handleGoogleLogin}
                        disabled={loading}
                        className="w-full bg-white border border-gray-300 text-gray-700 rounded-lg py-3 font-bold hover:bg-gray-50 focus:ring-4 focus:ring-gray-100 transition-all flex items-center justify-center gap-3"
                    >
                        <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" className="w-5 h-5" alt="Google" />
                        Google
                    </button>

                    <p className="mt-8 text-center text-sm text-gray-600">
                        {isLogin ? "Don't have an account?" : "Already have an account?"}{' '}
                        <button
                            onClick={() => setIsLogin(!isLogin)}
                            className="font-bold text-primary-600 hover:text-primary-700 hover:underline"
                        >
                            {isLogin ? 'Sign up' : 'Log in'}
                        </button>
                    </p>
                </div>
            </div>

            {/* Right Column: Image/Banner */}
            <div className="hidden lg:block w-1/2 bg-gray-900 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary-900/40 to-black/60 z-10"></div>
                <img
                    src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=1920"
                    alt="Restaurant Ambiance"
                    className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="relative z-20 h-full flex flex-col justify-end p-16 text-white">
                    <div className="mb-8">
                        <h3 className="text-4xl font-bold mb-4">Manage your restaurant with confidence.</h3>
                        <p className="text-gray-300 text-lg max-w-md">
                            Join thousands of restaurateurs who use Apna Menu to streamline operations, save time, and grow their business.
                        </p>
                    </div>
                    <div className="flex gap-8">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-sm">
                                <CheckCircle2 size={20} className="text-green-400" />
                            </div>
                            <span className="font-medium">Real-time Orders</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-sm">
                                <CheckCircle2 size={20} className="text-green-400" />
                            </div>
                            <span className="font-medium">Easy Menu updates</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
