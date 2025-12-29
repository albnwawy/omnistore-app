
import React, { useState } from 'react';
import { UserProfile, Language } from '../types';
import { iraqGeo } from '../data/iraqGeo';
import { TRANSLATIONS } from '../constants';
import { updateUserProfile } from '../services/firebase';
import OrderHistory from './OrderHistory';

interface ProfileModalProps {
  user: UserProfile;
  lang: Language;
  onClose: () => void;
  onUpdate: (updatedUser: UserProfile) => void;
}

const ProfileModal: React.FC<ProfileModalProps> = ({ user, lang, onClose, onUpdate }) => {
  const t = TRANSLATIONS[lang];
  const [activeView, setActiveView] = useState<'info' | 'orders'>('info');
  const [formData, setFormData] = useState<Partial<UserProfile>>({ ...user });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const governorates = iraqGeo;
  const currentGov = governorates.find(g => g.id.toString() === formData.governorate);
  const districts = currentGov?.districts || [];
  const currentDistrict = districts.find(d => d.id.toString() === formData.district);
  const subDistricts = currentDistrict?.subdistricts || [];

  const handleGovChange = (id: string) => {
    setFormData({ ...formData, governorate: id, district: '', subDistrict: '' });
  };

  const handleDistrictChange = (id: string) => {
    setFormData({ ...formData, district: id, subDistrict: '' });
  };

  const validatePhone = (phone: string) => {
    const regex = /^(07[0-9]{9}|\+9647[0-9]{9})$/;
    return regex.test(phone);
  };

  const handleSave = async () => {
    if (formData.phone && !validatePhone(formData.phone)) {
      setError(lang === 'en' ? 'Invalid Iraqi phone number (Start with 07 or +964)' : 'رقم هاتف غير صحيح (يجب أن يبدأ بـ 07 أو +964)');
      return;
    }

    try {
      setSaving(true);
      await updateUserProfile(user.uid, formData);
      onUpdate({ ...user, ...formData });
      onClose();
    } catch (err) {
      setError('Failed to save profile');
    } finally {
      setSaving(false);
    }
  };

  const getLocalizedName = (item: any) => {
    return lang === 'en' ? item.name_en : item.name_ar;
  };

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm transition-opacity">
      <div className={`relative w-full max-w-2xl bg-slate-900/90 backdrop-blur-2xl border border-white/10 rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300 ${lang === 'ar' ? 'font-arabic' : ''}`} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
        {/* Header Tabs */}
        <div className="p-6 border-b border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex bg-white/5 p-1 rounded-xl">
            <button 
              onClick={() => setActiveView('info')}
              className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${activeView === 'info' ? 'bg-[#7f13ec] text-white' : 'text-slate-400'}`}
            >
              {lang === 'en' ? 'My Details' : 'بياناتي'}
            </button>
            <button 
              onClick={() => setActiveView('orders')}
              className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${activeView === 'orders' ? 'bg-[#7f13ec] text-white' : 'text-slate-400'}`}
            >
              {lang === 'en' ? 'My Orders' : 'طلباتي'}
            </button>
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-white transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
        </div>

        {/* Content */}
        <div className="p-8 overflow-y-auto max-h-[70vh] custom-scrollbar">
          {activeView === 'info' ? (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
              <div className="flex flex-col items-center">
                <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=7f13ec&color=fff&size=128`} className="w-24 h-24 rounded-full border-4 border-[#7f13ec]/20" alt="" />
                <p className="mt-3 text-white font-bold">{user.email}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <label className="block">
                  <span className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-2 block">{lang === 'en' ? 'Name' : 'الاسم'}</span>
                  <input 
                    type="text" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full bg-white/5 border border-white/5 rounded-xl p-4 text-white outline-none focus:border-[#7f13ec]"
                  />
                </label>
                <label className="block">
                  <span className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-2 block">{t.phone}</span>
                  <input 
                    type="tel" value={formData.phone || ''} onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="w-full bg-white/5 border border-white/5 rounded-xl p-4 text-white outline-none focus:border-[#7f13ec]"
                  />
                </label>
              </div>

              <div className="space-y-4">
                <h4 className="text-white font-bold">{lang === 'en' ? 'Location' : 'الموقع'}</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <select value={formData.governorate || ''} onChange={(e) => handleGovChange(e.target.value)} className="bg-white/5 border border-white/5 rounded-xl p-4 text-white text-sm outline-none">
                    <option value="">{t.governorate}</option>
                    {governorates.map(g => <option key={g.id} value={g.id.toString()}>{getLocalizedName(g)}</option>)}
                  </select>
                  <select value={formData.district || ''} onChange={(e) => handleDistrictChange(e.target.value)} className="bg-white/5 border border-white/5 rounded-xl p-4 text-white text-sm outline-none disabled:opacity-50">
                    <option value="">{t.district}</option>
                    {districts.map(d => <option key={d.id} value={d.id.toString()}>{getLocalizedName(d)}</option>)}
                  </select>
                  <select value={formData.subDistrict || ''} onChange={(e) => setFormData({...formData, subDistrict: e.target.value})} className="bg-white/5 border border-white/5 rounded-xl p-4 text-white text-sm outline-none disabled:opacity-50">
                    <option value="">{t.subDistrict}</option>
                    {subDistricts.map(sd => <option key={sd.id} value={sd.id.toString()}>{getLocalizedName(sd)}</option>)}
                  </select>
                </div>
              </div>

              {error && <p className="text-red-400 text-sm font-bold bg-red-400/10 p-4 rounded-xl">{error}</p>}
              
              <button 
                onClick={handleSave} disabled={saving}
                className="w-full py-4 bg-[#7f13ec] text-white font-black rounded-2xl shadow-xl shadow-[#7f13ec]/20 transition-all hover:bg-[#6c11c9] disabled:opacity-50"
              >
                {saving ? '...' : t.save}
              </button>
            </div>
          ) : (
            <div className="animate-in fade-in slide-in-from-bottom-4">
              <OrderHistory userId={user.uid} lang={lang} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfileModal;
