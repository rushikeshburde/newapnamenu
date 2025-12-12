import React from 'react';
import { Menu, X, QrCode, ChevronRight } from 'lucide-react';

interface NavbarProps {
    scrolled: boolean;
    isMenuOpen: boolean;
    setIsMenuOpen: (isOpen: boolean) => void;
    scrollToSection: (id: string) => void;
    setView: (view: any) => void;
    currentUser: any;
}

export const Navbar: React.FC<NavbarProps> = ({
    scrolled,
    isMenuOpen,
    setIsMenuOpen,
    scrollToSection,
    setView,
    currentUser
}) => {
    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm py-3' : 'bg-transparent py-5'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2 cursor-pointer group" onClick={() => setView('landing')}>
                        <div className="bg-primary-600 text-white p-2 rounded-lg shadow-lg shadow-primary-200 group-hover:bg-primary-700 transition-colors">
                            <QrCode size={24} />
                        </div>
                        <span className="font-bold text-2xl text-gray-900 tracking-tight">Apna Menu</span>
                    </div>

                    <div className="hidden md:flex items-center gap-6">
                        <button onClick={() => setView('about')} className="text-gray-600 font-medium hover:text-primary-600 transition-colors text-sm">About</button>
                        <button onClick={() => setView('features')} className="text-gray-600 font-medium hover:text-primary-600 transition-colors text-sm">Features</button>
                        <button onClick={() => setView('how-it-works')} className="text-gray-600 font-medium hover:text-primary-600 transition-colors text-sm">How it Works</button>
                        <button onClick={() => setView('pricing')} className="text-gray-600 font-medium hover:text-primary-600 transition-colors text-sm">Pricing</button>
                        <button onClick={() => setView('blogs')} className="text-gray-600 font-medium hover:text-primary-600 transition-colors text-sm">Blogs</button>
                        <button onClick={() => setView('contact')} className="text-gray-600 font-medium hover:text-primary-600 transition-colors text-sm">Contact</button>
                        <div className="h-5 w-px bg-gray-200"></div>
                        <button
                            onClick={() => setView(currentUser ? 'dashboard' : 'login')}
                            className="text-gray-900 font-semibold hover:text-primary-600 transition-colors text-sm"
                        >
                            {currentUser ? 'Dashboard' : 'Log in'}
                        </button>
                        <button
                            onClick={() => setView('customer_menu')}
                            className="bg-primary-600 text-white px-5 py-2.5 rounded-full font-medium hover:bg-primary-700 transition-all transform hover:shadow-lg hover:shadow-primary-200/50 flex items-center gap-2 text-sm"
                        >
                            Get Started Free <ChevronRight size={16} />
                        </button>
                    </div>

                    <div className="md:hidden">
                        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-600 p-2">
                            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Dropdown */}
            {isMenuOpen && (
                <div className="md:hidden absolute top-full left-0 w-full bg-white border-t border-gray-100 p-4 shadow-xl flex flex-col gap-2">
                    <button onClick={() => { setView('features'); setIsMenuOpen(false); }} className="w-full text-left px-4 py-3 text-gray-700 font-medium hover:bg-gray-50 rounded-lg">Features</button>
                    <button onClick={() => { setView('pricing'); setIsMenuOpen(false); }} className="w-full text-left px-4 py-3 text-gray-700 font-medium hover:bg-gray-50 rounded-lg">Pricing</button>
                    <button onClick={() => { setView('about'); setIsMenuOpen(false); }} className="w-full text-left px-4 py-3 text-gray-700 font-medium hover:bg-gray-50 rounded-lg">About</button>
                    <button onClick={() => { setView('blogs'); setIsMenuOpen(false); }} className="w-full text-left px-4 py-3 text-gray-700 font-medium hover:bg-gray-50 rounded-lg">Blogs</button>
                    <button onClick={() => { setView('contact'); setIsMenuOpen(false); }} className="w-full text-left px-4 py-3 text-gray-700 font-medium hover:bg-gray-50 rounded-lg">Contact</button>
                    <div className="border-t border-gray-100 my-2"></div>
                    <button onClick={() => { setView(currentUser ? 'dashboard' : 'login'); setIsMenuOpen(false); }} className="w-full text-center bg-primary-600 text-white px-4 py-3 rounded-xl font-bold shadow-lg shadow-primary-200/50">Try Demo Dashboard</button>
                </div>
            )}
        </nav>
    );
};
