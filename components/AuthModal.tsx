
import React, { useState } from 'react';
import { Language, UserProfile } from '../types';
import { TRANSLATIONS } from '../constants';
import { loginWithEmail, registerWithEmail, signInWithGoogle } from '../services/firebase';

interface AuthModalProps {
  lang: Language;
  onClose: () => void;
  onSuccess: (user: UserProfile) => void;
}

const AuthModal: React.FC<AuthModalProps> = ({ lang, onClose, onSuccess }) => {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const t = TRANSLATIONS[lang];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      let user: UserProfile;
      if (mode === 'signup') {
        if (password.length < 6) throw new Error(lang === 'en' ? 'Password too short' : 'كلمة المرور قصيرة جداً');
        user = await registerWithEmail(email, password, name);
      } else {
        user = await loginWithEmail(email, password);
      }
      onSuccess(user);
      onClose();
    } catch (err: any) {
      setError(err.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    try {
      setLoading(true);
      const user = await signInWithGoogle();
      onSuccess(user);
      onClose();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className={`w-full max-w-md bg-slate-900 border border-white/10 rounded-3xl overflow-hidden shadow-2xl animate-in zoom-in duration-300 ${lang === 'ar' ? 'font-arabic' : ''}`} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
        <div className="p-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-black text-white">
              {mode === 'login' ? (lang === 'en' ? 'Welcome Back' : 'أهلاً بعودتك') : (lang === 'en' ? 'Create Account' : 'إنشاء حساب')}
            </h2>
            <button onClick={onClose} className="text-slate-500 hover:text-white transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/></svg>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'signup' && (
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1 block">
                  {lang === 'en' ? 'Full Name' : 'الاسم الكامل'}
                </label>
                <input 
                  type="text" required
                  value={name} onChange={(e) => setName(e.target.value)}
                  className="w-full bg-slate-800/50 border border-white/5 rounded-xl p-4 text-white outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                  placeholder={lang === 'en' ? 'Enter your name' : 'أدخل اسمك'}
                />
              </div>
            )}

            <div>
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1 block">
                {lang === 'en' ? 'Email Address' : 'البريد الإلكتروني'}
              </label>
              <input 
                type="email" required
                value={email} onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-800/50 border border-white/5 rounded-xl p-4 text-white outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                placeholder="email@example.com"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1 block">
                {lang === 'en' ? 'Password' : 'كلمة المرور'}
              </label>
              <input 
                type="password" required
                value={password} onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-slate-800/50 border border-white/5 rounded-xl p-4 text-white outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                placeholder="••••••••"
              />
            </div>

            {error && <p className="text-red-400 text-sm font-bold bg-red-400/10 p-3 rounded-lg border border-red-400/20">{error}</p>}

            <button 
              disabled={loading}
              className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold transition-all shadow-lg shadow-indigo-600/20 disabled:opacity-50 mt-4"
            >
              {loading ? '...' : (mode === 'login' ? (lang === 'en' ? 'Login' : 'دخول') : (lang === 'en' ? 'Sign Up' : 'تسجيل'))}
            </button>
          </form>

          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/5"></div></div>
            <div className="relative flex justify-center text-xs uppercase"><span className="bg-slate-900 px-4 text-slate-500 font-bold">{lang === 'en' ? 'Or continue with' : 'أو تابع بواسطة'}</span></div>
          </div>

          <button 
            onClick={handleGoogle}
            className="w-full py-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-xl font-bold transition-all flex items-center justify-center gap-3"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24"><path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/><path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
            Google
          </button>

          <p className="mt-8 text-center text-slate-400 text-sm">
            {mode === 'login' ? (lang === 'en' ? "Don't have an account?" : 'ليس لديك حساب؟') : (lang === 'en' ? 'Already have an account?' : 'لديك حساب بالفعل؟')}
            {' '}
            <button onClick={() => setMode(mode === 'login' ? 'signup' : 'login')} className="text-indigo-400 font-bold hover:underline">
              {mode === 'login' ? (lang === 'en' ? 'Sign Up' : 'سجل الآن') : (lang === 'en' ? 'Login' : 'دخول')}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;
