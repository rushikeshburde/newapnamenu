import React, { useState } from 'react';
import { ShoppingCart, Plus, Minus, Search, Star, ArrowLeft, Heart, ChevronRight } from 'lucide-react';

export const MobileMenu: React.FC = () => {
  const [cartCount, setCartCount] = useState(2);
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Popular', 'Pizza', 'Burger', 'Drinks', 'Dessert'];

  const items = [
    {
      name: "Double Cheeseburger",
      desc: "Juicy beef patty with cheddar melt",
      price: "₹349",
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=200&h=200",
      tag: "Bestseller"
    },
    {
      name: "Margherita Pizza",
      desc: "Fresh basil, mozzarella, tomato",
      price: "₹499",
      rating: 4.6,
      image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&q=80&w=200&h=200",
      tag: "Veg"
    },
    {
      name: "Berry Smoothie",
      desc: "Mixed berries, yogurt, honey",
      price: "₹199",
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1553530666-ba11a906acb9?auto=format&fit=crop&q=80&w=200&h=200",
      tag: null
    }
  ];

  return (
    <div className="w-[280px] sm:w-[320px] h-[640px] bg-gray-900 rounded-[3rem] p-3 shadow-2xl border-[6px] border-gray-800 relative overflow-hidden mx-auto ring-1 ring-white/20">
       {/* Dynamic Island / Notch */}
       <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-28 h-7 bg-black rounded-b-2xl z-30 flex items-center justify-center">
          <div className="w-16 h-4 bg-gray-800/50 rounded-full"></div>
       </div>
       
       {/* Screen Content */}
       <div className="w-full h-full bg-gray-50 rounded-[2.2rem] overflow-hidden flex flex-col relative font-sans">
          
          {/* App Header */}
          <div className="bg-white px-4 pt-12 pb-4 shadow-sm sticky top-0 z-20">
            <div className="flex justify-between items-center mb-4">
              <div className="w-10 h-10 bg-gray-50 hover:bg-gray-100 rounded-full flex items-center justify-center transition-colors">
                <ArrowLeft size={20} className="text-gray-700" />
              </div>
              <div className="text-center">
                 <h2 className="font-bold text-gray-800 text-sm uppercase tracking-wider">Urban Bites</h2>
                 <div className="flex items-center justify-center gap-1">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-[10px] text-gray-500">Open Now</span>
                 </div>
              </div>
              <div className="w-10 h-10 bg-gray-50 hover:bg-gray-100 rounded-full flex items-center justify-center transition-colors">
                <Search size={20} className="text-gray-700" />
              </div>
            </div>
            
            {/* Categories */}
            <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
              {categories.map((cat, i) => (
                <button 
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                    activeCategory === cat 
                      ? 'bg-primary-600 text-white shadow-md shadow-primary-200' 
                      : 'bg-white border border-gray-100 text-gray-500'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Menu Items */}
          <div className="flex-1 overflow-y-auto p-4 space-y-5 pb-24 no-scrollbar bg-gray-50/50">
            {/* Promo Banner */}
            <div className="relative overflow-hidden rounded-2xl h-36 shadow-lg group cursor-pointer">
                <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=500" className="absolute w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Banner" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent p-4 flex flex-col justify-center">
                    <span className="bg-secondary-500 text-white text-[10px] font-bold px-2 py-1 rounded w-max mb-2">PROMO</span>
                    <h3 className="text-white font-bold text-xl w-2/3 leading-tight">20% OFF on First Order</h3>
                    <p className="text-white/80 text-[10px] mt-1">Use code: WELCOME20</p>
                </div>
            </div>

            {/* Items List */}
            <div className="space-y-4">
                <div className="flex justify-between items-end">
                    <h3 className="font-bold text-lg text-gray-800">Recommended</h3>
                    <a href="#" className="text-primary-600 text-xs font-medium flex items-center">See all <ChevronRight size={12}/></a>
                </div>

                {items.map((item, i) => (
                    <div key={i} className="bg-white p-3 rounded-2xl shadow-sm border border-gray-100 flex gap-3 hover:shadow-md transition-shadow">
                    <div className="w-24 h-24 bg-gray-100 rounded-xl flex-shrink-0 overflow-hidden relative">
                        <img src={item.image} className="w-full h-full object-cover" alt={item.name} />
                        {item.tag && (
                            <span className="absolute top-0 left-0 bg-white/90 backdrop-blur text-[8px] font-bold px-2 py-1 rounded-br-lg text-gray-800">
                                {item.tag}
                            </span>
                        )}
                    </div>
                    <div className="flex-1 flex flex-col justify-between py-1">
                        <div>
                            <div className="flex justify-between items-start">
                                <h4 className="font-bold text-gray-800 text-sm leading-tight mb-1">{item.name}</h4>
                                <div className="flex items-center gap-1 bg-gray-50 px-1.5 py-0.5 rounded-md border border-gray-100">
                                    <Star size={8} className="fill-yellow-400 text-yellow-400" />
                                    <span className="text-[10px] font-bold text-gray-700">{item.rating}</span>
                                </div>
                            </div>
                            <p className="text-[10px] text-gray-400 leading-relaxed line-clamp-2">{item.desc}</p>
                        </div>
                        <div className="flex justify-between items-center mt-2">
                            <span className="font-bold text-gray-900 text-sm">{item.price}</span>
                            <button className="w-7 h-7 bg-primary-50 text-primary-600 rounded-full flex items-center justify-center hover:bg-primary-600 hover:text-white transition-colors">
                                <Plus size={14} />
                            </button>
                        </div>
                    </div>
                    </div>
                ))}
            </div>
          </div>

          {/* Float Cart Button */}
          <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-white via-white to-transparent">
            <button className="w-full bg-gray-900 text-white h-14 rounded-2xl shadow-xl shadow-gray-200 flex justify-between items-center px-5 transform active:scale-95 transition-all group overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-r from-gray-800 to-gray-900"></div>
              <div className="relative flex items-center gap-3">
                <div className="bg-white/20 backdrop-blur-sm rounded-full w-8 h-8 flex items-center justify-center text-xs font-bold border border-white/10">2</div>
                <div className="flex flex-col items-start">
                    <span className="text-xs text-gray-300">Total</span>
                    <span className="text-sm font-bold">₹548</span>
                </div>
              </div>
              <div className="relative flex items-center gap-2 font-semibold text-sm">
                View Cart <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </button>
          </div>
       </div>
    </div>
  );
};