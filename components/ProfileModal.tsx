
import React, { useState, useMemo } from 'react';
import { UserProfile, Language, Product } from '../types';
import { TRANSLATIONS, PRODUCTS } from '../constants';
import { updateUserProfile } from '../services/firebase';
import { iraqGeo } from '../data/iraqGeo';
import OrderHistory from './OrderHistory';

interface ProfileModalProps {
  user: UserProfile;
  lang: Language;
  onClose: () => void;
  onUpdate: (updatedUser: UserProfile) => void;
  onAddToCart: (p: Product) => void;
}

const ProfileModal: React.FC<ProfileModalProps> = ({ user, lang, onClose, onUpdate, onAddToCart }) => {
  const t = TRANSLATIONS[lang];
  const [activeView, setActiveView] = useState<'info' | 'orders' | 'wishlist'>('info');
  const [formData, setFormData] = useState<Partial<UserProfile>>({ ...user });
  const [saving, setSaving] = useState(false);

  // Geographic Logic
  const currentGov = useMemo(() => 
    iraqGeo.find(g => g.name_ar === formData.governorate || g.name_en === formData.governorate),
    [formData.governorate]
  );

  const currentDist = useMemo(() => 
    currentGov?.districts.find(d => d.name_ar === formData.district || d.name_en === formData.district),
    [currentGov, formData.district]
  );

  const wishlistItems = PRODUCTS.filter(p => user.wishlist?.includes(p.id));

  const handleSave = async () => {
    setSaving(true);
    await updateUserProfile(user.uid, formData);
    onUpdate({ ...user, ...formData });
    setSaving(false);
  };

  const handleGovChange = (name: string) => {
    setFormData({ 
      ...formData, 
      governorate: name,
      district: '', 
      subDistrict: '' 
    });
  };

  const handleDistChange = (name: string) => {
    setFormData({ 
      ...formData, 
      district: name, 
      subDistrict: '' 
    });
  };

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className={`relative w-full max-w-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-white/10 rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300 ${lang === 'ar' ? 'font-arabic' : ''}`} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
        
        {/* Modal Navigation */}
        <div className="p-6 border-b dark:border-white/5 flex flex-col sm:flex-row gap-4 justify-between items-center bg-slate-50/50 dark:bg-slate-900/50">
          <div className="flex bg-slate-200/50 dark:bg-white/5 p-1 rounded-xl w-full sm:w-auto overflow-x-auto no-scrollbar">
            {[
              { id: 'info', label: lang === 'ar' ? 'الحساب' : 'Profile' },
              { id: 'wishlist', label: lang === 'ar' ? 'المفضلة' : 'Wishlist' },
              { id: 'orders', label: lang === 'ar' ? 'طلباتي' : 'Orders' }
            ].map((v: any) => (
              <button 
                key={v.id} onClick={() => setActiveView(v.id)}
                className={`px-6 py-2 rounded-lg text-xs font-black transition-all whitespace-nowrap ${activeView === v.id ? 'bg-primary text-white shadow-lg' : 'text-slate-500 hover:text-primary dark:hover:text-white'}`}
              >
                {v.label}
              </button>
            ))}
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-red-500 transition-colors hidden sm:block">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
        </div>

        <div className="p-6 md:p-10 overflow-y-auto max-h-[75vh] custom-scrollbar">
          {activeView === 'info' ? (
            <div className="space-y-6 max-w-xl mx-auto">
              <div className="space-y-5">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-slate-500 dark:text-slate-300 tracking-widest">{lang === 'ar' ? 'الاسم الكامل' : 'Full Name'}</label>
                  <input type="text" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-xl p-4 dark:text-white outline-none focus:border-primary font-bold" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-slate-500 dark:text-slate-300 tracking-widest">{lang === 'ar' ? 'رقم الهاتف' : 'Phone Number'}</label>
                  <input type="tel" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-xl p-4 dark:text-white outline-none focus:border-primary font-bold" placeholder="07XXXXXXXX" />
                </div>
                
                {/* Location Grid - Corrected Contrast for Labels */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                   {/* Governorate */}
                   <div className="space-y-2">
                     <label className="text-[10px] font-black uppercase text-slate-500 dark:text-slate-300 tracking-widest block truncate">{t.governorate}</label>
                     <div className="relative">
                        <select 
                            value={formData.governorate} 
                            onChange={(e) => handleGovChange(e.target.value)} 
                            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-xl p-4 dark:text-white outline-none focus:border-primary appearance-none text-sm font-bold cursor-pointer"
                        >
                            <option value="">{lang === 'ar' ? '-- اختر --' : '-- Select --'}</option>
                            {iraqGeo.map(g => (
                            <option key={g.id} value={lang === 'ar' ? g.name_ar : g.name_en}>
                                {lang === 'ar' ? g.name_ar : g.name_en}
                            </option>
                            ))}
                        </select>
                        <div className={`absolute inset-y-0 ${lang === 'ar' ? 'left-4' : 'right-4'} flex items-center pointer-events-none text-slate-400`}>
                           <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"/></svg>
                        </div>
                     </div>
                   </div>

                   {/* District */}
                   <div className="space-y-2">
                     <label className="text-[10px] font-black uppercase text-slate-500 dark:text-slate-300 tracking-widest block truncate">{t.district}</label>
                     <div className="relative">
                        <select 
                            disabled={!currentGov}
                            value={formData.district} 
                            onChange={(e) => handleDistChange(e.target.value)} 
                            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-xl p-4 dark:text-white outline-none focus:border-primary appearance-none text-sm font-bold disabled:opacity-40 cursor-pointer"
                        >
                            <option value="">{lang === 'ar' ? '-- اختر --' : '-- Select --'}</option>
                            {currentGov?.districts.map(d => (
                            <option key={d.id} value={lang === 'ar' ? d.name_ar : d.name_en}>
                                {lang === 'ar' ? d.name_ar : d.name_en}
                            </option>
                            ))}
                        </select>
                        <div className={`absolute inset-y-0 ${lang === 'ar' ? 'left-4' : 'right-4'} flex items-center pointer-events-none text-slate-400`}>
                           <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"/></svg>
                        </div>
                     </div>
                   </div>

                   {/* Sub-District */}
                   <div className="space-y-2">
                     <label className="text-[10px] font-black uppercase text-slate-500 dark:text-slate-300 tracking-widest block truncate">{t.subDistrict}</label>
                     <div className="relative">
                        <select 
                            disabled={!currentDist}
                            value={formData.subDistrict} 
                            onChange={(e) => setFormData({ ...formData, subDistrict: e.target.value })} 
                            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-xl p-4 dark:text-white outline-none focus:border-primary appearance-none text-sm font-bold disabled:opacity-40 cursor-pointer"
                        >
                            <option value="">{lang === 'ar' ? '-- اختر --' : '-- Select --'}</option>
                            {currentDist?.subdistricts.map(s => (
                            <option key={s.id} value={lang === 'ar' ? s.name_ar : s.name_en}>
                                {lang === 'ar' ? s.name_ar : s.name_en}
                            </option>
                            ))}
                        </select>
                        <div className={`absolute inset-y-0 ${lang === 'ar' ? 'left-4' : 'right-4'} flex items-center pointer-events-none text-slate-400`}>
                           <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"/></svg>
                        </div>
                     </div>
                   </div>
                </div>
              </div>
              <button onClick={handleSave} disabled={saving} className="w-full py-5 bg-primary text-white font-black rounded-2xl shadow-xl shadow-primary/20 active:scale-[0.98] transition-all disabled:opacity-50 mt-4 text-sm">
                {saving ? (lang === 'ar' ? 'جاري الحفظ...' : 'Saving...') : t.save}
              </button>
            </div>
          ) : activeView === 'wishlist' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {wishlistItems.length === 0 ? (
                <div className="col-span-full py-20 text-center space-y-4">
                  <div className="text-5xl opacity-20">❤️</div>
                  <p className="text-slate-500 font-bold">{lang === 'ar' ? 'قائمة الأمنيات فارغة حالياً' : 'Your wishlist is currently empty'}</p>
                </div>
              ) : (
                wishlistItems.map(p => (
                  <div key={p.id} className="bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 p-4 rounded-3xl flex gap-4 items-center group">
                    <img src={p.imageUrl} className="w-20 h-20 rounded-2xl object-cover shadow-lg" alt="" />
                    <div className="flex-1 min-w-0">
                      <h4 className="dark:text-white font-bold text-sm truncate">{p.name[lang]}</h4>
                      <p className="text-primary font-black text-sm">{p.price.toLocaleString()} {t.iqDinar}</p>
                      <button 
                        onClick={() => onAddToCart(p)}
                        className="mt-2 text-[10px] font-black uppercase tracking-widest text-primary hover:text-secondary flex items-center gap-1"
                      >
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 4v16m8-8H4"/></svg>
                        {t.addToCart}
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          ) : (
            <OrderHistory userId={user.uid} lang={lang} />
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfileModal;
