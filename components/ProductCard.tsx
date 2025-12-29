import React, { useState } from 'react';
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
    e.stopPropagation();
    setAnimateHeart(true);
    setTimeout(() => setAnimateHeart(false), 300);
    onToggleWishlist(product.id);
  };

  const productName = product?.name?.[lang] || product?.name?.['en'] || '...';
  const productDesc = product?.description?.[lang] || product?.description?.['en'] || '';

  return (
    <div 
      onClick={() => onQuickView(product)}
      className="group relative bg-slate-900/40 backdrop-blur-md border border-white/5 rounded-2xl overflow-hidden hover:border-indigo-500/50 transition-all hover:translate-y-[-4px] cursor-pointer"
    >
      <div className="aspect-square overflow-hidden relative">
        <img src={product.imageUrl} alt={productName} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
        
        <button 
          onClick={handleWishlist}
          className={`absolute top-4 right-4 p-2 rounded-full backdrop-blur-md transition-all transform ${animateHeart ? 'scale-150' : 'scale-100'} ${isWishlisted ? 'bg-red-500 text-white' : 'bg-black/40 text-white/70 hover:text-white'}`}
        >
          <svg className="w-5 h-5" fill={isWishlisted ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24"><path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>
        </button>

        {product.isFlashSale && (
          <span className="absolute bottom-4 left-4 bg-red-600 text-white text-[10px] font-black uppercase tracking-tighter px-2 py-1 rounded">Flash</span>
        )}
      </div>

      <div className="p-5">
        <h4 className="font-bold text-lg mb-1 truncate text-white">{productName}</h4>
        <p className="text-slate-400 text-xs mb-4 line-clamp-1">{productDesc}</p>
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            {product.flashSalePrice ? (
              <>
                <span className="text-indigo-400 font-black text-xl">{product.flashSalePrice.toLocaleString()} {t.iqDinar}</span>
                <span className="text-slate-500 text-xs line-through">{product.price.toLocaleString()}</span>
              </>
            ) : (
              <span className="text-white font-black text-xl">{product.price.toLocaleString()} {t.iqDinar}</span>
            )}
          </div>
          <button 
            onClick={(e) => { e.stopPropagation(); onAddToCart(product); }}
            className="p-3 bg-white text-slate-950 rounded-xl hover:bg-indigo-500 hover:text-white transition-all shadow-xl active:scale-95"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"/></svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;