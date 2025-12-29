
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
    const timer = setTimeout(() => setIsLoading(false), 1200);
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

  const toggleWishlist = (id: string) => {
    // Note: in this simplified demo, wishlist is handled locally in ProductCard for animation
    // but the actual state could be stored globally if needed.
  };

  const filteredProducts = useMemo(() => {
    let result = PRODUCTS.filter(p => {
      // Search matches
      const searchMatches = p.name[lang].toLowerCase().includes(searchQuery.toLowerCase()) ||
                            p.description[lang].toLowerCase().includes(searchQuery.toLowerCase());
      if (!searchMatches) return false;

      // Category matches
      if (activeFilters.categories.length > 0 && !activeFilters.categories.includes(p.category)) return false;

      // Price matches
      const currentPrice = p.flashSalePrice || p.price;
      if (currentPrice < activeFilters.priceRange[0] || currentPrice > activeFilters.priceRange[1]) return false;

      // Color matches
      if (activeFilters.colors.length > 0) {
        const hasColor = p.colors?.some(c => activeFilters.colors.includes(c));
        if (!hasColor) return false;
      }

      // Size matches
      if (activeFilters.sizes.length > 0) {
        const hasSize = p.sizes?.some(s => activeFilters.sizes.includes(s));
        if (!hasSize) return false;
      }

      // Rating matches
      if (activeFilters.minRating > 0 && (p.rating || 0) < activeFilters.minRating) return false;

      // Sale matches
      if (activeFilters.onSale && !p.isFlashSale) return false;

      // New Arrival matches
      if (activeFilters.isNewArrival && !p.isNewArrival) return false;

      return true;
    });

    // Sort
    result.sort((a, b) => {
      const priceA = a.flashSalePrice || a.price;
      const priceB = b.flashSalePrice || b.price;

      switch (activeFilters.sortBy) {
        case 'priceAsc': return priceA - priceB;
        case 'priceDesc': return priceB - priceA;
        case 'rating': return (b.rating || 0) - (a.rating || 0);
        case 'newest':
        default: return Number(b.id) - Number(a.id); // Simple fallback sort
      }
    });

    return result;
  }, [searchQuery, lang, activeFilters]);

  return (
    <div className={`min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white selection:bg-indigo-500 selection:text-white transition-colors duration-300 ${lang === 'ar' ? 'font-arabic' : 'font-sans'}`}>
      {/* Background Effect */}
      <div className="fixed inset-0 pointer-events-none opacity-40 dark:opacity-100">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/20 blur-[120px] rounded-full animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/20 blur-[120px] rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>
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
        <section className="relative px-4 py-8 md:py-16 overflow-hidden">
          {isLoading ? ( <Skeleton variant="image" className="max-w-7xl mx-auto aspect-[21/9]" /> ) : (
            <div className="max-w-7xl mx-auto rounded-3xl overflow-hidden aspect-[21/9] bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/5 shadow-2xl relative group">
              <img src="https://picsum.photos/seed/winter/1200/500" className="w-full h-full object-cover opacity-80 dark:opacity-60 transition-transform group-hover:scale-105" alt="" />
              <div className="absolute inset-0 bg-gradient-to-t from-white/90 dark:from-slate-950/80 to-transparent flex flex-col justify-end p-8 md:p-16">
                <span className="text-indigo-600 dark:text-indigo-400 font-bold tracking-widest uppercase text-sm mb-4 animate-bounce">{t.winterCollection}</span>
                <h2 className="text-4xl md:text-7xl font-black text-slate-900 dark:text-white max-w-2xl leading-tight mb-8">
                  {lang === 'en' ? 'Welcome to OmniStore Iraq' : 'مرحباً بكم في OmniStore العراق'}
                </h2>
                <button className="w-fit px-8 py-4 bg-indigo-600 dark:bg-white text-white dark:text-slate-950 rounded-full font-bold hover:bg-indigo-700 dark:hover:bg-indigo-500 dark:hover:text-white transition-all transform hover:scale-105 shadow-xl shadow-indigo-600/20">{t.shopNow}</button>
              </div>
            </div>
          )}
        </section>
      )}

      <main className="max-w-7xl mx-auto px-4 py-12">
        {!selectedProduct && (
          <>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
              <div className="flex items-center gap-4">
                <h3 className="text-2xl font-bold flex items-center gap-2 dark:text-white">
                  <span className="w-3 h-3 bg-red-500 rounded-full animate-ping"></span>
                  {t.flashSale}
                </h3>
              </div>
              
              <div className="flex items-center gap-4">
                {/* Category Pills */}
                <div className="flex items-center bg-white dark:bg-slate-900/50 p-1 rounded-xl border border-slate-200 dark:border-white/5 shadow-sm">
                  {['all', 'electronics', 'food', 'fashion'].map((cat) => (
                    <button 
                      key={cat} 
                      onClick={() => setActiveFilters({ ...activeFilters, categories: cat === 'all' ? [] : [cat] })} 
                      className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${
                        (cat === 'all' && activeFilters.categories.length === 0) || activeFilters.categories.includes(cat) 
                        ? 'bg-indigo-600 text-white shadow-lg' 
                        : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      {t[cat as keyof typeof t]}
                    </button>
                  ))}
                </div>
                
                {/* Desktop Filter Toggle */}
                <button 
                  onClick={() => setIsFilterOpen(true)}
                  className="p-3 bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-white transition-all shadow-sm flex items-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"/></svg>
                  <span className="hidden md:inline font-bold text-sm">{t.filters}</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {isLoading ? ( Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} variant="card" />) ) : (
                filteredProducts.length > 0 ? (
                  filteredProducts.map(p => (
                    <ProductCard 
                      key={p.id} 
                      product={p} 
                      lang={lang} 
                      onAddToCart={addToCart} 
                      onToggleWishlist={toggleWishlist} 
                      isWishlisted={false} // Demo state
                      onQuickView={setSelectedProduct} 
                    />
                  ))
                ) : (
                  <div className="col-span-full py-20 text-center">
                    <p className="text-slate-400 text-lg">{lang === 'en' ? 'No products found matching your filters.' : 'لا توجد منتجات تطابق اختياراتك.'}</p>
                    <button 
                      onClick={() => setActiveFilters(INITIAL_FILTERS)}
                      className="mt-4 text-indigo-600 dark:text-indigo-400 font-bold hover:underline"
                    >
                      {t.reset}
                    </button>
                  </div>
                )
              )}
            </div>
          </>
        )}
      </main>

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

      <footer className="max-w-7xl mx-auto px-4 py-12 border-t border-slate-200 dark:border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-slate-500 text-sm">© 2024 {t.storeName}. {lang === 'en' ? 'Crafted for Iraq.' : 'صنع للعراق.'}</p>
        <div className="flex gap-6">
           <span className="text-slate-400 text-sm hover:text-indigo-600 cursor-pointer transition-colors">Facebook</span>
           <span className="text-slate-400 text-sm hover:text-indigo-600 cursor-pointer transition-colors">Instagram</span>
           <span className="text-slate-400 text-sm hover:text-indigo-600 cursor-pointer transition-colors">WhatsApp</span>
        </div>
      </footer>
    </div>
  );
};

export default App;
