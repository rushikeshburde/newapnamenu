import React from 'react';
import { Shield, Lock, Eye } from 'lucide-react';

const PrivacyPolicyPage: React.FC = () => {
    return (
        <div className="pt-24 pb-16 bg-gray-50 min-h-screen">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-white rounded-2xl shadow-sm p-8 md:p-12">
                    <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Privacy Policy</h1>
                    <p className="text-gray-500 mb-8">Last Updated: December 18, 2025</p>

                    <div className="prose prose-blue max-w-none text-gray-600">
                        <section className="mb-8">
                            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                                <Shield size={20} className="text-primary-600" /> 1. Introduction
                            </h2>
                            <p className="mb-4">
                                Welcome to Apna Menu ("we," "our," or "us"). We are committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy explains how we collect, use, disclosure, and safeguard your information when you use our website and restaurant management services.
                            </p>
                            <p>
                                By accessing or using Apna Menu, you agree to the terms of this Privacy Policy.
                            </p>
                        </section>

                        <section className="mb-8">
                            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                                <Eye size={20} className="text-primary-600" /> 2. Information We Collect
                            </h2>
                            <p className="mb-4">
                                We collect information that you provide directly to us when you register for an account, create a menu, or communicate with us. This includes:
                            </p>
                            <ul className="list-disc pl-5 space-y-2 mb-4">
                                <li><strong>Account Information:</strong> Name, email address, phone number, and restaurant details.</li>
                                <li><strong>Menu Data:</strong> Images, descriptions, prices, and categories of your food items.</li>
                                <li><strong>Usage Data:</strong> Information about how you interact with our dashboard and services.</li>
                            </ul>
                        </section>

                        <section className="mb-8">
                            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                                <Lock size={20} className="text-primary-600" /> 3. How We Use Your Information
                            </h2>
                            <p className="mb-4">
                                We use the collected information to:
                            </p>
                            <ul className="list-disc pl-5 space-y-2 mb-4">
                                <li>Provide, maintain, and improve our services.</li>
                                <li>Process transactions and manage your subscription.</li>
                                <li>Send you technical notices, updates, and support messages.</li>
                                <li>Analyze usage trends to enhance user experience.</li>
                            </ul>
                        </section>

                        <section className="mb-8">
                            <h2 className="text-xl font-bold text-gray-900 mb-4">4. Data Security</h2>
                            <p className="mb-4">
                                We implement appropriate technical and organizational measures to protect your personal data against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the Internet is 100% secure.
                            </p>
                        </section>

                        <section className="mb-8">
                            <h2 className="text-xl font-bold text-gray-900 mb-4">5. Third-Party Services</h2>
                            <p className="mb-4">
                                We may use third-party services (such as analytics providers or payment processors) that collect, monitor, and analyze this type of information in order to increase our service's functionality. These third-party service providers have their own privacy policies addressing how they use such information.
                            </p>
                        </section>

                        <section className="mb-8">
                            <h2 className="text-xl font-bold text-gray-900 mb-4">6. Contact Us</h2>
                            <p className="mb-4">
                                If you have any questions about this Privacy Policy, please contact us at:
                            </p>
                            <p className="font-medium text-gray-900">support@apnamenu.in</p>
                        </section>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PrivacyPolicyPage;
