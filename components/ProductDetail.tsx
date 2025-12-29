
import React, { useEffect, useState } from 'react';
import { Product, Language } from '../types';
import { TRANSLATIONS, PRODUCTS } from '../constants';

interface ProductDetailProps {
  product: Product;
  lang: Language;
  onClose: () => void;
  onAddToCart: (p: Product) => void;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ product, lang, onClose, onAddToCart }) => {
  const [recentlyViewed, setRecentlyViewed] = useState<Product[]>([]);
  const t = TRANSLATIONS[lang];

  // Recently Viewed Logic
  useEffect(() => {
    const stored = localStorage.getItem('recentlyViewed');
    let ids: string[] = stored ? JSON.parse(stored) : [];
    
    // Update local storage
    const newIds = [product.id, ...ids.filter(id => id !== product.id)].slice(0, 5);
    localStorage.setItem('recentlyViewed', JSON.stringify(newIds));

    // Fetch product objects for display
    const viewedProducts = newIds
      .map(id => PRODUCTS.find(p => p.id === id))
      .filter((p): p is Product => !!p && p.id !== product.id);
    
    setRecentlyViewed(viewedProducts);
    
    // Scroll to top on load
    window.scrollTo(0, 0);
  }, [product.id]);

  return (
    <div className={`fixed inset-0 z-[120] bg-slate-950 overflow-y-auto ${lang === 'ar' ? 'font-arabic' : ''}`} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      {/* Desktop Close Button */}
      <button onClick={onClose} className="fixed top-6 right-6 z-[130] p-3 bg-slate-900/80 backdrop-blur-md rounded-full text-white border border-white/10 hover:bg-indigo-600 transition-all shadow-2xl">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/></svg>
      </button>

      <div className="max-w-6xl mx-auto px-4 pt-8 pb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          {/* Image Display */}
          <div className="relative aspect-square rounded-3xl overflow-hidden border border-white/5 shadow-2xl">
            <img src={product.imageUrl} alt={product.name[lang]} className="w-full h-full object-cover" />
            {product.isFlashSale && (
              <div className="absolute top-6 left-6 bg-red-600 text-white px-4 py-2 rounded-lg font-black uppercase tracking-widest text-sm shadow-xl">
                {t.flashSale}
              </div>
            )}
          </div>

          {/* Info Section */}
          <div className="flex flex-col justify-center">
            <span className="text-indigo-400 font-bold tracking-widest uppercase text-xs mb-4">{t[product.category]}</span>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6 leading-tight">
              {product.name[lang]}
            </h2>
            <p className="text-slate-400 text-lg mb-8 leading-relaxed max-w-xl">
              {product.description[lang]}
            </p>

            <div className="flex flex-col mb-8">
              {product.flashSalePrice ? (
                <div className="flex items-center gap-4">
                  <span className="text-white font-black text-4xl">
                    {product.flashSalePrice.toLocaleString()} {t.iqDinar}
                  </span>
                  <span className="text-slate-500 text-xl line-through decoration-red-500/50">
                    {product.price.toLocaleString()}
                  </span>
                </div>
              ) : (
                <span className="text-white font-black text-4xl">
                  {product.price.toLocaleString()} {t.iqDinar}
                </span>
              )}
            </div>

            {/* Desktop Add to Cart */}
            <button 
              onClick={() => onAddToCart(product)}
              className="hidden md:flex w-full max-w-sm py-5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl font-bold transition-all shadow-2xl shadow-indigo-600/20 items-center justify-center gap-3 active:scale-95"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/></svg>
              {t.addToCart}
            </button>
          </div>
        </div>

        {/* Recently Viewed Section */}
        {recentlyViewed.length > 0 && (
          <div className="border-t border-white/5 pt-12">
            <h3 className="text-xl font-bold text-white mb-8">
              {lang === 'en' ? 'Recently Viewed' : 'منتجات شاهدتها مؤخراً'}
            </h3>
            <div className="flex gap-6 overflow-x-auto pb-6 scrollbar-hide snap-x">
              {recentlyViewed.map(p => (
                <div key={p.id} className="min-w-[200px] snap-start bg-slate-900/40 rounded-2xl p-4 border border-white/5 hover:border-indigo-500/30 transition-all cursor-pointer" onClick={() => window.scrollTo(0,0)}>
                  <img src={p.imageUrl} className="w-full h-32 object-cover rounded-xl mb-3" alt="" />
                  <h4 className="font-bold text-sm text-white truncate">{p.name[lang]}</h4>
                  <p className="text-indigo-400 font-bold text-sm mt-1">{(p.flashSalePrice || p.price).toLocaleString()} {t.iqDinar}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Mobile Sticky Add to Cart */}
      <div className="fixed bottom-0 left-0 right-0 z-[130] p-4 md:hidden bg-slate-950/80 backdrop-blur-xl border-t border-white/10">
        <button 
          onClick={() => onAddToCart(product)}
          className="w-full py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-2xl font-black text-lg shadow-2xl active:scale-95"
        >
          {t.addToCart} - {(product.flashSalePrice || product.price).toLocaleString()} {t.iqDinar}
        </button>
      </div>
    </div>
  );
};

export default ProductDetail;
