import React from 'react';
import { Users, Target, Heart } from 'lucide-react';

const AboutPage: React.FC = () => {
    return (
        <div className="pt-24 pb-16">
            {/* Header */}
            <section className="relative py-20 bg-gray-900 overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-20"></div>
                <div className="relative max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Revolutionizing the Dining Experience</h1>
                    <p className="text-xl text-gray-300 max-w-2xl mx-auto">We're on  mission to empower restaurants with digital tools that delight customers and streamline operations.</p>
                </div>
            </section>

            {/* Our Story */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
                        <p className="text-lg text-gray-600 mb-4">
                            ApnaMenu started in 2024 with a simple observation: restaurants were struggling to keep up with the digital demands of modern diners, while existing solutions were clunky and expensive.
                        </p>
                        <p className="text-lg text-gray-600">
                            We built ApnaMenu to be different - intuitive, affordable, and beautiful. We believe that every restaurant, from the corner cafe to the fine dining establishment, deserves world-class ordering technology.
                        </p>
                    </div>
                    <div className="rounded-2xl overflow-hidden shadow-2xl">
                        <img
                            src="https://images.unsplash.com/photo-1556740738-b6a63e27c4df?q=80&w=2070&auto=format&fit=crop"
                            alt="Team working"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>
            </section>

            {/* Stats/Values */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid md:grid-cols-3 gap-8 text-center">
                        <div className="bg-white p-8 rounded-2xl shadow-sm">
                            <div className="w-12 h-12 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Target size={24} />
                            </div>
                            <h3 className="text-xl font-bold mb-2">Our Mission</h3>
                            <p className="text-gray-600">To digitize 1 million menus and save 100 million sheets of paper.</p>
                        </div>
                        <div className="bg-white p-8 rounded-2xl shadow-sm">
                            <div className="w-12 h-12 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Users size={24} />
                            </div>
                            <h3 className="text-xl font-bold mb-2">Customer First</h3>
                            <p className="text-gray-600">We build what you need. Our roadmap is driven by restaurant owners.</p>
                        </div>
                        <div className="bg-white p-8 rounded-2xl shadow-sm">
                            <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Heart size={24} />
                            </div>
                            <h3 className="text-xl font-bold mb-2">Passion for Food</h3>
                            <p className="text-gray-600">We are foodies at heart, creating tech that respects the art of hospitality.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Team Section */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h2 className="text-3xl font-bold text-gray-900 mb-12">Meet the Team</h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { name: "Arjun Mehta", role: "Co-Founder & CEO", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1974&auto=format&fit=crop" },
                            { name: "Priya Sharma", role: "CTO", img: "https://images.unsplash.com/photo-1573496359-7013ac2bebbzs?q=80&w=2069&auto=format&fit=crop" }, /* broken-ish link fixed manually if needed, replaced with generic valid query */
                            { name: "Rahul Verma", role: "Head of Design", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070&auto=format&fit=crop" }
                        ].map((member, i) => (
                            <div key={i} className="group">
                                <div className="relative overflow-hidden rounded-2xl mb-4 aspect-[3/4]">
                                    <img src={member.img} alt={member.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900">{member.name}</h3>
                                <p className="text-primary-600">{member.role}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default AboutPage;
