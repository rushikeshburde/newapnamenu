import React, { useState } from 'react';
import { Save, Edit, Trash2, Sparkles, Loader2 } from 'lucide-react';
import { MenuItem } from '../../types';

interface ItemFormProps {
    initialData?: MenuItem | null;
    existingCategories?: string[];
    onSave: (data: MenuItem) => void;
    onCancel: () => void;
}

export const ItemForm: React.FC<ItemFormProps> = ({ initialData, existingCategories = ['Starters', 'Main', 'Breads', 'Dessert', 'Beverages'], onSave, onCancel }) => {
    const [formData, setFormData] = useState(initialData || { name: '', category: 'Main', price: '', stock: true, orders: 0, image: '' });
    const [isEnhancing, setIsEnhancing] = useState(false);
    const [isEnhanced, setIsEnhanced] = useState(false);
    const [isAddingCategory, setIsAddingCategory] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave({
            ...formData,
            price: Number(formData.price)
        });
    };

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setFormData({ ...formData, image: reader.result as string });
                setIsEnhanced(false); // Reset enhancement on new upload
            };
            reader.readAsDataURL(file);
        }
    };

    const handleEnhanceImage = () => {
        if (!formData.image) return;
        setIsEnhancing(true);

        // Simulate AI processing time
        setTimeout(() => {
            setIsEnhancing(false);
            setIsEnhanced(true);
        }, 1500);
    };

    return (
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
            {/* Image Upload Section */}
            <div className="w-full">
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wide mb-1.5">Dish Image</label>
                <div className={`relative w-full h-48 rounded-xl border-2 border-dashed ${formData.image ? 'border-transparent' : 'border-gray-300'} bg-gray-50 flex flex-col items-center justify-center overflow-hidden transition-all group hover:border-primary-400`}>

                    {formData.image ? (
                        <>
                            <img
                                src={formData.image}
                                alt="Dish preview"
                                className={`w-full h-full object-cover transition-all duration-700 ${isEnhanced ? 'contrast-125 saturate-150 brightness-110 filter' : ''}`}
                            />

                            {/* Overlay Controls */}
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                                <label className="cursor-pointer bg-white/20 backdrop-blur-md p-2 rounded-full hover:bg-white/40 text-white transition-colors">
                                    <Edit size={20} />
                                    <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
                                </label>
                                <button
                                    type="button"
                                    onClick={() => setFormData({ ...formData, image: '' })}
                                    className="bg-red-500/80 p-2 rounded-full hover:bg-red-600 text-white transition-colors"
                                >
                                    <Trash2 size={20} />
                                </button>
                            </div>

                            {/* Magic Enhance Button */}
                            {!isEnhanced && (
                                <button
                                    type="button"
                                    onClick={handleEnhanceImage}
                                    disabled={isEnhancing}
                                    className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-md text-primary-600 text-xs font-bold px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1.5 hover:scale-105 transition-transform"
                                >
                                    {isEnhancing ? (
                                        <>
                                            <Loader2 size={12} className="animate-spin" /> Enhancing...
                                        </>
                                    ) : (
                                        <>
                                            <Sparkles size={12} /> Magic Enhance
                                        </>
                                    )}
                                </button>
                            )}

                            {isEnhanced && (
                                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md text-primary-600 text-[10px] font-bold px-2 py-1 rounded-full shadow-lg flex items-center gap-1">
                                    <Sparkles size={10} fill="currentColor" /> Pro Quality
                                </div>
                            )}
                        </>
                    ) : (
                        <label className="flex flex-col items-center justify-center cursor-pointer w-full h-full text-gray-400 hover:text-primary-600 transition-colors">
                            <div className="bg-white p-3 rounded-full mb-2 shadow-sm border border-gray-200 group-hover:border-primary-200 group-hover:shadow-md transition-all">
                                <Edit size={24} />
                            </div>
                            <span className="text-xs font-medium">Click to upload image</span>
                            <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
                        </label>
                    )}
                </div>
            </div>

            <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wide mb-1.5">Item Name</label>
                <input
                    required
                    type="text"
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all"
                    placeholder="e.g. Butter Chicken"
                />
            </div>
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <div className="flex justify-between items-center mb-1.5">
                        <label className="block text-xs font-bold text-gray-700 uppercase tracking-wide">Category</label>
                        <button
                            type="button"
                            onClick={() => setIsAddingCategory(!isAddingCategory)}
                            className="text-[10px] font-bold text-primary-600 hover:text-primary-800 bg-primary-50 px-2 py-0.5 rounded-full transition-colors"
                        >
                            {isAddingCategory ? 'Select Existing' : '+ Add New'}
                        </button>
                    </div>
                    {isAddingCategory ? (
                        <input
                            required
                            autoFocus
                            type="text"
                            value={formData.category}
                            onChange={e => setFormData({ ...formData, category: e.target.value })}
                            className="w-full px-3 py-2 border border-primary-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none bg-primary-50"
                            placeholder="Enter new category"
                        />
                    ) : (
                        <select
                            value={formData.category}
                            onChange={e => setFormData({ ...formData, category: e.target.value })}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none bg-white"
                        >
                            {!existingCategories.includes(formData.category) && <option value={formData.category}>{formData.category}</option>}
                            {existingCategories.map((cat: string) => (
                                <option key={cat} value={cat}>{cat}</option>
                            ))}
                        </select>
                    )}
                </div>
                <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wide mb-1.5">Price (₹)</label>
                    <input
                        required
                        type="number"
                        value={formData.price}
                        onChange={e => setFormData({ ...formData, price: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                        placeholder="0.00"
                        min="0"
                        onWheel={(e) => e.currentTarget.blur()}
                    />
                </div>
            </div>
            <div className="flex items-center gap-3 pt-2">
                <input
                    type="checkbox"
                    id="stock"
                    checked={formData.stock}
                    onChange={e => setFormData({ ...formData, stock: e.target.checked })}
                    className="w-4 h-4 text-primary-600 rounded focus:ring-primary-500"
                />
                <label htmlFor="stock" className="text-sm text-gray-700 font-medium select-none">Available in Stock</label>
            </div>
            <div className="pt-4 flex gap-3">
                <button type="button" onClick={onCancel} className="flex-1 px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors">Cancel</button>
                <button type="submit" className="flex-1 px-4 py-2.5 bg-primary-600 text-white rounded-lg font-bold hover:bg-primary-700 shadow-lg shadow-primary-200 transition-all flex items-center justify-center gap-2"><Save size={18} /> Save Item</button>
            </div>
        </form>
    );
};
