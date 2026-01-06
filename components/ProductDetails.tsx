
import { useEffect, useState, useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Product, Language } from '../types';
import { TRANSLATIONS, PRODUCTS } from '../constants';

// Added missing interface for component props
interface ProductDetailsProps {
  lang: Language;
  onAddToCart: (product: Product) => void;
}

export const ProductDetails = ({ lang, onAddToCart }: ProductDetailsProps) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const t = TRANSLATIONS[lang];
  
  const [activeImage, setActiveImage] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);

  const product = useMemo(() => PRODUCTS.find(p => p.id === id), [id]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setActiveImage(0);
  }, [id]);

  if (!product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-8 text-center">
        <h2 className="text-2xl font-black mb-4 dark:text-white">
          {lang === 'ar' ? 'عذراً، المنتج غير موجود' : 'Oops! Product Not Found'}
        </h2>
        <button onClick={() => navigate('/')} className="px-8 py-3 bg-primary text-white rounded-2xl font-bold shadow-lg">
          {lang === 'ar' ? 'العودة للرئيسية' : 'Back to Home'}
        </button>
      </div>
    );
  }

  const gallery = product.gallery && product.gallery.length > 0 ? product.gallery : [product.imageUrl];
  const productName = product.name[lang] || product.name['en'];
  const productDesc = product.description[lang] || product.description['en'];
  const currentPrice = product.flashSalePrice || product.price;

  const handleNext = () => setActiveImage((prev) => (prev + 1) % gallery.length);
  const handlePrev = () => setActiveImage((prev) => (prev - 1 + gallery.length) % gallery.length);

  // Swipe logic
  const onTouchStart = (e: React.TouchEvent) => setTouchStart(e.targetTouches[0].clientX);
  const onTouchEnd = (e: React.TouchEvent) => {
    if (!touchStart) return;
    const touchEnd = e.changedTouches[0].clientX;
    if (touchStart - touchEnd > 50) handleNext();
    if (touchStart - touchEnd < -50) handlePrev();
    setTouchStart(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 md:py-12 animate-in fade-in duration-500">
      <div className="mb-8">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-slate-500 hover:text-primary font-bold transition-colors group"
        >
          <svg className={`w-5 h-5 transition-transform group-hover:-translate-x-1 ${lang === 'ar' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10 19l-7-7m0 0l7-7m-7 7h18"/>
          </svg>
          {lang === 'ar' ? 'رجوع' : 'Back'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
        {/* Advanced Gallery Section */}
        <div className="space-y-6">
          <div 
            className="aspect-square rounded-[2.5rem] overflow-hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/5 shadow-2xl relative group touch-none"
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            {/* Main Image Slider */}
            <div className="w-full h-full relative">
              {gallery.map((img, idx) => (
                <img 
                  key={idx}
                  src={img} 
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${activeImage === idx ? 'opacity-100' : 'opacity-0'}`}
                  alt="" 
                />
              ))}
            </div>

            {/* Navigation Arrows */}
            <button 
              onClick={handlePrev} 
              className={`absolute top-1/2 -translate-y-1/2 ${lang === 'ar' ? 'right-4' : 'left-4'} p-3 bg-white/10 backdrop-blur-md rounded-full text-white hover:bg-primary transition-all opacity-0 group-hover:opacity-100 hidden md:block`}
            >
              <svg className={`w-6 h-6 ${lang === 'ar' ? '' : 'rotate-180'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7"/></svg>
            </button>
            <button 
              onClick={handleNext} 
              className={`absolute top-1/2 -translate-y-1/2 ${lang === 'ar' ? 'left-4' : 'right-4'} p-3 bg-white/10 backdrop-blur-md rounded-full text-white hover:bg-primary transition-all opacity-0 group-hover:opacity-100 hidden md:block`}
            >
              <svg className={`w-6 h-6 ${lang === 'ar' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7"/></svg>
            </button>

            {/* Sale Badge */}
            {product.isFlashSale && (
              <span className="absolute top-6 right-6 bg-red-600 text-white px-4 py-2 rounded-xl font-black text-sm shadow-xl">
                {t.flashSale}
              </span>
            )}

            {/* Pagination Dots */}
            <div className="absolute bottom-6 inset-x-0 flex justify-center gap-2">
              {gallery.map((_, idx) => (
                <button 
                  key={idx} 
                  onClick={() => setActiveImage(idx)}
                  className={`h-1.5 transition-all rounded-full ${activeImage === idx ? 'w-8 bg-primary' : 'w-2 bg-white/30'}`}
                />
              ))}
            </div>
          </div>
          
          {/* Thumbnails */}
          <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
            {gallery.map((img, idx) => (
              <button 
                key={idx} 
                onClick={() => setActiveImage(idx)}
                className={`w-20 h-20 rounded-2xl bg-slate-100 dark:bg-slate-900 border-2 transition-all overflow-hidden shrink-0 ${activeImage === idx ? 'border-primary opacity-100 scale-105' : 'border-transparent opacity-50'}`}
              >
                <img src={img} className="w-full h-full object-cover" alt="" />
              </button>
            ))}
          </div>
        </div>

        {/* Info Section */}
        <div className="flex flex-col justify-center">
          <div className="mb-6">
            <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-[10px] font-black uppercase tracking-widest mb-4">
              {t[product.category] || product.category}
            </span>
            <h1 className="text-3xl md:text-5xl font-black dark:text-white leading-tight mb-4">
              {productName}
            </h1>
            <div className="flex items-center gap-4 text-slate-500">
               <div className="flex text-amber-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg key={i} className={`w-5 h-5 ${i < Math.floor(product.rating || 4.5) ? 'fill-current' : 'text-slate-300 dark:text-slate-700'}`} viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                    </svg>
                  ))}
               </div>
               <span className="text-sm font-bold">({product.rating || '4.8'})</span>
            </div>
          </div>

          <div className="mb-8">
            <div className="flex items-center gap-4 flex-wrap">
              <span className="text-4xl font-black text-primary">
                {(currentPrice || 0).toLocaleString()} {t.iqDinar}
              </span>
              {product.flashSalePrice && (
                <span className="text-xl text-slate-400 line-through decoration-red-500/50">
                  {(product.price || 0).toLocaleString()}
                </span>
              )}
            </div>
          </div>

          <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed mb-10 max-w-xl italic">
            {productDesc}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <button 
              onClick={() => onAddToCart(product)}
              className="flex-1 py-5 bg-primary hover:bg-secondary text-white rounded-[1.5rem] font-black text-lg transition-all shadow-2xl shadow-primary/30 active:scale-95 flex items-center justify-center gap-3"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/></svg>
              {t.addToCart}
            </button>
          </div>

          {product.specs && (
            <div className="grid grid-cols-2 gap-6 pt-8 border-t border-slate-200 dark:border-white/5">
              {Object.entries(product.specs).map(([key, val]) => (
                <div key={key}>
                  <span className="text-[10px] uppercase font-black tracking-widest text-slate-400 block mb-1">{key}</span>
                  <span className="text-sm font-bold dark:text-white">{val}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
