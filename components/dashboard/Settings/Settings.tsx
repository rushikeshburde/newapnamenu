import React, { useState, useEffect } from 'react';
import { restaurantService, Restaurant } from '../../../services/restaurantService';
import { CheckCircle, AlertCircle, Store, Phone, MapPin, Clock, Save, Loader2, Mail, ShieldCheck, ShieldAlert } from 'lucide-react';
import { useAuth } from '../../../contexts/AuthContext';
import { sendEmailVerification, PhoneAuthProvider, RecaptchaVerifier, signInWithPhoneNumber, updateProfile } from 'firebase/auth';
import { auth, db } from '../../../lib/firebase';
import { doc, updateDoc } from 'firebase/firestore';

interface SettingsProps {
    restaurantId: string | null;
}

export const Settings: React.FC<SettingsProps> = ({ restaurantId }) => {
    const { currentUser } = useAuth();
    const [settings, setSettings] = useState<Partial<Restaurant>>({});
    const [isLoading, setIsLoading] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);
    const [verificationSent, setVerificationSent] = useState(false);
    const [showOTPInput, setShowOTPInput] = useState(false);
    const [otp, setOtp] = useState('');
    const [confirmationResult, setConfirmationResult] = useState<any>(null);

    useEffect(() => {
        if (restaurantId && currentUser) {
            loadSettings();
        }
    }, [restaurantId, currentUser]);

    const loadSettings = async () => {
        if (!restaurantId) return;
        setIsLoading(true);
        try {
            const data = await restaurantService.getRestaurant(currentUser?.uid);
            if (data) {
                // If email/phone not verified in restaurant data, check Auth profile as fallback
                const authEmailVerified = currentUser?.emailVerified;

                // Merge data
                setSettings({
                    ...data,
                    email_verified: data.email_verified ?? authEmailVerified
                });
            }
        } catch (error) {
            console.error("Failed to load settings", error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleSave = async () => {
        if (!restaurantId) {
            setMessage({ type: 'error', text: "Error: Restaurant not loaded" });
            return;
        }

        // --- VALIDATION ---
        // Phone validation (Simple 10 digit check)
        const phoneRegex = /^[0-9]{10}$/;
        if (settings.phone && !phoneRegex.test(settings.phone.replace(/\D/g, ''))) {
            setMessage({ type: 'error', text: "Please enter a valid 10-digit phone number." });
            return;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (settings.email && !emailRegex.test(settings.email)) {
            setMessage({ type: 'error', text: "Please enter a valid email address." });
            return;
        }

        setIsSaving(true);
        setMessage(null);
        try {
            const result = await restaurantService.updateSettings(restaurantId, settings);
            setSettings(result);
            setMessage({ type: 'success', text: "Settings saved successfully!" });
            setTimeout(() => setMessage(null), 3000);
        } catch (error) {
            console.error("Failed to save settings", error);
            const errorMsg = error instanceof Error ? error.message : String(error);
            setMessage({ type: 'error', text: "Failed to save: " + errorMsg });
        } finally {
            setIsSaving(false);
        }
    };

    const handleVerifyEmail = async () => {
        if (!currentUser) return;
        try {
            // Check if the current email matches the auth email.
            // If they are different, we can't verify easily without auth update.
            // For now, assume we verify the Auth User's email.
            await sendEmailVerification(currentUser);
            setVerificationSent(true);
            setMessage({ type: 'success', text: "Verification email sent! Check your inbox." });
        } catch (error: any) {
            setMessage({ type: 'error', text: "Error sending verification: " + error.message });
        }
    };

    const setupRecaptcha = () => {
        if (!(window as any).recaptchaVerifier) {
            (window as any).recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
                'size': 'invisible',
                'callback': () => {
                    // reCAPTCHA solved
                }
            });
        }
    };

    const handleVerifyPhone = async () => {
        if (!settings.phone) {
            setMessage({ type: 'error', text: "Invaid Phone Number" });
            return;
        }

        try {
            setupRecaptcha();
            const appVerifier = (window as any).recaptchaVerifier;
            // Format phone with +Code if missing. Assume +91 for India if missing
            let phoneToVerify = settings.phone;
            if (!phoneToVerify.startsWith('+')) {
                phoneToVerify = '+91' + phoneToVerify;
            }

            const confirmation = await signInWithPhoneNumber(auth, phoneToVerify, appVerifier);
            setConfirmationResult(confirmation);
            setShowOTPInput(true);
            setMessage({ type: 'success', text: "OTP sent to your phone." });
        } catch (error: any) {
            console.error("Phone verification error", error);
            setMessage({ type: 'error', text: "Failed to send OTP: " + error.message });
        }
    };

    const handleConfirmOTP = async () => {
        if (!confirmationResult || !otp) return;
        try {
            const result = await confirmationResult.confirm(otp);
            const user = result.user;

            // Success! Update verification status in DB
            setSettings(prev => ({ ...prev, phone_verified: true }));
            if (restaurantId) {
                // Determine if we should update just the verification flag or save everything. 
                // Let's just update the specific flag via service or direct doc since we are inside component logic
                const ref = doc(db, 'restaurants', restaurantId);
                await updateDoc(ref, { phone_verified: true });
            }

            setShowOTPInput(false);
            setMessage({ type: 'success', text: "Phone verified successfully!" });
        } catch (error: any) {
            setMessage({ type: 'error', text: "Invalid OTP. Please try again." });
        }
    };

    const handleChange = (field: keyof Restaurant, value: string) => {
        setSettings(prev => ({ ...prev, [field]: value }));
    };

    if (isLoading) return (
        <div className="flex h-96 items-center justify-center">
            <Loader2 className="animate-spin text-primary-600" size={32} />
        </div>
    );

    return (
        <div className="max-w-4xl mx-auto px-4 py-8">
            <div id="recaptcha-container"></div> {/* Helper for phone auth */}

            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Restaurant Settings</h1>
                    <p className="text-gray-500 text-sm mt-1">Manage your restaurant details and verification.</p>
                </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden transition-all hover:shadow-md">
                <div className="p-8 space-y-8">
                    {/* General Section */}
                    <section>
                        <div className="flex items-center gap-2 mb-6 border-b border-gray-100 pb-2">
                            <Store className="text-primary-600" size={20} />
                            <h3 className="text-lg font-bold text-gray-900">General Information</h3>
                        </div>

                        <div className="grid md:grid-cols-2 gap-x-8 gap-y-6">
                            <div className="space-y-2">
                                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider">Restaurant Name</label>
                                <div className="relative group">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400 group-focus-within:text-primary-500 transition-colors">
                                        <Store size={18} />
                                    </div>
                                    <input
                                        type="text"
                                        value={settings.name || ''}
                                        onChange={e => handleChange('name', e.target.value)}
                                        className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all font-medium"
                                        placeholder="Enter restaurant name"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider">Full Address</label>
                                <div className="relative group">
                                    <div className="absolute top-3 left-3 flex items-start pointer-events-none text-gray-400 group-focus-within:text-primary-500 transition-colors">
                                        <MapPin size={18} />
                                    </div>
                                    <textarea
                                        value={settings.address || ''}
                                        onChange={e => handleChange('address', e.target.value)}
                                        className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all font-medium min-h-[42px] resize-y"
                                        placeholder="Street address, City"
                                        rows={1}
                                    />
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Contact & Verification Section */}
                    <section>
                        <div className="flex items-center gap-2 mb-6 border-b border-gray-100 pb-2">
                            <ShieldCheck className="text-primary-600" size={20} />
                            <h3 className="text-lg font-bold text-gray-900">Contact & Verification</h3>
                        </div>

                        <div className="grid md:grid-cols-2 gap-x-8 gap-y-6">
                            {/* Email Field with Verification */}
                            <div className="space-y-2">
                                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider">Email Address</label>
                                <div className="relative group flex gap-2">
                                    <div className="relative flex-1">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400 group-focus-within:text-primary-500 transition-colors">
                                            <Mail size={18} />
                                        </div>
                                        <input
                                            type="email"
                                            value={settings.email || ''}
                                            onChange={e => handleChange('email', e.target.value)}
                                            className={`w-full pl-10 pr-10 py-2.5 bg-gray-50 border rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all font-medium ${settings.email_verified ? 'border-green-200 bg-green-50/30' : 'border-gray-200'
                                                }`}
                                            placeholder="contact@restaurant.com"
                                        />
                                        <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                                            {settings.email_verified ? (
                                                <CheckCircle size={18} className="text-green-500" />
                                            ) : (
                                                <ShieldAlert size={18} className="text-orange-400" />
                                            )}
                                        </div>
                                    </div>

                                    {!settings.email_verified && (
                                        <button
                                            onClick={handleVerifyEmail}
                                            disabled={verificationSent}
                                            className="px-4 py-2 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 text-sm font-semibold rounded-xl whitespace-nowrap transition-colors"
                                        >
                                            {verificationSent ? 'Sent' : 'Verify'}
                                        </button>
                                    )}
                                </div>
                                {verificationSent && <p className="text-xs text-green-600">Verification link sent to your email.</p>}
                            </div>

                            {/* Phone Field with Verification */}
                            <div className="space-y-2">
                                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider">Phone Number</label>
                                <div className="relative group flex gap-2">
                                    <div className="relative flex-1">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400 group-focus-within:text-primary-500 transition-colors">
                                            <Phone size={18} />
                                        </div>
                                        <input
                                            type="text"
                                            value={settings.phone || ''}
                                            onChange={e => handleChange('phone', e.target.value)}
                                            className={`w-full pl-10 pr-10 py-2.5 bg-gray-50 border rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all font-medium ${settings.phone_verified ? 'border-green-200 bg-green-50/30' : 'border-gray-200'
                                                }`}
                                            placeholder="+91 98765 43210"
                                        />
                                        <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                                            {settings.phone_verified ? (
                                                <CheckCircle size={18} className="text-green-500" />
                                            ) : (
                                                <ShieldAlert size={18} className="text-orange-400" />
                                            )}
                                        </div>
                                    </div>

                                    {!settings.phone_verified && !showOTPInput && (
                                        <button
                                            onClick={handleVerifyPhone}
                                            className="px-4 py-2 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 text-sm font-semibold rounded-xl whitespace-nowrap transition-colors"
                                        >
                                            Verify
                                        </button>
                                    )}
                                </div>

                                {showOTPInput && (
                                    <div className="mt-2 flex gap-2 animate-fade-in">
                                        <input
                                            type="text"
                                            placeholder="Enter OTP"
                                            value={otp}
                                            onChange={(e) => setOtp(e.target.value)}
                                            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm"
                                        />
                                        <button
                                            onClick={handleConfirmOTP}
                                            className="px-4 py-2 bg-green-600 text-white text-sm font-bold rounded-lg hover:bg-green-700"
                                        >
                                            Confirm
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    </section>


                    {/* Hours Section */}
                    <section>
                        <div className="flex items-center gap-2 mb-6 border-b border-gray-100 pb-2">
                            <Clock className="text-primary-600" size={20} />
                            <h3 className="text-lg font-bold text-gray-900">Operating Hours</h3>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                            <div className="space-y-2">
                                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider">Opening Time</label>
                                <div className="relative">
                                    <input
                                        type="time"
                                        value={settings.opening_time || ''}
                                        onChange={e => handleChange('opening_time', e.target.value)}
                                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all font-medium"
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider">Closing Time</label>
                                <div className="relative">
                                    <input
                                        type="time"
                                        value={settings.closing_time || ''}
                                        onChange={e => handleChange('closing_time', e.target.value)}
                                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all font-medium"
                                    />
                                </div>
                            </div>
                        </div>
                    </section>
                </div>

                {/* Footer / Actions */}
                <div className="bg-gray-50/50 px-8 py-6 flex flex-col sm:flex-row items-center justify-between border-t border-gray-200 gap-4">
                    <div className="flex-1 w-full sm:w-auto min-h-[24px]">
                        {message && (
                            <div className={`flex items-center gap-2 text-sm font-semibold animate-fade-in ${message.type === 'success' ? 'text-green-600' : 'text-red-600'
                                }`}>
                                {message.type === 'success' ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
                                {message.text}
                            </div>
                        )}
                    </div>

                    <button
                        onClick={handleSave}
                        disabled={isSaving}
                        className={`
                            px-8 py-3 rounded-xl font-bold text-white shadow-lg transition-all flex items-center gap-2 min-w-[160px] justify-center
                            ${isSaving
                                ? 'bg-gray-400 cursor-not-allowed opacity-75'
                                : 'bg-gray-900 hover:bg-black hover:shadow-xl active:scale-[0.98]'
                            }
                        `}
                    >
                        {isSaving ? (
                            <>
                                <Loader2 className="animate-spin" size={18} />
                                <span>Saving...</span>
                            </>
                        ) : (
                            <>
                                <Save size={18} />
                                <span>Save Changes</span>
                            </>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
};
