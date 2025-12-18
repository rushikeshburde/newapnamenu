import React from 'react';
import { FileText, AlertTriangle, HelpCircle } from 'lucide-react';

const TermsConditionsPage: React.FC = () => {
    return (
        <div className="pt-24 pb-16 bg-gray-50 min-h-screen">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-white rounded-2xl shadow-sm p-8 md:p-12">
                    <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Terms and Conditions</h1>
                    <p className="text-gray-500 mb-8">Last Updated: December 18, 2025</p>

                    <div className="prose prose-blue max-w-none text-gray-600">
                        <section className="mb-8">
                            <h2 className="text-xl font-bold text-gray-900 mb-4">1. Acceptance of Terms</h2>
                            <p className="mb-4">
                                By accessing and using the Apna Menu website and services ("Service"), you accept and agree to be bound by the terms and provision of this agreement. In addition, when using these particular services, you shall be subject to any posted guidelines or rules applicable to such services.
                            </p>
                        </section>

                        <section className="mb-8">
                            <h2 className="text-xl font-bold text-gray-900 mb-4">2. Description of Service</h2>
                            <p className="mb-4">
                                Apna Menu provides a digital menu management and QR code ordering system for restaurants. Our services include menu creation, order management, and analytics tools. We reserve the right to modify, suspend, or discontinue the Service at any time without notice.
                            </p>
                        </section>

                        <section className="mb-8">
                            <h2 className="text-xl font-bold text-gray-900 mb-4">3. User Account</h2>
                            <p className="mb-4">
                                You are responsible for maintaining the confidentiality of your account and password and for restricting access to your computer, and you agree to accept responsibility for all activities that occur under your account or password.
                            </p>
                        </section>

                        <section className="mb-8">
                            <h2 className="text-xl font-bold text-gray-900 mb-4">4. Subscription and Payments</h2>
                            <p className="mb-4">
                                Some parts of the Service are billed on a subscription basis ("Subscription(s)"). You will be billed in advance on a recurring and periodic basis ("Billing Cycle").
                            </p>
                            <ul className="list-disc pl-5 space-y-2 mb-4">
                                <li><strong>Pricing:</strong> Prices for our services are subject to change without notice.</li>
                                <li><strong>Cancellation:</strong> You may cancel your Subscription at any time.</li>
                            </ul>
                        </section>

                        <section className="mb-8">
                            <h2 className="text-xl font-bold text-gray-900 mb-4">5. Refund and Cancellation Policy</h2>
                            <p className="mb-4">
                                We offer a highly flexible cancellation policy. You can cancel your subscription at any time via your dashboard.
                            </p>
                            <p className="mb-4">
                                <strong>Refunds:</strong> If you are not satisfied with our service, you may request a refund within 7 days of your payment. Refund requests should be sent to support@apnamenu.in. Refunds are processed within 5-7 business days to the original method of payment.
                            </p>
                        </section>

                        <section className="mb-8">
                            <h2 className="text-xl font-bold text-gray-900 mb-4">6. Limitation of Liability</h2>
                            <p className="mb-4">
                                In no event shall Apna Menu, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the Service.
                            </p>
                        </section>

                        <section className="mb-8">
                            <h2 className="text-xl font-bold text-gray-900 mb-4">7. Contact Information</h2>
                            <p className="mb-4">
                                For any questions about these Terms, please contact us at support@apnamenu.in.
                            </p>
                        </section>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TermsConditionsPage;
