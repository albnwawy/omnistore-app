
import { useState, useEffect, useMemo } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { Language, Product, CartItem, UserProfile } from './types';
import { PRODUCTS, TRANSLATIONS, CATEGORIES } from './constants';
import { auth, getUserData, logoutUser, toggleWishlistItem } from './services/firebase';
import { onAuthStateChanged } from 'https://www.gstatic.com/firebasejs/10.7.0/firebase-auth.js';

// Components
import ProfileModal from './components/ProfileModal';
import AuthModal from './components/AuthModal';
import AdminDashboard from './components/AdminDashboard';
import Navbar from './components/Navbar';
import ProductList from './components/ProductList';
import { ProductDetails } from './components/ProductDetails';
import CartModal from './components/CartModal';
import AIAssistant from './components/AIAssistant';
import BottomNav from './components/BottomNav';
import FilterModal from './components/FilterModal';
import FlashTimer from './components/FlashTimer';

const App = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [lang, setLang] = useState<Language>('ar');
  const [user, setUser] = useState<UserProfile | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [darkMode, setDarkMode] = useState(true);

  const isAdminPath = useMemo(() => location.pathname.toLowerCase().startsWith('/admin'), [location.pathname]);
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        const userData = await getUserData(firebaseUser.uid);
        setUser(userData);
      } else {
        setUser(null);
      }
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    document.body.dir = lang === 'ar' ? 'rtl' : 'ltr';
    if (darkMode) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [lang, darkMode]);

  const handleToggleWishlist = async (productId: string) => {
    if (!user) { setIsAuthOpen(true); return; }
    const isWishlisted = user.wishlist?.includes(productId);
    const newWishlist = isWishlisted 
      ? user.wishlist?.filter(id => id !== productId)
      : [...(user.wishlist || []), productId];
    setUser({ ...user, wishlist: newWishlist });
    try { await toggleWishlistItem(user.uid, productId, !!isWishlisted); } catch (err) {
      const syncUser = await getUserData(user.uid);
      setUser(syncUser);
    }
  };

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  // Sections Data
  const newArrivals = PRODUCTS.filter(p => p.isNewArrival);
  const bestSellers = PRODUCTS.filter(p => p.rating && p.rating >= 4.8);
  const flashSales = PRODUCTS.filter(p => p.isFlashSale);

  return (
    <div className={`min-h-screen w-full bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white flex flex-col transition-all ${lang === 'ar' ? 'font-arabic' : 'font-sans'}`}>
      
      {!isAdminPath && (
        <Navbar 
          lang={lang} setLang={setLang} user={user} 
          cartCount={cart.reduce((sum, i) => sum + i.quantity, 0)}
          onOpenCart={() => setIsCartOpen(true)}
          onOpenProfile={() => setIsProfileOpen(true)}
          onOpenAuth={() => setIsAuthOpen(true)}
          onOpenAdmin={() => navigate('/admin')}
          onLogout={() => { logoutUser(); setUser(null); navigate('/'); }}
          searchQuery={searchQuery} setSearchQuery={setSearchQuery}
          darkMode={darkMode} toggleDarkMode={() => setDarkMode(!darkMode)}
          onOpenFilters={() => setIsFilterOpen(true)} 
          onGoHome={() => navigate('/')}
          onGoBack={() => navigate(-1)}
          showBack={location.pathname !== '/' && location.pathname !== ''}
        />
      )}

      <div className={`relative z-10 flex-1 flex flex-col ${!isAdminPath ? 'pt-24' : ''}`}>
        <Routes>
          <Route path="/" element={
            <main className="w-full space-y-24 pb-32">
              {/* 1. Hero Section (Inspiration) */}
              <section className="relative h-[85vh] w-full overflow-hidden">
                <div className="absolute inset-0">
                  <img src="https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?w=1600" className="w-full h-full object-cover" alt="" />
                  <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/40 to-transparent"></div>
                </div>
                <div className="relative h-full max-w-7xl mx-auto px-6 flex flex-col justify-center items-start space-y-8 animate-in fade-in slide-in-from-bottom-10 duration-1000">
                  <span className="px-4 py-1.5 bg-primary/20 backdrop-blur-xl border border-white/10 text-primary rounded-full text-xs font-black uppercase tracking-widest">
                    {lang === 'ar' ? 'تشكيلة الشتاء ٢٠٢٦' : 'Winter Collection 2026'}
                  </span>
                  <h1 className="text-5xl md:text-8xl font-black text-white leading-tight">
                    {lang === 'ar' ? 'ارتقِ بتجربة' : 'Redefine Your'}<br/>
                    <span className="text-primary">{lang === 'ar' ? 'تسوقك الفاخر' : 'Luxury Shopping'}</span>
                  </h1>
                  <p className="max-w-xl text-slate-300 text-lg md:text-xl font-medium">
                    {t.storeDesc}
                  </p>
                  <button onClick={() => document.getElementById('new-arrivals')?.scrollIntoView({ behavior: 'smooth' })} className="px-10 py-5 bg-primary text-white font-black rounded-2xl shadow-2xl shadow-primary/40 hover:scale-105 active:scale-95 transition-all text-lg">
                    {t.shopNow}
                  </button>
                </div>
              </section>

              {/* 2. Featured Categories (Guidance) */}
              <section className="max-w-7xl mx-auto px-6">
                <div className="flex justify-between items-end mb-12">
                   <div>
                     <h2 className="text-3xl md:text-4xl font-black mb-2">{t.featuredCats}</h2>
                     <div className="h-1.5 w-20 bg-primary rounded-full"></div>
                   </div>
                </div>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                  {CATEGORIES.map(cat => (
                    <div key={cat.id} className="group relative aspect-[4/5] rounded-[2.5rem] overflow-hidden cursor-pointer bg-slate-900">
                      <img src={cat.image} className="w-full h-full object-cover opacity-60 group-hover:scale-110 group-hover:opacity-100 transition-all duration-700" alt="" />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>
                      <div className="absolute bottom-8 inset-x-0 text-center space-y-2">
                        <span className="text-3xl block">{cat.icon}</span>
                        <h3 className="text-white font-black text-xl">{cat.name[lang]}</h3>
                        <p className="text-primary text-[10px] font-black uppercase tracking-tighter opacity-0 group-hover:opacity-100 transition-opacity">
                          {t.exploreMore}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* 3. New Arrivals (Curiosity) */}
              <section id="new-arrivals" className="max-w-7xl mx-auto px-6">
                <div className="flex justify-between items-end mb-12">
                   <div>
                     <h2 className="text-3xl md:text-4xl font-black mb-2">{t.newArrivals}</h2>
                     <p className="text-slate-500 font-bold text-sm">{lang === 'ar' ? 'أحدث ما وصل إلى مخازننا' : 'Freshly added to our stocks'}</p>
                   </div>
                </div>
                <ProductList products={newArrivals} lang={lang} isLoading={false} onAddToCart={addToCart} onQuickView={(p) => navigate(`/product/${p.id}`)} onReset={() => {}} userWishlist={user?.wishlist || []} onToggleWishlist={handleToggleWishlist} />
              </section>

              {/* 4. Best Sellers (Social Trust) */}
              <section className="bg-slate-100 dark:bg-white/[0.02] py-24">
                <div className="max-w-7xl mx-auto px-6">
                  <div className="flex justify-between items-end mb-12">
                    <div>
                      <h2 className="text-3xl md:text-4xl font-black mb-2">{t.bestSellers}</h2>
                      <p className="text-slate-500 font-bold text-sm">{lang === 'ar' ? 'اختيارات زبائننا الأكثر طلباً' : 'Most loved by our community'}</p>
                    </div>
                  </div>
                  <ProductList products={bestSellers} lang={lang} isLoading={false} onAddToCart={addToCart} onQuickView={(p) => navigate(`/product/${p.id}`)} onReset={() => {}} userWishlist={user?.wishlist || []} onToggleWishlist={handleToggleWishlist} />
                </div>
              </section>

              {/* 5. Offers Section (Incentive) */}
              <section className="max-w-7xl mx-auto px-6">
                <div className="glass p-12 rounded-[3.5rem] border-primary/20 relative overflow-hidden">
                  <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-red-500/10 blur-[100px] rounded-full"></div>
                  <div className="relative flex flex-col md:flex-row justify-between items-center gap-12">
                    <div className="space-y-6 text-center md:text-right">
                      <div className="inline-flex items-center gap-3 px-4 py-2 bg-red-500/10 text-red-500 rounded-2xl border border-red-500/20">
                         <span className="animate-pulse">🔥</span>
                         <span className="text-xs font-black uppercase tracking-widest">{lang === 'ar' ? 'عرض لفترة محدودة' : 'Limited Time Offer'}</span>
                      </div>
                      <h2 className="text-4xl md:text-6xl font-black">{t.specialOffers}</h2>
                      <FlashTimer lang={lang} />
                    </div>
                    <div className="w-full md:w-1/2">
                      <ProductList products={flashSales} lang={lang} isLoading={false} onAddToCart={addToCart} onQuickView={(p) => navigate(`/product/${p.id}`)} onReset={() => {}} userWishlist={user?.wishlist || []} onToggleWishlist={handleToggleWishlist} />
                    </div>
                  </div>
                </div>
              </section>

              {/* 6. Trust Bar (Final Reassurance) */}
              <section className="max-w-7xl mx-auto px-6 py-12 border-t border-white/5">
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                   {[
                     { title: t.fastShipping, desc: t.fastShippingDesc, icon: '🚚' },
                     { title: t.securePayment, desc: t.securePaymentDesc, icon: '🔒' },
                     { title: t.genuine, desc: t.genuineDesc, icon: '⭐' }
                   ].map((item, i) => (
                     <div key={i} className="flex flex-col items-center text-center space-y-4">
                       <span className="text-4xl">{item.icon}</span>
                       <h4 className="text-xl font-black">{item.title}</h4>
                       <p className="text-slate-500 text-sm font-bold leading-relaxed">{item.desc}</p>
                     </div>
                   ))}
                 </div>
              </section>
            </main>
          } />
          <Route path="/product/:id" element={<ProductDetails lang={lang} onAddToCart={addToCart} />} />
          <Route path="/admin" element={user?.role === 'admin' ? <AdminDashboard user={user} lang={lang} onClose={() => navigate('/')} /> : <div className="p-20 text-center">Unauthorized</div>} />
        </Routes>
      </div>

      {!isAdminPath && (
        <>
          <AIAssistant lang={lang} onSelectProduct={(p) => navigate(`/product/${p.id}`)} />
          <BottomNav lang={lang} cartCount={cart.reduce((sum, i) => sum + i.quantity, 0)} user={user} onOpenCart={() => setIsCartOpen(true)} onOpenProfile={() => setIsProfileOpen(true)} onGoHome={() => navigate('/')} onOpenFilters={() => setIsFilterOpen(true)} onOpenAdmin={() => navigate('/admin')} />
          <footer className="mt-20 py-20 bg-slate-900 border-t border-white/5">
             <div className="max-w-7xl mx-auto px-6 text-center space-y-8">
               <h2 className="text-3xl font-black bg-gradient-to-r from-primary to-purple-400 bg-clip-text text-transparent">OmniStore</h2>
               <div className="flex justify-center gap-8 text-slate-500 text-sm font-bold">
                  <a href="#" className="hover:text-primary transition-colors">{t.electronics}</a>
                  <a href="#" className="hover:text-primary transition-colors">{t.fashion}</a>
                  <a href="#" className="hover:text-primary transition-colors">{t.food}</a>
               </div>
               <div className="text-slate-500 text-[10px] font-black uppercase tracking-widest pt-8 border-t border-white/5">
                 © 2026 {t.storeName}. {t.rights}
               </div>
             </div>
          </footer>
        </>
      )}
      
      {isCartOpen && <CartModal cart={cart} lang={lang} user={user} onClose={() => setIsCartOpen(false)} onUpdateQuantity={(id, d) => setCart(prev => prev.map(i => i.id === id ? {...i, quantity: Math.max(0, i.quantity + d)} : i).filter(i => i.quantity > 0))} onCheckoutSuccess={() => {setCart([]); setIsCartOpen(false);}} onOpenAuth={() => setIsAuthOpen(true)} onOpenProfile={() => setIsProfileOpen(true)} />}
      {isAuthOpen && <AuthModal lang={lang} onClose={() => setIsAuthOpen(false)} onSuccess={setUser} />}
      {isProfileOpen && user && <ProfileModal user={user} lang={lang} onClose={() => setIsProfileOpen(false)} onUpdate={setUser} onAddToCart={addToCart} />}
      {isFilterOpen && <FilterModal lang={lang} onClose={() => setIsFilterOpen(false)} filters={{} as any} onApply={() => setIsFilterOpen(false)} />}
    </div>
  );
};

export default App;
