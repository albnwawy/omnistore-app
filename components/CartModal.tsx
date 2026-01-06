
import React, { useState } from 'react';
import { CartItem, UserProfile, Language, Product, PaymentMethod } from '../types';
import { TRANSLATIONS } from '../constants';
import { createOrder } from '../services/firebase';

interface CartModalProps {
  cart: CartItem[];
  lang: Language;
  user: UserProfile | null;
  onClose: () => void;
  onUpdateQuantity: (id: string, delta: number) => void;
  onCheckoutSuccess: () => void;
  onOpenAuth: () => void;
  onOpenProfile: () => void;
}

const CartModal: React.FC<CartModalProps> = ({ 
  cart, lang, user, onClose, onUpdateQuantity, onCheckoutSuccess, onOpenAuth, onOpenProfile 
}) => {
  const t = TRANSLATIONS[lang];
  const [step, setStep] = useState<'cart' | 'payment_method' | 'zain_cash_gateway' | 'processing'>('cart');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('zain_cash');
  const [zainStep, setZainStep] = useState<'phone' | 'otp'>('phone');
  const [walletPhone, setWalletPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [isError, setIsError] = useState('');

  const subtotal = cart.reduce((acc, item) => acc + ((item.flashSalePrice || item.price || 0) * item.quantity), 0);
  const total = subtotal;

  const handleInitialCheckout = () => {
    if (!user) { onOpenAuth(); return; }
    if (!user.phone || !user.governorate) { onOpenProfile(); return; }
    setStep('payment_method');
  };

  const handlePaymentMethodConfirm = () => {
    if (paymentMethod === 'zain_cash') {
      setStep('zain_cash_gateway');
    } else {
      finalizeOrder(false);
    }
  };

  const finalizeOrder = async (isPaid: boolean) => {
    setStep('processing');
    try {
      const orderData = {
        userId: user!.uid,
        customerName: user!.name,
        items: cart,
        totalAmount: total,
        paymentMethod,
        paymentStatus: isPaid ? 'paid' : 'unpaid',
        status: 'pending',
        shippingAddress: {
          governorate: user!.governorate,
          district: user!.district || '',
          subDistrict: user!.subDistrict || '',
          phone: user!.phone || ''
        }
      };
      await createOrder(orderData);
      onCheckoutSuccess();
    } catch (err) {
      setIsError('Failed to create order. Please try again.');
      setStep('payment_method');
    }
  };

  const handleZainSubmit = () => {
    if (zainStep === 'phone') {
      if (walletPhone.length < 10) return;
      setZainStep('otp');
    } else {
      if (otp.length < 4) return;
      finalizeOrder(true);
    }
  };

  return (
    <div className="fixed inset-0 z-[200] flex justify-end">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose}></div>
      <div className={`relative w-full max-w-md bg-white dark:bg-slate-950 h-full flex flex-col shadow-2xl animate-in ${lang === 'ar' ? 'slide-in-from-left' : 'slide-in-from-right'} duration-300`}>
        
        {/* Header */}
        <div className="p-6 border-b dark:border-white/5 flex items-center justify-between">
          <h2 className="text-2xl font-black dark:text-white">
            {step === 'cart' ? t.cart : (lang === 'ar' ? 'إتمام الدفع' : 'Secure Checkout')}
          </h2>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-white transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
          {step === 'cart' ? (
            <div className="space-y-6">
              {cart.map(item => (
                <div key={item.id} className="flex gap-4 group animate-in fade-in">
                  <img src={item.imageUrl} className="w-20 h-20 rounded-xl object-cover" alt="" />
                  <div className="flex-1">
                    <h5 className="font-bold text-sm dark:text-white">{item.name[lang]}</h5>
                    <p className="text-primary font-black text-sm">{(item.flashSalePrice || item.price || 0).toLocaleString()} {t.iqDinar}</p>
                    <div className="flex items-center gap-3 mt-2">
                      <button className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 dark:text-white font-bold" onClick={() => onUpdateQuantity(item.id, -1)}>-</button>
                      <span className="text-xs font-bold dark:text-white">{item.quantity}</span>
                      <button className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 dark:text-white font-bold" onClick={() => onUpdateQuantity(item.id, 1)}>+</button>
                    </div>
                  </div>
                </div>
              ))}
              {cart.length === 0 && <div className="text-center py-20 text-slate-500">{lang === 'ar' ? 'السلة فارغة' : 'Your cart is empty'}</div>}
            </div>
          ) : step === 'payment_method' ? (
            <div className="space-y-8 animate-in slide-in-from-bottom-4">
              <h3 className="text-sm font-black uppercase tracking-widest text-slate-400">{lang === 'ar' ? 'اختر وسيلة الدفع' : 'Payment Method'}</h3>
              <div className="grid gap-4">
                {[
                  { id: 'zain_cash', label: 'Zain Cash', icon: '💰', sub: lang === 'ar' ? 'دفع فوري وآمن' : 'Instant & Secure' },
                  { id: 'cash', label: 'Cash on Delivery', icon: '🚚', sub: lang === 'ar' ? 'الدفع عند الاستلام' : 'Pay when you receive' }
                ].map(m => (
                  <button 
                    key={m.id} onClick={() => setPaymentMethod(m.id as PaymentMethod)}
                    className={`p-5 rounded-2xl border-2 transition-all flex items-center gap-4 text-left ${paymentMethod === m.id ? 'border-primary bg-primary/5' : 'border-slate-100 dark:border-white/5 opacity-60'}`}
                  >
                    <span className="text-2xl">{m.icon}</span>
                    <div className="flex-1">
                      <p className={`font-black ${lang === 'ar' ? 'text-right' : ''} dark:text-white`}>{m.label}</p>
                      <p className={`text-[10px] ${lang === 'ar' ? 'text-right' : ''} text-slate-500 font-bold uppercase tracking-widest`}>{m.sub}</p>
                    </div>
                    {paymentMethod === m.id && <div className="w-5 h-5 bg-primary rounded-full flex items-center justify-center"><svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"/></svg></div>}
                  </button>
                ))}
              </div>
              <button onClick={handlePaymentMethodConfirm} className="w-full py-5 bg-slate-900 dark:bg-primary text-white font-black rounded-2xl shadow-xl">{lang === 'ar' ? 'متابعة' : 'Continue'}</button>
            </div>
          ) : step === 'zain_cash_gateway' ? (
            <div className="space-y-6 animate-in zoom-in duration-300">
              <div className="bg-[#ff0000] p-6 rounded-3xl flex flex-col items-center gap-4 text-white shadow-2xl">
                 <div className="bg-white p-2 rounded-xl">
                   <img src="https://zaincash.iq/wp-content/uploads/2021/04/ZainCash-Logo-1.png" className="h-10" alt="Zain Cash" />
                 </div>
                 <div className="text-center">
                    <p className="text-xs font-bold opacity-80 uppercase tracking-widest">{lang === 'ar' ? 'إجمالي الفاتورة' : 'Total Amount'}</p>
                    <p className="text-3xl font-black">{total.toLocaleString()} {t.iqDinar}</p>
                 </div>
              </div>

              <div className="bg-slate-50 dark:bg-white/5 p-6 rounded-3xl border border-dashed border-slate-200 dark:border-white/10">
                {zainStep === 'phone' ? (
                  <div className="space-y-4">
                    <label className="text-xs font-black uppercase text-slate-500 tracking-widest block">{lang === 'ar' ? 'رقم محفظة زين كاش' : 'Wallet Number'}</label>
                    <input 
                      type="tel" value={walletPhone} onChange={e => setWalletPhone(e.target.value)}
                      placeholder="07XXXXXXXX" className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 p-4 rounded-xl text-lg font-bold dark:text-white text-center tracking-widest outline-none focus:border-primary" 
                    />
                  </div>
                ) : (
                  <div className="space-y-4">
                    <label className="text-xs font-black uppercase text-slate-500 tracking-widest block text-center">{lang === 'ar' ? 'أدخل رمز التحقق (OTP)' : 'Enter OTP'}</label>
                    <input 
                      type="text" value={otp} onChange={e => setOtp(e.target.value)}
                      placeholder="XXXX" className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 p-4 rounded-xl text-3xl font-black dark:text-white text-center tracking-[1em] outline-none focus:border-primary" 
                    />
                    <p className="text-[10px] text-center text-slate-500 font-bold">{lang === 'ar' ? 'تم إرسال الرمز إلى هاتفك' : 'Code sent to your phone'}</p>
                  </div>
                )}
              </div>

              <button onClick={handleZainSubmit} className="w-full py-5 bg-[#ff0000] text-white font-black rounded-2xl shadow-xl shadow-red-500/20 active:scale-95 transition-all">
                {zainStep === 'phone' ? (lang === 'ar' ? 'إرسال رمز التأكيد' : 'Send OTP') : (lang === 'ar' ? 'تأكيد الدفع' : 'Confirm Payment')}
              </button>
              <button onClick={() => setStep('payment_method')} className="w-full py-3 text-slate-500 font-bold text-sm">{lang === 'ar' ? 'تغيير وسيلة الدفع' : 'Change Payment Method'}</button>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center space-y-8 animate-in pulse duration-1000">
              <div className="w-20 h-20 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
              <div className="text-center">
                <p className="text-xl font-black dark:text-white">{lang === 'ar' ? 'جاري تأكيد طلبك...' : 'Finalizing Order...'}</p>
                <p className="text-xs text-slate-500 font-bold mt-2">{lang === 'ar' ? 'لا تغلق المتصفح، طلبك بأمان' : 'Please wait, do not close the window'}</p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        {step === 'cart' && cart.length > 0 && (
          <div className="p-6 border-t dark:border-white/5 bg-slate-50 dark:bg-slate-900/50">
            <div className="flex justify-between items-center mb-6">
              <span className="text-slate-500 font-bold uppercase tracking-widest text-xs">{t.total}</span>
              <span className="text-2xl font-black text-primary">{total.toLocaleString()} {t.iqDinar}</span>
            </div>
            <button 
              onClick={handleInitialCheckout}
              className="w-full py-5 bg-primary text-white font-black rounded-2xl shadow-xl shadow-primary/20 active:scale-95 transition-all"
            >
              {t.checkout}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartModal;
