import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChefHat, Check, AlertCircle, Loader2 } from 'lucide-react';
import { restaurantService } from '../services/restaurantService';

interface OnboardingProps {
    onSuccess: () => void;
}

export const Onboarding: React.FC<OnboardingProps> = ({ onSuccess }) => {
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);

    // Form State
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        businessName: '',
        businessUsername: '',
        address: '',
        mobile: '',
        registrationStatus: '' as 'registered' | 'non-registered',
        socialMediaLinks: {
            instagram: '',
            facebook: '',
            twitter: '',
            website: ''
        }
    });

    // Validation State
    const [errors, setErrors] = useState<{ [key: string]: string }>({});
    const [uniqueChecks, setUniqueChecks] = useState({
        businessName: { status: 'idle' as 'idle' | 'checking' | 'valid' | 'invalid', message: '' },
        businessUsername: { status: 'idle' as 'idle' | 'checking' | 'valid' | 'invalid', message: '' }
    });
    const [touched, setTouched] = useState<{ [key: string]: boolean }>({});

    // Field Change Handlers
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));

        // Reset unique check when value changes
        if (name === 'businessName') {
            setUniqueChecks(prev => ({ ...prev, businessName: { status: 'idle', message: '' } }));
        }
        if (name === 'businessUsername') {
            setUniqueChecks(prev => ({ ...prev, businessUsername: { status: 'idle', message: '' } }));
        }
    };

    const handleSocialChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            socialMediaLinks: { ...prev.socialMediaLinks, [name]: value }
        }));
    };

    const handleBlur = (field: string) => {
        setTouched(prev => ({ ...prev, [field]: true }));
        validateField(field);

        // Trigger unique checks on blur if basic validation passes
        if (field === 'businessName' && formData.businessName.length >= 3) {
            checkBusinessName();
        }
        if (field === 'businessUsername' && formData.businessUsername.length >= 3) {
            checkBusinessUsername();
        }
    };

    // Uniqueness Checks
    const checkBusinessName = async () => {
        setUniqueChecks(prev => ({ ...prev, businessName: { status: 'checking', message: 'Checking availability...' } }));
        try {
            const isUnique = await restaurantService.checkBusinessNameUnique(formData.businessName);
            if (isUnique) {
                setUniqueChecks(prev => ({ ...prev, businessName: { status: 'valid', message: 'Business name is available' } }));
            } else {
                setUniqueChecks(prev => ({ ...prev, businessName: { status: 'invalid', message: 'This business name is already taken' } }));
            }
        } catch (error) {
            console.error("Check failed", error);
            setUniqueChecks(prev => ({ ...prev, businessName: { status: 'idle', message: 'Error checking name' } }));
        }
    };

    const checkBusinessUsername = async () => {
        setUniqueChecks(prev => ({ ...prev, businessUsername: { status: 'checking', message: 'Checking availability...' } }));
        try {
            const isUnique = await restaurantService.checkBusinessUsernameUnique(formData.businessUsername);
            if (isUnique) {
                setUniqueChecks(prev => ({ ...prev, businessUsername: { status: 'valid', message: 'Username is available' } }));
            } else {
                setUniqueChecks(prev => ({ ...prev, businessUsername: { status: 'invalid', message: 'This username is already taken' } }));
            }
        } catch (error) {
            console.error("Check failed", error);
            setUniqueChecks(prev => ({ ...prev, businessUsername: { status: 'idle', message: 'Error checking username' } }));
        }
    };

    // Validation Logic
    const validateField = (field: string) => {
        let error = '';
        switch (field) {
            case 'firstName':
                if (!formData.firstName.trim()) error = 'First name is required';
                break;
            case 'lastName':
                if (!formData.lastName.trim()) error = 'Last name is required';
                break;
            case 'businessName':
                if (!formData.businessName.trim()) error = 'Business name is required';
                else if (formData.businessName.length < 3) error = 'Must be at least 3 characters';
                break;
            case 'businessUsername':
                if (!formData.businessUsername.trim()) error = 'Username is required';
                else if (!/^[a-zA-Z0-9_]+$/.test(formData.businessUsername)) error = 'Only letters, numbers, and underscores';
                break;
            case 'address':
                if (!formData.address.trim()) error = 'Business address is required';
                break;
            case 'mobile':
                if (!formData.mobile.trim()) error = 'Mobile number is required';
                else if (!/^\d{10}$/.test(formData.mobile.replace(/\D/g, ''))) error = 'Enter a valid 10-digit mobile number';
                break;
            case 'registrationStatus':
                if (!formData.registrationStatus) error = 'Please select a status';
                break;
            case 'socialMedia':
                const hasLink = Object.values(formData.socialMediaLinks).some(link => (link as string).trim() !== '');
                if (!hasLink) error = 'At least one social media link is required';
                break;
        }
        setErrors(prev => ({ ...prev, [field]: error }));
        return error;
    };

    const isFormValid = () => {
        const fields = ['firstName', 'lastName', 'businessName', 'businessUsername', 'address', 'mobile', 'registrationStatus', 'socialMedia'];
        const currentErrors = fields.map(f => validateField(f));
        const hasErrors = currentErrors.some(e => e !== '');
        const checksValid = uniqueChecks.businessName.status === 'valid' && uniqueChecks.businessUsername.status === 'valid';

        return !hasErrors && checksValid;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // Final validate
        if (!isFormValid()) {
            setTouched({
                firstName: true, lastName: true, businessName: true, businessUsername: true,
                address: true, mobile: true, registrationStatus: true
            });
            return;
        }

        setIsLoading(true);
        try {
            await restaurantService.createRestaurant({
                firstName: formData.firstName,
                lastName: formData.lastName,
                name: formData.businessName, // map to name
                businessUsername: formData.businessUsername,
                address: formData.address,
                phone: formData.mobile,
                registrationStatus: formData.registrationStatus,
                socialMediaLinks: formData.socialMediaLinks
            });
            onSuccess();
        } catch (error) {
            console.error("Submission error", error);
            alert("Failed to create profile. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
            <div className="sm:mx-auto sm:w-full sm:max-w-md">
                <div className="mx-auto h-12 w-12 bg-primary-600 rounded-xl flex items-center justify-center shadow-lg shadow-primary-200">
                    <ChefHat className="text-white" size={28} />
                </div>
                <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
                    Complete your profile
                </h2>
                <p className="mt-2 text-center text-sm text-gray-600">
                    Tell us a bit about your business to get started.
                </p>
            </div>

            <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-2xl px-4">
                <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10 border border-gray-100">
                    <form className="space-y-6" onSubmit={handleSubmit}>

                        {/* Personal Info */}
                        <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                            <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">Personal Details</h3>
                            <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-2">
                                <div>
                                    <label htmlFor="firstName" className="block text-sm font-medium text-gray-700">First Name <span className="text-red-500">*</span></label>
                                    <div className="mt-1">
                                        <input
                                            type="text"
                                            name="firstName"
                                            id="firstName"
                                            required
                                            value={formData.firstName}
                                            onChange={handleChange}
                                            onBlur={() => handleBlur('firstName')}
                                            className={`appearance-none block w-full px-3 py-2 border ${errors.firstName && touched.firstName ? 'border-red-300' : 'border-gray-300'} rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm`}
                                        />
                                        {errors.firstName && touched.firstName && <p className="mt-1 text-xs text-red-600">{errors.firstName}</p>}
                                    </div>
                                </div>
                                <div>
                                    <label htmlFor="lastName" className="block text-sm font-medium text-gray-700">Last Name <span className="text-red-500">*</span></label>
                                    <div className="mt-1">
                                        <input
                                            type="text"
                                            name="lastName"
                                            id="lastName"
                                            required
                                            value={formData.lastName}
                                            onChange={handleChange}
                                            onBlur={() => handleBlur('lastName')}
                                            className={`appearance-none block w-full px-3 py-2 border ${errors.lastName && touched.lastName ? 'border-red-300' : 'border-gray-300'} rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm`}
                                        />
                                        {errors.lastName && touched.lastName && <p className="mt-1 text-xs text-red-600">{errors.lastName}</p>}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Business Info */}
                        <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                            <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">Business Details</h3>

                            <div className="space-y-4">
                                <div>
                                    <label htmlFor="businessName" className="block text-sm font-medium text-gray-700">Business Name <span className="text-red-500">*</span></label>
                                    <div className="mt-1 relative">
                                        <input
                                            type="text"
                                            name="businessName"
                                            id="businessName"
                                            required
                                            value={formData.businessName}
                                            onChange={handleChange}
                                            onBlur={() => handleBlur('businessName')}
                                            className={`appearance-none block w-full px-3 py-2 border ${uniqueChecks.businessName.status === 'invalid' ? 'border-red-300' : uniqueChecks.businessName.status === 'valid' ? 'border-green-300' : 'border-gray-300'} rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm`}
                                        />
                                        {uniqueChecks.businessName.status === 'checking' && <Loader2 className="absolute right-3 top-2.5 animate-spin text-gray-400" size={16} />}
                                        {uniqueChecks.businessName.status === 'valid' && <Check className="absolute right-3 top-2.5 text-green-500" size={16} />}
                                        {uniqueChecks.businessName.status === 'invalid' && <AlertCircle className="absolute right-3 top-2.5 text-red-500" size={16} />}
                                    </div>
                                    {uniqueChecks.businessName.message && <p className={`mt-1 text-xs ${uniqueChecks.businessName.status === 'valid' ? 'text-green-600' : 'text-red-600'}`}>{uniqueChecks.businessName.message}</p>}
                                </div>

                                <div>
                                    <label htmlFor="businessUsername" className="block text-sm font-medium text-gray-700">Business Username (Unique ID) <span className="text-red-500">*</span></label>
                                    <div className="mt-1 relative">
                                        <input
                                            type="text"
                                            name="businessUsername"
                                            id="businessUsername"
                                            required
                                            value={formData.businessUsername}
                                            onChange={handleChange}
                                            onBlur={() => handleBlur('businessUsername')}
                                            className={`appearance-none block w-full px-3 py-2 border ${uniqueChecks.businessUsername.status === 'invalid' ? 'border-red-300' : uniqueChecks.businessUsername.status === 'valid' ? 'border-green-300' : 'border-gray-300'} rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm`}
                                        />
                                        {uniqueChecks.businessUsername.status === 'checking' && <Loader2 className="absolute right-3 top-2.5 animate-spin text-gray-400" size={16} />}
                                        {uniqueChecks.businessUsername.status === 'valid' && <Check className="absolute right-3 top-2.5 text-green-500" size={16} />}
                                        {uniqueChecks.businessUsername.status === 'invalid' && <AlertCircle className="absolute right-3 top-2.5 text-red-500" size={16} />}
                                    </div>
                                    <p className="mt-1 text-xs text-gray-500">This will be your unique identifier on the platform.</p>
                                    {uniqueChecks.businessUsername.message && <p className={`mt-1 text-xs ${uniqueChecks.businessUsername.status === 'valid' ? 'text-green-600' : 'text-red-600'}`}>{uniqueChecks.businessUsername.message}</p>}
                                </div>

                                <div>
                                    <label htmlFor="mobile" className="block text-sm font-medium text-gray-700">Mobile Number <span className="text-red-500">*</span></label>
                                    <div className="mt-1">
                                        <input
                                            type="tel"
                                            name="mobile"
                                            id="mobile"
                                            required
                                            value={formData.mobile}
                                            onChange={(e) => {
                                                const val = e.target.value.replace(/\D/g, '').slice(0, 10);
                                                setFormData(prev => ({ ...prev, mobile: val }));
                                            }}
                                            onBlur={() => handleBlur('mobile')}
                                            className={`appearance-none block w-full px-3 py-2 border ${errors.mobile && touched.mobile ? 'border-red-300' : 'border-gray-300'} rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm`}
                                            placeholder="Enter 10-digit number"
                                        />
                                        {errors.mobile && touched.mobile && <p className="mt-1 text-xs text-red-600">{errors.mobile}</p>}
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="address" className="block text-sm font-medium text-gray-700">Business Address <span className="text-red-500">*</span></label>
                                    <div className="mt-1">
                                        <input
                                            type="text"
                                            name="address"
                                            id="address"
                                            required
                                            value={formData.address}
                                            onChange={handleChange}
                                            onBlur={() => handleBlur('address')}
                                            className={`appearance-none block w-full px-3 py-2 border ${errors.address && touched.address ? 'border-red-300' : 'border-gray-300'} rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm`}
                                        />
                                        {errors.address && touched.address && <p className="mt-1 text-xs text-red-600">{errors.address}</p>}
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Registration Status <span className="text-red-500">*</span></label>
                                    <div className="flex items-center space-x-6">
                                        <div className="flex items-center">
                                            <input
                                                id="registered"
                                                name="registrationStatus"
                                                type="radio"
                                                value="registered"
                                                checked={formData.registrationStatus === 'registered'}
                                                onChange={handleChange}
                                                className="focus:ring-primary-500 h-4 w-4 text-primary-600 border-gray-300"
                                            />
                                            <label htmlFor="registered" className="ml-3 block text-sm font-medium text-gray-700">
                                                Registered
                                            </label>
                                        </div>
                                        <div className="flex items-center">
                                            <input
                                                id="non-registered"
                                                name="registrationStatus"
                                                type="radio"
                                                value="non-registered"
                                                checked={formData.registrationStatus === 'non-registered'}
                                                onChange={handleChange}
                                                className="focus:ring-primary-500 h-4 w-4 text-primary-600 border-gray-300"
                                            />
                                            <label htmlFor="non-registered" className="ml-3 block text-sm font-medium text-gray-700">
                                                Non-Registered
                                            </label>
                                        </div>
                                    </div>
                                    {errors.registrationStatus && touched.registrationStatus && <p className="mt-1 text-xs text-red-600">{errors.registrationStatus}</p>}
                                </div>
                            </div>
                        </div>

                        {/* Social Media */}
                        <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                            <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">Social Media Links <span className="text-red-500">*</span></h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <input type="text" name="instagram" placeholder="Instagram URL" value={formData.socialMediaLinks.instagram} onChange={handleSocialChange} className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm" />
                                <input type="text" name="facebook" placeholder="Facebook URL" value={formData.socialMediaLinks.facebook} onChange={handleSocialChange} className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm" />
                                <input type="text" name="twitter" placeholder="Twitter URL" value={formData.socialMediaLinks.twitter} onChange={handleSocialChange} className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm" />
                                <input type="text" name="website" placeholder="Website / Other URL" value={formData.socialMediaLinks.website} onChange={handleSocialChange} className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm" />
                            </div>
                            {errors.socialMedia && touched.socialMedia && <p className="mt-2 text-xs text-red-600">{errors.socialMedia}</p>}
                        </div>


                        <div>
                            <button
                                type="submit"
                                disabled={isLoading || uniqueChecks.businessName.status !== 'valid' || uniqueChecks.businessUsername.status !== 'valid'}
                                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-xl shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                            >
                                {isLoading ? <Loader2 className="animate-spin" size={20} /> : 'Complete Registration'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};
