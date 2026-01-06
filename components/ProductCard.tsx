
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Product, Language } from '../types';
import { TRANSLATIONS } from '../constants';

interface ProductCardProps {
  product: Product;
  lang: Language;
  onAddToCart: (p: Product) => void;
  onToggleWishlist: (id: string) => void;
  isWishlisted: boolean;
  onQuickView: (p: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ 
  product, lang, onAddToCart, onToggleWishlist, isWishlisted, onQuickView 
}) => {
  const [animateHeart, setAnimateHeart] = useState(false);
  const t = TRANSLATIONS[lang];

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault(); e.stopPropagation();
    setAnimateHeart(true);
    setTimeout(() => setAnimateHeart(false), 300);
    onToggleWishlist(product.id);
  };

  const productName = product?.name?.[lang] || product?.name?.['en'] || '...';

  return (
    <Link 
      to={`/product/${product.id}`}
      className="group relative bg-white dark:bg-slate-900/40 backdrop-blur-xl border border-slate-200 dark:border-white/5 rounded-[2.5rem] overflow-hidden transition-all duration-500 hover:shadow-[0_30px_60px_-15px_rgba(127,19,236,0.2)] hover:-translate-y-2 block"
    >
      <div className="aspect-[4/5] overflow-hidden relative">
        <img 
          src={product.imageUrl} 
          alt={productName} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
        />
        
        {/* Absolute Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

        <button 
          onClick={handleWishlist}
          className={`absolute top-5 right-5 p-3 rounded-2xl backdrop-blur-xl transform ${animateHeart ? 'scale-125' : 'scale-100'} ${isWishlisted ? 'bg-red-500 text-white' : 'bg-white/10 text-white hover:bg-white/20 border border-white/20'}`}
        >
          <svg className="w-5 h-5" fill={isWishlisted ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
          </svg>
        </button>

        {product.isFlashSale && (
          <div className="absolute top-5 left-5 bg-red-600 text-white text-[10px] font-black uppercase tracking-widest px-4 py-2 rounded-xl shadow-lg animate-pulse">
            SALE
          </div>
        )}

        <div className="absolute bottom-6 left-0 right-0 px-6 transform translate-y-10 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
           <button 
              onClick={(e) => { e.preventDefault(); onAddToCart(product); }}
              className="w-full py-4 bg-primary text-white font-black rounded-2xl shadow-xl shadow-primary/30 hover:bg-secondary transition-all"
           >
              {t.addToCart}
           </button>
        </div>
      </div>

      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <span className="text-[10px] font-black uppercase tracking-widest text-primary/70">
            {t[product.category] || product.category}
          </span>
          <div className="flex items-center gap-1">
            <svg className="w-3 h-3 text-amber-400 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
            <span className="text-[10px] font-bold text-slate-400">{product.rating || '4.5'}</span>
          </div>
        </div>
        
        <h4 className="font-black text-lg dark:text-white group-hover:text-primary transition-colors line-clamp-1 mb-4">
          {productName}
        </h4>
        
        <div className="flex items-end gap-2">
            <span className="text-primary dark:text-primary font-black text-2xl">
              {(product.flashSalePrice || product.price || 0).toLocaleString()}
            </span>
            <span className="text-slate-400 font-bold text-xs mb-1">
              {t.iqDinar}
            </span>
            {product.flashSalePrice && (
              <span className="text-slate-400 text-xs line-through mb-1 ml-auto">
                {(product.price || 0).toLocaleString()}
              </span>
            )}
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
