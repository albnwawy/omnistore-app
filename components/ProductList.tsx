import React from 'react';
import { Product, Language } from '../types';
import { TRANSLATIONS } from '../constants';
import ProductCard from './ProductCard';
import Skeleton from './Skeleton';

interface ProductListProps {
  products: Product[];
  lang: Language;
  isLoading: boolean;
  onAddToCart: (p: Product) => void;
  onQuickView: (p: Product) => void;
  onReset: () => void;
}

const ProductList: React.FC<ProductListProps> = ({ 
  products, lang, isLoading, onAddToCart, onQuickView, onReset 
}) => {
  const t = TRANSLATIONS[lang];

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
        {Array.from({ length: 8 }).map((_, i) => <Skeleton key={i} variant="card" />)}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="py-20 md:py-32 text-center glass rounded-[3rem] border-dashed border-slate-300 dark:border-white/10 flex flex-col items-center">
        <div className="w-20 h-20 bg-slate-200 dark:bg-white/5 rounded-full flex items-center justify-center mb-6">
          <svg className="w-10 h-10 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
        </div>
        <p className="text-slate-500 dark:text-slate-400 text-lg font-bold mb-6">
          {lang === 'en' ? 'No matching products found.' : 'لم يتم العثور على منتجات مطابقة.'}
        </p>
        <button 
          onClick={onReset}
          className="px-8 py-3 bg-[#7f13ec] text-white font-black rounded-2xl hover:bg-[#6c11c9] transition-all shadow-lg shadow-[#7f13ec]/20"
        >
          {t.reset}
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
      {products.map((p, i) => (
        <div 
          key={p.id} 
          className="animate-in fade-in slide-in-from-bottom-8" 
          style={{ animationDelay: `${i * 50}ms` }}
        >
          <ProductCard 
            product={p} 
            lang={lang} 
            onAddToCart={onAddToCart} 
            onToggleWishlist={() => {}} 
            isWishlisted={false}
            onQuickView={onQuickView} 
          />
        </div>
      ))}
    </div>
  );
};

export default ProductList;