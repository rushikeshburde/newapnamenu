import React from 'react';
import { Calendar, User, ArrowRight } from 'lucide-react';

const BlogsPage: React.FC = () => {
    const blogs = [
        {
            id: 1,
            title: "5 Ways Digital Menus Boost Your Restaurant's Revenue",
            excerpt: "Discover how switching to QR code menus can increase average order value and streamline your operations.",
            image: "https://images.unsplash.com/photo-1550966871-3ed3c47e2ce2?q=80&w=2070&auto=format&fit=crop",
            author: "Sarah Jenkins",
            date: "Mar 10, 2024",
            category: "Tips & Tricks"
        },
        {
            id: 2,
            title: "The Future of Dining: Contactless Tech Trends",
            excerpt: "From AI-driven recommendations to seamless payments, here's what the future holds for the restaurant industry.",
            image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=2070&auto=format&fit=crop",
            author: "Mike Ross",
            date: "Mar 05, 2024",
            category: "Technology"
        },
        {
            id: 3,
            title: "How to Design a Menu that Sells",
            excerpt: "Learn the psychology behind menu engineering and how to highlight your high-margin dishes effectively.",
            image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1974&auto=format&fit=crop",
            author: "Emily Chen",
            date: "Feb 28, 2024",
            category: "Design"
        },
        {
            id: 4,
            title: "Managing Inventory: Stop Losing Money on Waste",
            excerpt: "Practical strategies to track your stock better and reduce food waste in your kitchen.",
            image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=2070&auto=format&fit=crop",
            author: "David Miller",
            date: "Feb 15, 2024",
            category: "Management"
        }
    ];

    return (
        <div className="pt-24 pb-16 bg-white min-h-screen">
            <div className="max-w-7xl mx-auto px-4">
                <div className="text-center mb-16">
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">Latest Insights</h1>
                    <p className="text-xl text-gray-600">Trends, tips, and technology for modern restaurateurs.</p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                    {blogs.map((blog) => (
                        <article key={blog.id} className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 hover:shadow-xl transition-all hover:-translate-y-1 duration-300 flex flex-col h-full">
                            <div className="relative h-48 overflow-hidden">
                                <img
                                    src={blog.image}
                                    alt={blog.title}
                                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                                />
                                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-primary-600 uppercase tracking-wide">
                                    {blog.category}
                                </div>
                            </div>
                            <div className="p-6 flex-1 flex flex-col">
                                <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
                                    <span className="flex items-center gap-1"><Calendar size={14} /> {blog.date}</span>
                                    <span className="flex items-center gap-1"><User size={14} /> {blog.author}</span>
                                </div>
                                <h2 className="text-xl font-bold text-gray-900 mb-3 hover:text-primary-600 transition-colors cursor-pointer">
                                    {blog.title}
                                </h2>
                                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                                    {blog.excerpt}
                                </p>
                                <div className="mt-auto pt-4 border-t border-gray-100">
                                    <button className="text-primary-600 font-bold text-sm flex items-center gap-2 hover:gap-3 transition-all">
                                        Read Article <ArrowRight size={16} />
                                    </button>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default BlogsPage;
