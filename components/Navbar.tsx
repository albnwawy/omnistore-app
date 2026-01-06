
import React, { useState, useEffect, useRef } from 'react';
import { Language, UserProfile } from '../types';
import { TRANSLATIONS } from '../constants';
import { getNotifications } from '../services/firebase';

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
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState<any[]>([]);
  const [hasNewNotify, setHasNewNotify] = useState(false);
  const notifyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    
    // Load initial notifications
    setNotifications(getNotifications());

    // Listen for new notifications
    const handleNewNotify = (e: any) => {
      setNotifications(prev => [e.detail, ...prev].slice(0, 10));
      setHasNewNotify(true);
    };
    window.addEventListener('omni-new-notification', handleNewNotify);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('omni-new-notification', handleNewNotify);
    };
  }, []);

  const timeAgo = (date: string) => {
    const seconds = Math.floor((new Date().getTime() - new Date(date).getTime()) / 1000);
    if (seconds < 60) return lang === 'ar' ? 'الآن' : 'Now';
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}${lang === 'ar' ? ' د' : 'm'}`;
    const hours = Math.floor(minutes / 60);
    return `${hours}${lang === 'ar' ? ' سا' : 'h'}`;
  };

  return (
    <nav className={`fixed top-0 inset-x-0 z-[100] transition-all duration-300 ${
      isScrolled 
      ? 'bg-slate-900/95 backdrop-blur-2xl border-b border-white/5 py-3' 
      : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between gap-4 md:gap-8">
        
        <div className="flex items-center gap-4 shrink-0">
          {showBack && (
            <button onClick={onGoBack} className="p-2 text-white hover:bg-white/10 rounded-full transition-all">
              <svg className={`w-5 h-5 ${lang === 'ar' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10 19l-7-7m0 0l7-7m-7 7h18"/></svg>
            </button>
          )}
          <h1 onClick={onGoHome} className="text-xl md:text-2xl font-black bg-gradient-to-r from-primary to-purple-400 bg-clip-text text-transparent cursor-pointer">
            {t.storeName}
          </h1>
        </div>

        <div className="flex-1 max-w-2xl hidden md:flex items-center relative group">
          <div className="absolute left-4 text-slate-500 group-focus-within:text-primary transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
          </div>
          <input 
            type="text" placeholder={t.searchPlaceholder}
            className="w-full bg-white/5 border border-white/10 focus:border-primary rounded-2xl py-3 pl-12 pr-12 text-sm text-white outline-none transition-all placeholder:text-slate-500"
            value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="flex items-center gap-2 md:gap-4">
          <button onClick={() => setLang(lang === 'en' ? 'ar' : 'en')} className="font-bold text-xs uppercase tracking-tighter px-3 py-1.5 border border-white/10 rounded-xl hover:bg-white/5">
            {lang === 'en' ? 'AR' : 'EN'}
          </button>

          {/* Admin Dashboard Icon - Only for Admins */}
          {user?.role === 'admin' && (
            <button 
              onClick={onOpenAdmin}
              className="p-2 text-amber-400 hover:bg-amber-400/10 rounded-xl transition-all relative group"
              title={lang === 'ar' ? 'لوحة الإدارة' : 'Admin Panel'}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
              </svg>
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-amber-500 rounded-full animate-ping"></span>
              <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-[110]">
                {lang === 'ar' ? 'مركز الإدارة' : 'Admin Hub'}
              </div>
            </button>
          )}

          <div className="relative" ref={notifyRef}>
            <button 
              onClick={() => { setShowNotifications(!showNotifications); setHasNewNotify(false); }}
              className="relative p-2 text-white hover:text-primary transition-all"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>
              {hasNewNotify && <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-slate-900 animate-pulse"></span>}
            </button>

            {showNotifications && (
              <div className={`absolute top-full mt-4 ${lang === 'ar' ? 'left-0' : 'right-0'} w-72 bg-slate-900 border border-white/10 rounded-[1.5rem] shadow-2xl p-4 animate-in zoom-in duration-200 overflow-hidden`}>
                <h4 className="text-xs font-black uppercase text-slate-500 mb-4 px-2 tracking-widest">{lang === 'ar' ? 'التنبيهات' : 'Notifications'}</h4>
                <div className="space-y-2 max-h-64 overflow-y-auto custom-scrollbar">
                  {notifications.length === 0 ? (
                    <p className="text-[10px] text-slate-600 p-4 text-center">{lang === 'ar' ? 'لا توجد تنبيهات حالياً' : 'No notifications yet'}</p>
                  ) : (
                    notifications.map(n => (
                      <div key={n.id} className="p-3 bg-white/5 rounded-xl border border-transparent hover:border-primary/20 transition-all cursor-pointer group">
                        <div className="flex justify-between items-start gap-2">
                           <p className="text-sm text-white font-bold leading-tight line-clamp-2">{n.title[lang]}</p>
                           <span className="text-[10px] text-slate-500 whitespace-nowrap">{timeAgo(n.time)}</span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          <button onClick={onOpenCart} className="relative p-2 text-white hover:text-primary transition-all">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/></svg>
            {cartCount > 0 && (
              <span className="absolute top-0 right-0 w-4 h-4 bg-primary text-[9px] flex items-center justify-center rounded-full text-white font-bold">{cartCount}</span>
            )}
          </button>

          {user ? (
            <button onClick={onOpenProfile} className="w-10 h-10 rounded-full border border-primary/40 p-0.5 overflow-hidden transition-all hover:border-primary">
              <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=7f13ec&color=fff`} className="w-full h-full rounded-full" alt="" />
            </button>
          ) : (
            <button onClick={onOpenAuth} className="px-5 py-2.5 bg-primary hover:bg-secondary text-white rounded-xl font-bold text-sm shadow-lg shadow-primary/20 transition-all active:scale-95">
              {t.login}
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
