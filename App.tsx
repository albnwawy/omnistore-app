import React, { useState, useEffect, useMemo } from 'react';
import { Language, Product, CartItem, UserProfile, ProductFilters } from './types';
import { PRODUCTS, TRANSLATIONS } from './constants';
import { logout } from './services/firebase';
import ProfileModal from './components/ProfileModal';
import AuthModal from './components/AuthModal';
import AdminDashboard from './components/AdminDashboard';
import Navbar from './components/Navbar';
import ProductList from './components/ProductList';
import ProductDetail from './components/ProductDetail';
import Skeleton from './components/Skeleton';
import CartModal from './components/CartModal';
import FilterModal from './components/FilterModal';
import FlashTimer from './components/FlashTimer';
import AIAssistant from './components/AIAssistant';
import BottomNav from './components/BottomNav';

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

  const handleHome = () => {
    setSelectedProduct(null);
    setIsAdminDashboardOpen(false);
    setIsCartOpen(false);
    setIsFilterOpen(false);
    setIsProfileOpen(false);
    setIsAuthOpen(false);
    setSearchQuery('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const filteredProducts = useMemo(() => {
    let result = PRODUCTS.filter(p => {
      // Defensive check for localized strings
      const name = p?.name?.[lang] || p?.name?.['en'] || '';
      const desc = p?.description?.[lang] || p?.description?.['en'] || '';
      
      const searchMatches = name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            desc.toLowerCase().includes(searchQuery.toLowerCase());
      
      if (!searchMatches) return false;

      if (activeFilters.categories.length > 0 && !activeFilters.categories.includes(p.category)) return false;

      const currentPrice = p.flashSalePrice || p.price;
      if (currentPrice < activeFilters.priceRange[0] || currentPrice > activeFilters.priceRange[1]) return false;

      if (activeFilters.colors && activeFilters.colors.length > 0) {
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
    document.getElementById('product-grid')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className={`min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white transition-colors duration-500 overflow-x-hidden ${lang === 'ar' ? 'font-arabic' : 'font-sans'}`}>
      
      {/* Dynamic Background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-[#7f13ec]/10 blur-[120px] rounded-full animate-blob"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-500/10 blur-[120px] rounded-full animate-blob animation-delay-2000"></div>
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
        onGoHome={handleHome}
        onGoBack={() => {
            if (selectedProduct) setSelectedProduct(null);
            else if (isAdminDashboardOpen) setIsAdminDashboardOpen(false);
            else handleHome();
        }}
        showBack={!!selectedProduct || isAdminDashboardOpen}
      />

      {isAdminDashboardOpen && user ? (
        <AdminDashboard user={user} lang={lang} onClose={() => setIsAdminDashboardOpen(false)} />
      ) : selectedProduct ? (
        <ProductDetail product={selectedProduct} lang={lang} onClose={() => setSelectedProduct(null)} onAddToCart={addToCart} />
      ) : (
        <>
          <section className="relative px-4 pt-24 md:pt-32 pb-12 md:pb-16 overflow-hidden z-10">
            <div className="max-w-7xl mx-auto">
              <div className="relative group overflow-hidden rounded-[2.5rem] aspect-[4/3] sm:aspect-[16/9] md:aspect-[21/9] bg-slate-900 shadow-3xl border border-white/5">
                <img 
                  src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1600" 
                  className="w-full h-full object-cover opacity-70 transition-transform duration-1000 group-hover:scale-110" 
                  alt="Hero" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent flex flex-col justify-end p-8 md:p-20">
                  <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
                    <span className="inline-block px-4 py-1.5 bg-[#7f13ec]/20 backdrop-blur-md border border-[#7f13ec]/30 text-[#7f13ec] rounded-full text-[10px] md:text-xs font-black tracking-widest uppercase mb-6">
                      {t.winterCollection}
                    </span>
                    <h2 className="text-3xl sm:text-5xl md:text-8xl font-black text-white max-w-4xl leading-[1] mb-8 drop-shadow-2xl">
                      {lang === 'en' ? 'Crafted for Perfection' : 'مُصمم للكمال الحقيقي'}
                    </h2>
                    <div className="flex flex-wrap gap-4">
                      <button 
                        onClick={scrollToGrid}
                        className="px-10 py-5 bg-[#7f13ec] text-white rounded-2xl font-black text-lg hover:bg-[#6c11c9] transition-all shadow-2xl shadow-[#7f13ec]/30 active:scale-95"
                      >
                        {t.shopNow}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <main id="product-grid" className="max-w-7xl mx-auto px-4 py-12 relative z-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
              <div className="space-y-4">
                <h3 className="text-3xl md:text-5xl font-black flex items-center gap-4">
                  <span className="w-2 h-10 bg-[#7f13ec] rounded-full"></span>
                  {t.flashSale}
                </h3>
                <div className="glass p-4 rounded-2xl border-slate-200 dark:border-white/5 shadow-sm inline-block">
                  <FlashTimer lang={lang} />
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="flex items-center bg-white/50 dark:bg-slate-900/40 p-1.5 rounded-2xl border border-slate-200 dark:border-white/5 shadow-inner">
                  {['all', 'electronics', 'food', 'fashion'].map((cat) => (
                    <button 
                      key={cat} 
                      onClick={() => setActiveFilters({ ...activeFilters, categories: cat === 'all' ? [] : [cat] })} 
                      className={`px-6 py-2.5 rounded-xl text-sm font-black transition-all ${
                        (cat === 'all' && activeFilters.categories.length === 0) || activeFilters.categories.includes(cat) 
                        ? 'bg-[#7f13ec] text-white shadow-xl shadow-[#7f13ec]/30' 
                        : 'text-slate-500 dark:text-slate-400 hover:text-[#7f13ec]'
                      }`}
                    >
                      {t[cat as keyof typeof t]}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <ProductList 
              products={filteredProducts} 
              lang={lang} 
              isLoading={isLoading}
              onAddToCart={addToCart}
              onQuickView={setSelectedProduct}
              onReset={() => setActiveFilters(INITIAL_FILTERS)}
            />
          </main>
        </>
      )}

      <AIAssistant lang={lang} onSelectProduct={setSelectedProduct} />
      
      <BottomNav 
        lang={lang}
        cartCount={cart.length}
        user={user}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenProfile={() => setIsProfileOpen(true)}
        onGoHome={handleHome}
        onOpenFilters={() => setIsFilterOpen(true)}
        onOpenAdmin={() => setIsAdminDashboardOpen(true)}
      />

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

      {isAuthOpen && <AuthModal lang={lang} onClose={() => setIsAuthOpen(false)} onSuccess={handleLoginSuccess} />}
      {isProfileOpen && user && <ProfileModal user={user} lang={lang} onClose={() => setIsProfileOpen(false)} onUpdate={(updated) => setUser(updated as any)} />}

      <footer className="relative z-10 border-t border-slate-200 dark:border-white/5 bg-white dark:bg-slate-900/30 backdrop-blur-md pt-20 pb-24 md:pb-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-2 space-y-6">
              <h1 className="text-3xl font-black text-[#7f13ec]">{t.storeName}</h1>
              <p className="text-slate-500 dark:text-slate-400 text-sm max-w-sm leading-relaxed">
                {lang === 'en' 
                  ? 'The future of commerce in Iraq. Premium, fast, and intelligent.' 
                  : 'مستقبل التجارة في العراق. جودة عالية، سرعة، وذكاء.'}
              </p>
            </div>
            <div className="space-y-4">
              <h4 className="font-bold text-slate-900 dark:text-white uppercase tracking-widest text-xs">{t.categories}</h4>
              <div className="flex flex-col gap-2">
                {['electronics', 'food', 'fashion'].map(c => (
                  <span key={c} className="text-slate-500 hover:text-[#7f13ec] cursor-pointer transition-colors text-sm">{t[c as keyof typeof t]}</span>
                ))}
              </div>
            </div>
          </div>
          <p className="text-slate-500 text-xs text-center border-t border-slate-200 dark:border-white/5 pt-8">
            © 2024 {t.storeName}. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;