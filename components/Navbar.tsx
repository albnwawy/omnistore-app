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
  onGoHome: () => void;
  onGoBack: () => void;
  showBack: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ 
  lang, setLang, user, cartCount, onOpenCart, onOpenProfile, onOpenAuth, onOpenAdmin, onLogout, searchQuery, setSearchQuery, darkMode, toggleDarkMode, onOpenFilters,
  onGoHome, onGoBack, showBack
}) => {
  const t = TRANSLATIONS[lang];
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 inset-x-0 z-[100] transition-all duration-300 ${
      isScrolled 
      ? 'bg-white/95 dark:bg-slate-950/90 backdrop-blur-xl border-b border-slate-200 dark:border-white/5 py-3' 
      : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between gap-6">
        
        {/* Brand & Back Button */}
        <div className="flex items-center gap-3">
          {showBack && (
            <button 
              onClick={onGoBack}
              className="p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5 rounded-full transition-all"
            >
              <svg className={`w-6 h-6 ${lang === 'ar' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10 19l-7-7m0 0l7-7m-7 7h18"/>
              </svg>
            </button>
          )}
          <h1 
            onClick={onGoHome}
            className="text-2xl font-black bg-gradient-to-r from-[#7f13ec] to-purple-500 bg-clip-text text-transparent cursor-pointer"
          >
            {t.storeName}
          </h1>
        </div>

        {/* Center: Search (Desktop Only) */}
        <div className="hidden md:flex flex-1 max-w-xl items-center relative">
          <div className="absolute left-4 text-slate-400">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
          </div>
          <input 
            type="text" 
            placeholder={t.searchPlaceholder}
            className="w-full bg-slate-100 dark:bg-white/5 border border-transparent focus:border-[#7f13ec] dark:focus:border-[#7f13ec]/50 rounded-2xl py-3 pl-12 pr-12 text-sm text-slate-900 dark:text-white outline-none transition-all"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button 
            onClick={onOpenFilters}
            className="absolute right-4 p-1 text-slate-400 hover:text-[#7f13ec] transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"/></svg>
          </button>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 md:gap-4">
          {/* Mobile Search Button */}
          <button className="md:hidden p-2 text-slate-600 dark:text-slate-400" onClick={onOpenFilters}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
          </button>

          {/* Admin Panel Button (NEW) */}
          {user?.role === 'admin' && (
            <button 
              onClick={onOpenAdmin}
              className="hidden lg:flex items-center gap-2 px-4 py-2 border border-[#7f13ec] text-[#7f13ec] hover:bg-[#7f13ec] hover:text-white rounded-xl font-bold transition-all text-xs"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
              {lang === 'en' ? 'Admin Panel' : 'لوحة الإدارة'}
            </button>
          )}

          {/* Theme Toggle */}
          <button onClick={toggleDarkMode} className="p-2 text-slate-600 dark:text-slate-400 hover:text-[#7f13ec] transition-colors">
            {darkMode ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707M16.95 16.95l.707.707M7.05 7.05l.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z"/></svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/></svg>
            )}
          </button>

          {/* Lang Toggle */}
          <button onClick={() => setLang(lang === 'en' ? 'ar' : 'en')} className="font-bold text-xs uppercase tracking-widest px-3 py-1.5 border border-slate-200 dark:border-white/10 rounded-xl hover:bg-slate-100 dark:hover:bg-white/5">
            {lang === 'en' ? 'Ar' : 'En'}
          </button>

          {/* Desktop Only Actions */}
          <div className="hidden md:flex items-center gap-4">
            <button onClick={onOpenCart} className="relative p-2 text-slate-600 dark:text-slate-400 hover:text-[#7f13ec] transition-all">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/></svg>
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 w-4 h-4 bg-[#7f13ec] text-[9px] flex items-center justify-center rounded-full text-white font-bold">{cartCount}</span>
              )}
            </button>

            {user ? (
              <button onClick={onOpenProfile} className="w-10 h-10 rounded-full border-2 border-[#7f13ec]/20 hover:border-[#7f13ec] transition-all overflow-hidden shadow-lg shadow-[#7f13ec]/10">
                <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=7f13ec&color=fff`} alt={user.name} />
              </button>
            ) : (
              <button onClick={onOpenAuth} className="bg-[#7f13ec] hover:bg-[#6c11c9] text-white px-6 py-2 rounded-2xl font-bold transition-all shadow-xl shadow-[#7f13ec]/20">
                {t.login}
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;