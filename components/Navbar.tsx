
import React, { useState, useEffect } from 'react';
import { Language, UserProfile } from '../types';
import { TRANSLATIONS } from '../constants';

interface NavbarProps {
  lang: Language;
  setLang: (l: Language) => void;
  user: (UserProfile & { isDemo?: boolean }) | null;
  cartCount: number;
  onOpenCart: () => void;
  onOpenProfile: () => void;
  onOpenAuth: () => void;
  onOpenAdmin: () => void;
  onLogout: () => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  darkMode: boolean;
  toggleDarkMode: () => void;
  onOpenFilters: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ 
  lang, setLang, user, cartCount, onOpenCart, onOpenProfile, onOpenAuth, onOpenAdmin, onLogout, searchQuery, setSearchQuery, darkMode, toggleDarkMode, onOpenFilters
}) => {
  const t = TRANSLATIONS[lang];
  const [animateCart, setAnimateCart] = useState(false);

  // Micro-interaction: Cart bounce on count change
  useEffect(() => {
    if (cartCount > 0) {
      setAnimateCart(true);
      const timer = setTimeout(() => setAnimateCart(false), 400);
      return () => clearTimeout(timer);
    }
  }, [cartCount]);

  return (
    <nav className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/40 backdrop-blur-xl border-b border-slate-200 dark:border-white/5 transition-all">
      <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <h1 className="text-2xl font-black bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400 bg-clip-text text-transparent cursor-pointer" onClick={() => window.location.reload()}>
            {t.storeName}
          </h1>
          <div className="hidden md:flex items-center bg-slate-100 dark:bg-slate-800/50 border border-slate-200 dark:border-white/10 rounded-full px-4 py-1.5 focus-within:ring-2 focus-within:ring-indigo-500 transition-all">
            <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
            <input 
              type="text" 
              placeholder={t.searchPlaceholder}
              className="bg-transparent border-none outline-none px-3 w-64 text-sm text-slate-900 dark:text-white"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button 
              onClick={onOpenFilters}
              className="p-1 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
              title={t.filters}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"/></svg>
            </button>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {/* Admin Panel Button */}
          {user?.role === 'admin' && (
            <button 
              onClick={onOpenAdmin}
              className="p-2 text-purple-600 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-900/20 rounded-full transition-all"
              title={t.dashboard}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
            </button>
          )}

          {/* Dark Mode Toggle */}
          <button 
            onClick={toggleDarkMode}
            className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-600 dark:text-slate-400"
          >
            {darkMode ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707M16.95 16.95l.707.707M7.05 7.05l.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z"/></svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/></svg>
            )}
          </button>

          <button 
            onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
            className="px-3 py-1 text-xs font-bold border border-slate-200 dark:border-white/10 rounded-md hover:bg-slate-100 dark:hover:bg-white/5 transition-colors uppercase text-slate-600 dark:text-slate-300"
          >
            {lang === 'en' ? 'العربية' : 'English'}
          </button>

          <button 
            onClick={onOpenCart} 
            className={`relative p-2 text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-white transition-all transform ${animateCart ? 'scale-125' : 'scale-100'} group`}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/></svg>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-indigo-600 text-[10px] flex items-center justify-center rounded-full border-2 border-white dark:border-slate-950 font-bold text-white">
                {cartCount}
              </span>
            )}
          </button>

          {user ? (
            <div className="flex items-center gap-3">
              <div className="flex flex-col items-end">
                <button onClick={onOpenProfile} className="w-10 h-10 rounded-full overflow-hidden border-2 border-indigo-500/50 hover:border-indigo-400 transition-all shadow-lg">
                  <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=6366f1&color=fff`} alt={user.name} />
                </button>
                {user.isDemo && <span className="text-[10px] text-amber-600 dark:text-amber-500 font-bold uppercase mt-1 tracking-tighter">Demo</span>}
              </div>
              <button onClick={onLogout} className="text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white underline underline-offset-4">
                {t.logout}
              </button>
            </div>
          ) : (
            <button 
              onClick={onOpenAuth}
              className="px-5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-full text-sm font-semibold transition-all shadow-lg shadow-indigo-600/20"
            >
              {t.login}
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
