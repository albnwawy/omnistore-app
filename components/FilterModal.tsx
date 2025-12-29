
import React, { useState } from 'react';
import { Language, ProductFilters } from '../types';
import { TRANSLATIONS } from '../constants';

interface FilterModalProps {
  lang: Language;
  onClose: () => void;
  filters: ProductFilters;
  onApply: (filters: ProductFilters) => void;
}

const COLORS = ['black', 'white', 'red', 'blue', 'brown', 'silver'];
const SIZES = ['S', 'M', 'L', 'XL'];
const BRANDS = ['Samsung', 'Sony', 'Zara', 'Gourmet'];

const FilterModal: React.FC<FilterModalProps> = ({ lang, onClose, filters, onApply }) => {
  const [localFilters, setLocalFilters] = useState<ProductFilters>(filters);
  const t = TRANSLATIONS[lang];

  const toggleCategory = (cat: string) => {
    setLocalFilters(prev => ({
      ...prev,
      categories: prev.categories.includes(cat)
        ? prev.categories.filter(c => c !== cat)
        : [...prev.categories, cat]
    }));
  };

  const toggleColor = (color: string) => {
    setLocalFilters(prev => ({
      ...prev,
      colors: prev.colors.includes(color)
        ? prev.colors.filter(c => c !== color)
        : [...prev.colors, color]
    }));
  };

  const toggleSize = (size: string) => {
    setLocalFilters(prev => ({
      ...prev,
      sizes: prev.sizes.includes(size)
        ? prev.sizes.filter(s => s !== size)
        : [...prev.sizes, size]
    }));
  };

  const handleReset = () => {
    const initial: ProductFilters = {
      categories: [],
      priceRange: [0, 500000],
      brands: [],
      colors: [],
      sizes: [],
      minRating: 0,
      isNewArrival: false,
      onSale: false,
      sortBy: 'newest'
    };
    setLocalFilters(initial);
  };

  return (
    <div className="fixed inset-0 z-[120] flex justify-end">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose}></div>
      <div className={`relative w-full max-w-sm bg-white dark:bg-slate-900 h-full flex flex-col shadow-2xl animate-in ${lang === 'ar' ? 'slide-in-from-left' : 'slide-in-from-right'} duration-300`}>
        <div className="p-6 border-b border-slate-100 dark:border-white/10 flex items-center justify-between">
          <h2 className="text-xl font-bold dark:text-white">{t.filters}</h2>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-white transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-8 custom-scrollbar">
          {/* Sort By */}
          <section>
            <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-4">{t.sortBy}</h3>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'newest', label: t.newest },
                { id: 'priceAsc', label: t.priceLow },
                { id: 'priceDesc', label: t.priceHigh },
                { id: 'rating', label: t.rating }
              ].map(opt => (
                <button
                  key={opt.id}
                  onClick={() => setLocalFilters({ ...localFilters, sortBy: opt.id as any })}
                  className={`px-3 py-2 rounded-lg text-xs font-bold border transition-all ${localFilters.sortBy === opt.id ? 'bg-indigo-600 border-indigo-600 text-white' : 'border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-400 hover:border-indigo-400'}`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </section>

          {/* Price Range */}
          <section>
            <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-4">{t.priceRange}</h3>
            <div className="flex items-center gap-4">
              <input
                type="number"
                value={localFilters.priceRange[0]}
                onChange={e => setLocalFilters({ ...localFilters, priceRange: [Number(e.target.value), localFilters.priceRange[1]] })}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-white/5 rounded-lg p-2 text-sm"
                placeholder="Min"
              />
              <span className="text-slate-400">-</span>
              <input
                type="number"
                value={localFilters.priceRange[1]}
                onChange={e => setLocalFilters({ ...localFilters, priceRange: [localFilters.priceRange[0], Number(e.target.value)] })}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-white/5 rounded-lg p-2 text-sm"
                placeholder="Max"
              />
            </div>
          </section>

          {/* Categories */}
          <section>
            <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-4">{t.categories}</h3>
            <div className="space-y-2">
              {['electronics', 'food', 'fashion'].map(cat => (
                <label key={cat} className="flex items-center gap-3 cursor-pointer group">
                  <div 
                    onClick={() => toggleCategory(cat)}
                    className={`w-5 h-5 rounded border flex items-center justify-center transition-all ${localFilters.categories.includes(cat) ? 'bg-indigo-600 border-indigo-600' : 'border-slate-300 dark:border-white/20 group-hover:border-indigo-500'}`}
                  >
                    {localFilters.categories.includes(cat) && <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"/></svg>}
                  </div>
                  <span className="text-sm font-medium dark:text-slate-300 capitalize">{t[cat as keyof typeof t]}</span>
                </label>
              ))}
            </div>
          </section>

          {/* Colors */}
          <section>
            <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-4">{t.color}</h3>
            <div className="flex flex-wrap gap-3">
              {COLORS.map(color => (
                <button
                  key={color}
                  onClick={() => toggleColor(color)}
                  className={`w-8 h-8 rounded-full border-2 transition-all transform active:scale-90 flex items-center justify-center ${localFilters.colors.includes(color) ? 'border-indigo-600 scale-110' : 'border-transparent'}`}
                  style={{ backgroundColor: color === 'white' ? '#fff' : color }}
                  title={color}
                >
                  {localFilters.colors.includes(color) && (
                    <svg className={`w-4 h-4 ${color === 'white' ? 'text-slate-900' : 'text-white'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </button>
              ))}
            </div>
          </section>

          {/* Sizes */}
          <section>
            <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-4">{t.size}</h3>
            <div className="flex flex-wrap gap-2">
              {SIZES.map(size => (
                <button
                  key={size}
                  onClick={() => toggleSize(size)}
                  className={`px-4 py-2 rounded-lg text-sm font-bold border transition-all ${localFilters.sizes.includes(size) ? 'bg-indigo-600 border-indigo-600 text-white' : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-400 hover:border-indigo-400'}`}
                >
                  {size}
                </button>
              ))}
            </div>
          </section>

          {/* Quick Checks */}
          <section className="space-y-4">
            <label className="flex items-center gap-3 cursor-pointer group">
              <input 
                type="checkbox" 
                checked={localFilters.onSale} 
                onChange={e => setLocalFilters({ ...localFilters, onSale: e.target.checked })}
                className="hidden"
              />
              <div className={`w-5 h-5 rounded border flex items-center justify-center transition-all ${localFilters.onSale ? 'bg-indigo-600 border-indigo-600' : 'border-slate-300 dark:border-white/20'}`}>
                {localFilters.onSale && <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"/></svg>}
              </div>
              <span className="text-sm font-medium dark:text-slate-300">{t.onSale}</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer group">
              <input 
                type="checkbox" 
                checked={localFilters.isNewArrival} 
                onChange={e => setLocalFilters({ ...localFilters, isNewArrival: e.target.checked })}
                className="hidden"
              />
              <div className={`w-5 h-5 rounded border flex items-center justify-center transition-all ${localFilters.isNewArrival ? 'bg-indigo-600 border-indigo-600' : 'border-slate-300 dark:border-white/20'}`}>
                {localFilters.isNewArrival && <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"/></svg>}
              </div>
              <span className="text-sm font-medium dark:text-slate-300">{t.newArrivals}</span>
            </label>
          </section>
        </div>

        <div className="p-6 border-t border-slate-100 dark:border-white/10 bg-slate-50 dark:bg-slate-900/50 flex gap-3">
          <button 
            onClick={handleReset}
            className="flex-1 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-white/10 rounded-xl font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-all"
          >
            {t.reset}
          </button>
          <button 
            onClick={() => onApply(localFilters)}
            className="flex-[2] py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold transition-all shadow-lg shadow-indigo-600/20"
          >
            {t.applyFilters}
          </button>
        </div>
      </div>
    </div>
  );
};

export default FilterModal;
