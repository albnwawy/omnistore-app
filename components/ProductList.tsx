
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
  userWishlist: string[];
  onToggleWishlist: (id: string) => void;
}

const ProductList: React.FC<ProductListProps> = ({ 
  products = [], 
  lang, 
  isLoading, 
  onAddToCart, 
  onQuickView, 
  onReset,
  userWishlist,
  onToggleWishlist
}) => {
  const t = TRANSLATIONS[lang];

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
        {[...Array(4)].map((_, i) => (
          <Skeleton key={i} variant="card" />
        ))}
      </div>
    );
  }

  if (!products || products.length === 0) {
    return (
      <div className="py-24 text-center glass rounded-[3rem] flex flex-col items-center border-dashed border-2 border-slate-200 dark:border-white/10">
        <h3 className="text-xl font-black mb-2 dark:text-white">{lang === 'ar' ? 'لا توجد منتجات حالياً' : 'No products available'}</h3>
        <button onClick={onReset} className="px-10 py-3.5 bg-primary text-white font-black rounded-2xl shadow-xl">{t.reset}</button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8 animate-in slide-in-from-bottom-4 duration-700">
      {products.map((product) => (
        <ProductCard 
          key={product.id}
          product={product} 
          lang={lang} 
          onAddToCart={onAddToCart} 
          onToggleWishlist={onToggleWishlist} 
          isWishlisted={userWishlist.includes(product.id)}
          onQuickView={onQuickView} 
        />
      ))}
    </div>
  );
};

export default ProductList;
