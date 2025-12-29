import React from 'react';
import { Language, UserProfile } from '../types';
import { TRANSLATIONS } from '../constants';

interface BottomNavProps {
  lang: Language;
  cartCount: number;
  user: (UserProfile & { isDemo?: boolean }) | null;
  onOpenCart: () => void;
  onOpenProfile: () => void;
  onGoHome: () => void;
  onOpenFilters: () => void;
  onOpenAdmin: () => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ 
  lang, cartCount, user, onOpenCart, onOpenProfile, onGoHome, onOpenFilters, onOpenAdmin 
}) => {
  const t = TRANSLATIONS[lang];

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] w-[90%] max-w-lg md:hidden">
      <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-2xl border border-slate-200 dark:border-white/10 rounded-3xl shadow-2xl flex items-center justify-around p-3">
        <button onClick={onGoHome} className="p-3 text-slate-500 dark:text-slate-400 hover:text-[#7f13ec] dark:hover:text-white transition-all active:scale-90">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>
        </button>
        
        <button onClick={onOpenFilters} className="p-3 text-slate-500 dark:text-slate-400 hover:text-[#7f13ec] dark:hover:text-white transition-all active:scale-90">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"/></svg>
        </button>

        {user?.role === 'admin' && (
          <button onClick={onOpenAdmin} className="p-3 text-indigo-500 hover:text-[#7f13ec] transition-all active:scale-90">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
          </button>
        )}

        <button onClick={onOpenCart} className="relative p-3 text-slate-500 dark:text-slate-400 hover:text-[#7f13ec] dark:hover:text-white transition-all active:scale-90">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/></svg>
          {cartCount > 0 && (
            <span className="absolute top-2 right-2 w-4 h-4 bg-[#7f13ec] text-[8px] flex items-center justify-center rounded-full border-2 border-white dark:border-slate-900 font-bold text-white">
              {cartCount}
            </span>
          )}
        </button>

        <button onClick={onOpenProfile} className="p-3 text-slate-500 dark:text-slate-400 hover:text-[#7f13ec] dark:hover:text-white transition-all active:scale-90">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>
        </button>
      </div>
    </div>
  );
};

export default BottomNav;