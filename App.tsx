
import React, { useState, useEffect, useMemo } from 'react';
import { Language, Product, CartItem, UserProfile, ProductFilters } from './types';
import { PRODUCTS, TRANSLATIONS } from './constants';
import { logout } from './services/firebase';
import ProfileModal from './components/ProfileModal';
import AuthModal from './components/AuthModal';
import AdminDashboard from './components/AdminDashboard';
import Navbar from './components/Navbar';
import ProductCard from './components/ProductCard';
import ProductDetail from './components/ProductDetail';
import Skeleton from './components/Skeleton';
import CartModal from './components/CartModal';
import FilterModal from './components/FilterModal';
import FlashTimer from './components/FlashTimer';
import AIAssistant from './components/AIAssistant';

const INITIAL_FILTERS: ProductFilters = {
  categories: [],
  priceRange: [0, 1000000],
  brands: [],
  colors: [],
  sizes: [],
  minRating: 0,
  isNewArrival: false,
  onSale: false,
  sortBy: 'newest'
};

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('en');
  const [user, setUser] = useState<(UserProfile & { isDemo?: boolean }) | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isAdminDashboardOpen, setIsAdminDashboardOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilters, setActiveFilters] = useState<ProductFilters>(INITIAL_FILTERS);
  const [showAuthWarning, setShowAuthWarning] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('theme') === 'dark' || 
           (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
  });

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    // Artificial load to show premium skeleton
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.body.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  const handleLoginSuccess = (profile: UserProfile & { isDemo?: boolean }) => {
    setUser(profile);
    if (profile.isDemo) {
      setShowAuthWarning(true);
      setTimeout(() => setShowAuthWarning(false), 8000);
    }
  };

  const handleLogout = () => {
    logout();
    setUser(null);
    setIsAdminDashboardOpen(false);
  };

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateCartQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => 
      item.id === id ? { ...item, quantity: Math.max(0, item.quantity + delta) } : item
    ).filter(item => item.quantity > 0));
  };

  const filteredProducts = useMemo(() => {
    let result = PRODUCTS.filter(p => {
      const searchMatches = p.name[lang].toLowerCase().includes(searchQuery.toLowerCase()) ||
                            p.description[lang].toLowerCase().includes(searchQuery.toLowerCase());
      if (!searchMatches) return false;

      if (activeFilters.categories.length > 0 && !activeFilters.categories.includes(p.category)) return false;

      const currentPrice = p.flashSalePrice || p.price;
      if (currentPrice < activeFilters.priceRange[0] || currentPrice > activeFilters.priceRange[1]) return false;

      if (activeFilters.colors.length > 0) {
        const hasColor = p.colors?.some(c => activeFilters.colors.includes(c));
        if (!hasColor) return false;
      }

      if (activeFilters.minRating > 0 && (p.rating || 0) < activeFilters.minRating) return false;
      if (activeFilters.onSale && !p.isFlashSale) return false;
      if (activeFilters.isNewArrival && !p.isNewArrival) return false;

      return true;
    });

    result.sort((a, b) => {
      const priceA = a.flashSalePrice || a.price;
      const priceB = b.flashSalePrice || b.price;
      switch (activeFilters.sortBy) {
        case 'priceAsc': return priceA - priceB;
        case 'priceDesc': return priceB - priceA;
        case 'rating': return (b.rating || 0) - (a.rating || 0);
        case 'newest':
        default: return Number(b.id) - Number(a.id);
      }
    });

    return result;
  }, [searchQuery, lang, activeFilters]);

  const scrollToGrid = () => {
    document.getElementById('product-grid')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className={`min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white transition-colors duration-500 ${lang === 'ar' ? 'font-arabic' : 'font-sans'}`}>
      {/* Background Blobs */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-500/10 blur-[120px] rounded-full animate-blob"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-500/10 blur-[120px] rounded-full animate-blob animation-delay-2000"></div>
        <div className="absolute top-[30%] right-[10%] w-[30%] h-[30%] bg-blue-500/10 blur-[100px] rounded-full animate-blob animation-delay-4000"></div>
      </div>

      <Navbar 
        lang={lang} setLang={setLang} user={user} cartCount={cart.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenProfile={() => setIsProfileOpen(true)}
        onOpenAuth={() => setIsAuthOpen(true)}
        onOpenAdmin={() => setIsAdminDashboardOpen(true)}
        onLogout={handleLogout}
        searchQuery={searchQuery} setSearchQuery={setSearchQuery}
        darkMode={darkMode} toggleDarkMode={() => setDarkMode(!darkMode)}
        onOpenFilters={() => setIsFilterOpen(true)}
      />

      {showAuthWarning && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[70] w-full max-w-md animate-in fade-in slide-in-from-top-4">
          <div className="mx-4 p-4 bg-amber-500/10 backdrop-blur-md border border-amber-500/50 rounded-2xl flex gap-4 shadow-2xl">
            <div className="p-2 bg-amber-500/20 rounded-full h-fit text-amber-500"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg></div>
            <div><h4 className="font-bold text-amber-700 dark:text-amber-200 text-sm">Demo Mode</h4><p className="text-amber-600 dark:text-amber-200/70 text-xs mt-1">Admin features active for testing.</p></div>
          </div>
        </div>
      )}

      {!selectedProduct && (
        <section className="relative px-4 pt-8 md:pt-12 pb-16 overflow-hidden z-10">
          <div className="max-w-7xl mx-auto">
            {isLoading ? ( 
              <Skeleton variant="image" className="w-full aspect-[16/9] md:aspect-[21/9] rounded-[2.5rem]" /> 
            ) : (
              <div className="relative group overflow-hidden rounded-[2.5rem] aspect-[16/9] md:aspect-[21/9] bg-slate-900 shadow-3xl border border-white/5">
                <img 
                  src="https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&q=80&w=1600" 
                  className="w-full h-full object-cover opacity-60 transition-transform duration-1000 group-hover:scale-110" 
                  alt="Hero" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent flex flex-col justify-end p-8 md:p-20">
                  <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
                    <span className="inline-block px-4 py-1.5 bg-indigo-600/20 backdrop-blur-md border border-indigo-500/30 text-indigo-400 rounded-full text-xs font-black tracking-widest uppercase mb-6">
                      {t.winterCollection}
                    </span>
                    <h2 className="text-4xl md:text-7xl font-black text-white max-w-3xl leading-[1.1] mb-8 drop-shadow-2xl">
                      {lang === 'en' ? 'Exclusive Shopping Reimagined' : 'تسوق حصري برؤية جديدة'}
                    </h2>
                    <div className="flex flex-wrap gap-4">
                      <button 
                        onClick={scrollToGrid}
                        className="px-8 md:px-12 py-4 md:py-5 bg-white text-slate-950 rounded-2xl font-black text-sm md:text-lg hover:bg-indigo-500 hover:text-white transition-all shadow-xl active:scale-95"
                      >
                        {t.shopNow}
                      </button>
                      <button 
                        className="px-8 md:px-10 py-4 md:py-5 bg-white/10 backdrop-blur-md border border-white/10 text-white rounded-2xl font-black text-sm md:text-lg hover:bg-white/20 transition-all active:scale-95"
                      >
                        {lang === 'en' ? 'Explore More' : 'اكتشف المزيد'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      <main id="product-grid" className="max-w-7xl mx-auto px-4 py-12 relative z-10">
        {!selectedProduct && (
          <>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
              <div className="space-y-4 animate-in fade-in slide-in-from-right-8 duration-500">
                <h3 className="text-3xl md:text-4xl font-black flex items-center gap-3">
                  <span className="w-2 h-8 bg-indigo-600 rounded-full"></span>
                  {t.flashSale}
                </h3>
                <div className="bg-white dark:bg-slate-900/50 p-4 rounded-2xl border border-slate-200 dark:border-white/5 shadow-sm inline-block">
                  <FlashTimer lang={lang} />
                </div>
              </div>
              
              <div className="flex flex-wrap items-center gap-4 animate-in fade-in slide-in-from-left-8 duration-500">
                <div className="flex items-center bg-white dark:bg-slate-900/40 p-1.5 rounded-2xl border border-slate-200 dark:border-white/5 shadow-inner">
                  {['all', 'electronics', 'food', 'fashion'].map((cat) => (
                    <button 
                      key={cat} 
                      onClick={() => setActiveFilters({ ...activeFilters, categories: cat === 'all' ? [] : [cat] })} 
                      className={`px-6 py-2.5 rounded-xl text-sm font-black transition-all ${
                        (cat === 'all' && activeFilters.categories.length === 0) || activeFilters.categories.includes(cat) 
                        ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-600/30' 
                        : 'text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-white'
                      }`}
                    >
                      {t[cat as keyof typeof t]}
                    </button>
                  ))}
                </div>
                
                <button 
                  onClick={() => setIsFilterOpen(true)}
                  className="p-3.5 bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-white/5 rounded-2xl text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-white transition-all shadow-sm flex items-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"/></svg>
                  <span className="hidden md:inline font-black text-sm uppercase tracking-wider">{t.filters}</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {isLoading ? ( 
                Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} variant="card" />) 
              ) : (
                filteredProducts.length > 0 ? (
                  filteredProducts.map((p, i) => (
                    <div key={p.id} className="animate-in fade-in slide-in-from-bottom-8" style={{ animationDelay: `${i * 100}ms` }}>
                      <ProductCard 
                        product={p} 
                        lang={lang} 
                        onAddToCart={addToCart} 
                        onToggleWishlist={() => {}} 
                        isWishlisted={false}
                        onQuickView={setSelectedProduct} 
                      />
                    </div>
                  ))
                ) : (
                  <div className="col-span-full py-32 text-center glass rounded-[3rem] border-dashed border-slate-300 dark:border-white/10">
                    <div className="max-w-xs mx-auto space-y-4">
                      <div className="w-20 h-20 bg-slate-200 dark:bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6">
                        <svg className="w-10 h-10 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
                      </div>
                      <p className="text-slate-500 dark:text-slate-400 text-lg font-bold">{lang === 'en' ? 'No products found.' : 'لا توجد نتائج.'}</p>
                      <button 
                        onClick={() => setActiveFilters(INITIAL_FILTERS)}
                        className="px-8 py-3 bg-indigo-600 text-white font-black rounded-2xl hover:bg-indigo-500 transition-all shadow-lg"
                      >
                        {t.reset}
                      </button>
                    </div>
                  </div>
                )
              )}
            </div>
          </>
        )}
      </main>

      <AIAssistant lang={lang} onSelectProduct={setSelectedProduct} />

      {isCartOpen && (
        <CartModal 
          cart={cart} lang={lang} user={user} onClose={() => setIsCartOpen(false)}
          onUpdateQuantity={updateCartQuantity}
          onCheckoutSuccess={() => { setCart([]); setIsCartOpen(false); }}
          onOpenAuth={() => setIsAuthOpen(true)}
          onOpenProfile={() => setIsProfileOpen(true)}
        />
      )}

      {isFilterOpen && (
        <FilterModal 
          lang={lang} 
          onClose={() => setIsFilterOpen(false)} 
          filters={activeFilters} 
          onApply={(f) => { setActiveFilters(f); setIsFilterOpen(false); }}
        />
      )}

      {selectedProduct && <ProductDetail product={selectedProduct} lang={lang} onClose={() => setSelectedProduct(null)} onAddToCart={addToCart} />}
      {isAuthOpen && <AuthModal lang={lang} onClose={() => setIsAuthOpen(false)} onSuccess={handleLoginSuccess} />}
      {isProfileOpen && user && <ProfileModal user={user} lang={lang} onClose={() => setIsProfileOpen(false)} onUpdate={(updated) => setUser(updated as any)} />}
      {isAdminDashboardOpen && user && <AdminDashboard user={user} lang={lang} onClose={() => setIsAdminDashboardOpen(false)} />}

      <footer className="relative z-10 border-t border-slate-200 dark:border-white/5 bg-white dark:bg-slate-900/30 backdrop-blur-md pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2 space-y-6">
              <h1 className="text-3xl font-black bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400 bg-clip-text text-transparent">{t.storeName}</h1>
              <p className="text-slate-500 dark:text-slate-400 text-sm max-w-sm leading-relaxed">
                {lang === 'en' 
                  ? 'Redefining the shopping experience in Iraq with premium products and world-class technology.' 
                  : 'إعادة تعريف تجربة التسوق في العراق بمنتجات فاخرة وتقنيات عالمية.'}
              </p>
            </div>
            <div className="space-y-4">
              <h4 className="font-bold text-white uppercase tracking-widest text-xs">{t.categories}</h4>
              <div className="flex flex-col gap-2">
                {['electronics', 'food', 'fashion'].map(c => (
                  <span key={c} className="text-slate-500 dark:text-slate-400 text-sm hover:text-indigo-500 cursor-pointer transition-colors">{t[c as keyof typeof t]}</span>
                ))}
              </div>
            </div>
            <div className="space-y-4">
              <h4 className="font-bold text-white uppercase tracking-widest text-xs">{t.socialMedia}</h4>
              <div className="flex gap-4">
                 {['facebook', 'instagram', 'whatsapp'].map(social => (
                   <div key={social} className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-white/5 flex items-center justify-center hover:bg-indigo-600 hover:text-white transition-all cursor-pointer">
                     <span className="sr-only">{social}</span>
                     <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91 0.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025.797-.222 1.653-.333 2.504-.337.851.004 1.707.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12c0-5.523-4.477-10-10-10z"/></svg>
                   </div>
                 ))}
              </div>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-200 dark:border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-xs font-bold uppercase tracking-widest">
            <p>© 2024 {t.storeName}. Crafted for Baghdad with love.</p>
            <div className="flex gap-8">
              <span className="hover:text-white cursor-pointer transition-colors">Privacy Policy</span>
              <span className="hover:text-white cursor-pointer transition-colors">Terms of Service</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
