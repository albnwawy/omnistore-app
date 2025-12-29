
import React, { useState, useEffect } from 'react';
import { UserProfile, Language } from '../types';
import { iraqGeo } from '../data/iraqGeo';
import { TRANSLATIONS } from '../constants';
import { updateUserProfile } from '../services/firebase';

interface ProfileModalProps {
  user: UserProfile;
  lang: Language;
  onClose: () => void;
  onUpdate: (updatedUser: UserProfile) => void;
}

const ProfileModal: React.FC<ProfileModalProps> = ({ user, lang, onClose, onUpdate }) => {
  const t = TRANSLATIONS[lang];
  const [formData, setFormData] = useState<Partial<UserProfile>>({ ...user });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  // Derived location data from iraqGeo.ts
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
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm transition-opacity">
      <div className={`relative w-full max-w-2xl bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300 ${lang === 'ar' ? 'font-arabic' : ''}`} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
        {/* Header */}
        <div className="p-6 border-b border-white/10 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-white">{t.profile}</h2>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-white transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[80vh] custom-scrollbar">
          {/* Avatar Section */}
          <div className="flex flex-col items-center mb-8">
            <div className="relative group">
              <img 
                src={`https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=random&size=128`} 
                alt={user.name} 
                className="w-32 h-32 rounded-full border-4 border-indigo-500/50 object-cover shadow-xl"
              />
              <button 
                onClick={() => alert(lang === 'en' ? 'Upload disabled in demo mode' : 'الرفع معطل في النسخة التجريبية')}
                className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
              </button>
            </div>
            <p className="mt-2 text-sm text-slate-400">{user.email}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Basic Info */}
            <div className="space-y-4">
              <label className="block">
                <span className="text-slate-300 text-sm">{lang === 'en' ? 'Full Name' : 'الاسم الكامل'}</span>
                <input 
                  type="text" 
                  value={formData.name} 
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="mt-1 block w-full bg-slate-800/50 border border-white/10 rounded-lg p-3 text-white focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
                />
              </label>
              <label className="block">
                <span className="text-slate-300 text-sm">{t.phone}</span>
                <input 
                  type="tel" 
                  placeholder="07XXXXXXXX"
                  value={formData.phone || ''} 
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="mt-1 block w-full bg-slate-800/50 border border-white/10 rounded-lg p-3 text-white focus:ring-2 focus:ring-indigo-500 outline-none"
                />
              </label>
            </div>

            {/* Social Links */}
            <div className="space-y-4">
              <span className="text-slate-300 text-sm block mb-1">{t.socialMedia}</span>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-600/20 rounded-lg"><svg className="w-5 h-5 text-blue-400" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg></div>
                <input 
                  type="text" 
                  placeholder="Facebook URL"
                  value={formData.socialLinks?.facebook || ''} 
                  onChange={(e) => setFormData({...formData, socialLinks: {...(formData.socialLinks || {}), facebook: e.target.value}})}
                  className="flex-1 bg-slate-800/50 border border-white/10 rounded-lg p-3 text-white text-sm outline-none"
                />
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-pink-600/20 rounded-lg"><svg className="w-5 h-5 text-pink-400" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg></div>
                <input 
                  type="text" 
                  placeholder="Instagram URL"
                  value={formData.socialLinks?.instagram || ''} 
                  onChange={(e) => setFormData({...formData, socialLinks: {...(formData.socialLinks || {}), instagram: e.target.value}})}
                  className="flex-1 bg-slate-800/50 border border-white/10 rounded-lg p-3 text-white text-sm outline-none"
                />
              </div>
            </div>
          </div>

          {/* Iraqi Geo Section */}
          <div className="mt-8 pt-8 border-t border-white/10">
            <h3 className="text-lg font-semibold text-white mb-4">{lang === 'en' ? 'Location Details' : 'تفاصيل الموقع'}</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="text-xs text-slate-400 mb-1 block uppercase tracking-wider">{t.governorate}</label>
                <select 
                  value={formData.governorate || ''} 
                  onChange={(e) => handleGovChange(e.target.value)}
                  className="w-full bg-slate-800/50 border border-white/10 rounded-lg p-3 text-white outline-none appearance-none"
                >
                  <option value="">{lang === 'en' ? 'Select Governorate' : 'اختر محافظة'}</option>
                  {governorates.map(g => (
                    <option key={g.id} value={g.id.toString()}>{getLocalizedName(g)}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs text-slate-400 mb-1 block uppercase tracking-wider">{t.district}</label>
                <select 
                  disabled={!formData.governorate}
                  value={formData.district || ''} 
                  onChange={(e) => handleDistrictChange(e.target.value)}
                  className="w-full bg-slate-800/50 border border-white/10 rounded-lg p-3 text-white outline-none appearance-none disabled:opacity-50"
                >
                  <option value="">{lang === 'en' ? 'Select District' : 'اختر القضاء'}</option>
                  {districts.map(d => (
                    <option key={d.id} value={d.id.toString()}>{getLocalizedName(d)}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs text-slate-400 mb-1 block uppercase tracking-wider">{t.subDistrict}</label>
                <select 
                  disabled={!formData.district}
                  value={formData.subDistrict || ''} 
                  onChange={(e) => setFormData({...formData, subDistrict: e.target.value})}
                  className="w-full bg-slate-800/50 border border-white/10 rounded-lg p-3 text-white outline-none appearance-none disabled:opacity-50"
                >
                  <option value="">{lang === 'en' ? 'Select Sub-district' : 'اختر الناحية'}</option>
                  {subDistricts.map(sd => (
                    <option key={sd.id} value={sd.id.toString()}>{getLocalizedName(sd)}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {error && <div className="mt-4 p-3 bg-red-500/20 border border-red-500/50 text-red-200 rounded-lg text-sm">{error}</div>}
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-white/10 bg-slate-900/50 flex justify-end gap-3">
          <button 
            onClick={onClose} 
            className="px-6 py-2 rounded-lg text-slate-400 hover:text-white transition-colors"
          >
            {lang === 'en' ? 'Cancel' : 'إلغاء'}
          </button>
          <button 
            onClick={handleSave}
            disabled={saving}
            className="px-8 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg shadow-lg shadow-indigo-600/20 transition-all font-semibold disabled:opacity-50"
          >
            {saving ? (lang === 'en' ? 'Saving...' : 'جاري الحفظ...') : t.save}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfileModal;
