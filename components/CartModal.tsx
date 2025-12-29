
import React, { useState } from 'react';
import { CartItem, UserProfile, Language } from '../types';
import { TRANSLATIONS } from '../constants';
import { createOrder } from '../services/firebase';
import { processPayment } from '../services/paymentService';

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
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState('');

  const total = cart.reduce((acc, item) => acc + (item.flashSalePrice || item.price) * item.quantity, 0);

  const handleCheckout = async () => {
    if (!user) {
      onOpenAuth();
      return;
    }

    // Validate shipping info - CRITICAL for Iraqi context
    if (!user.phone || !user.governorate || !user.district) {
      setError(lang === 'en' 
        ? 'Please complete your address (Governorate, District) and phone in profile first.' 
        : 'يرجى إكمال معلومات العنوان (المحافظة، القضاء) ورقم الهاتف في ملفك الشخصي أولاً.');
      
      // Auto-trigger profile modal after small delay
      setTimeout(() => {
        onOpenProfile();
      }, 2500);
      return;
    }

    try {
      setIsProcessing(true);
      setError('');

      // STEP 1: Process Payment through Mock Gateway (ZainCash/QiCard)
      const paymentResponse = await processPayment(total, `order-${Date.now()}`);

      if (!paymentResponse.success) {
        throw new Error(lang === 'en' ? 'Payment Gateway Error' : 'فشل في بوابة الدفع');
      }

      // STEP 2: Create Order Record in Database
      const orderData = {
        userId: user.uid,
        customerName: user.name,
        items: cart,
        totalAmount: total,
        status: 'pending' as const,
        shippingAddress: {
          governorate: user.governorate,
          district: user.district,
          subDistrict: user.subDistrict || '',
          phone: user.phone,
          details: `TXN_ID: ${paymentResponse.transactionId}` // Storing the mock transaction ID
        }
      };

      await createOrder(orderData);
      
      onCheckoutSuccess();
      const successMessage = lang === 'en' 
        ? `Order placed & Payment verified! TXN: ${paymentResponse.transactionId}. We will contact you soon.`
        : `تم تأكيد الدفع وتقديم الطلب! رقم العملية: ${paymentResponse.transactionId}. سنتصل بك قريباً.`;
      
      alert(successMessage);
      onClose();
    } catch (err: any) {
      setError(lang === 'en' ? 'Transaction failed. Please try again.' : 'فشلت العملية. يرجى المحاولة مرة أخرى.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex justify-end">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose}></div>
      <div className={`relative w-full max-w-md bg-white dark:bg-slate-950 border-l border-slate-200 dark:border-white/5 h-full flex flex-col animate-in ${lang === 'ar' ? 'slide-in-from-left' : 'slide-in-from-right'} duration-300`}>
        <div className="p-6 border-b border-slate-200 dark:border-white/5 flex items-center justify-between">
          <h2 className="text-2xl font-bold dark:text-white">{t.cart}</h2>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-white transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-slate-400 dark:text-slate-500">
              <svg className="w-16 h-16 mb-4 opacity-20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/></svg>
              <p>{lang === 'en' ? 'Your cart is empty' : 'سلتك فارغة'}</p>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.id} className="flex gap-4 group animate-in fade-in slide-in-from-right-4">
                <img src={item.imageUrl} className="w-20 h-20 rounded-xl object-cover border dark:border-white/5" alt="" />
                <div className="flex-1">
                  <h5 className="font-bold text-sm dark:text-white">{item.name[lang]}</h5>
                  <p className="text-indigo-600 dark:text-indigo-400 font-bold text-sm">{(item.flashSalePrice || item.price).toLocaleString()} {t.iqDinar}</p>
                  <div className="flex items-center gap-3 mt-2">
                    <button 
                      className="w-8 h-8 flex items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors" 
                      onClick={() => onUpdateQuantity(item.id, -1)}
                      disabled={isProcessing}
                    >-</button>
                    <span className="text-xs font-bold dark:text-white w-4 text-center">{item.quantity}</span>
                    <button 
                      className="w-8 h-8 flex items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors" 
                      onClick={() => onUpdateQuantity(item.id, 1)}
                      disabled={isProcessing}
                    >+</button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="p-6 border-t border-slate-200 dark:border-white/5 bg-slate-50 dark:bg-slate-900/50">
          {error && <p className="mb-4 text-xs text-red-600 dark:text-red-400 font-bold bg-red-100 dark:bg-red-400/10 p-3 rounded-lg border border-red-200 dark:border-red-400/20">{error}</p>}
          <div className="flex justify-between items-center mb-6">
            <span className="text-slate-500 dark:text-slate-400">{t.total}</span>
            <span className="text-2xl font-black dark:text-white">{total.toLocaleString()} {t.iqDinar}</span>
          </div>
          <button 
            disabled={cart.length === 0 || isProcessing}
            onClick={handleCheckout}
            className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl font-bold transition-all shadow-xl shadow-indigo-600/20 disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {isProcessing ? (
              <div className="flex items-center gap-2 animate-pulse">
                <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                <span>{lang === 'en' ? 'Processing Safe Payment...' : 'جاري معالجة الدفع الآمن...'}</span>
              </div>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"/></svg>
                {t.checkout}
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartModal;
