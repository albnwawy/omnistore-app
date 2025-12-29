import React, { useState, useEffect } from 'react';
import { Order, Language } from '../types';
import { getUserOrders, cancelOrder } from '../services/firebase';
import { TRANSLATIONS } from '../constants';

interface OrderHistoryProps {
  userId: string;
  lang: Language;
}

const CANCEL_REASONS = [
  { en: "Found a better price", ar: "وجدت سعراً أفضل" },
  { en: "Ordered by mistake", ar: "تم الطلب عن طريق الخطأ" },
  { en: "Delivery time is too long", ar: "وقت التوصيل طويل جداً" },
  { en: "Other", ar: "سبب آخر" }
];

const OrderHistory: React.FC<OrderHistoryProps> = ({ userId, lang }) => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [cancellingOrder, setCancellingOrder] = useState<Order | null>(null);
  const [selectedReason, setSelectedReason] = useState("");
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    loadOrders();
  }, [userId]);

  const loadOrders = async () => {
    setLoading(true);
    const data = await getUserOrders(userId);
    setOrders(data);
    setLoading(false);
  };

  const handleCancelClick = (order: Order) => {
    setCancellingOrder(order);
  };

  const confirmCancellation = async () => {
    if (!cancellingOrder || !selectedReason) return;
    try {
      await cancelOrder(cancellingOrder.id, selectedReason);
      setCancellingOrder(null);
      setSelectedReason("");
      loadOrders();
      alert(lang === 'en' ? 'Order cancelled successfully' : 'تم إلغاء الطلب بنجاح');
    } catch (err) {
      alert("Error cancelling order");
    }
  };

  if (loading) return <div className="p-10 text-center animate-pulse text-slate-400">Loading Orders...</div>;

  return (
    <div className="space-y-6">
      {orders.length === 0 ? (
        <div className="text-center py-10 text-slate-500">
          {lang === 'en' ? "You haven't placed any orders yet." : "لم تقم بتقديم أي طلبات بعد."}
        </div>
      ) : (
        orders.map(order => (
          <div key={order.id} className="bg-white/5 border border-white/5 rounded-2xl p-6 transition-all hover:border-white/10">
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Order ID: #{order.id.slice(-6).toUpperCase()}</p>
                <p className="text-lg font-black text-white mt-1">{order.totalAmount?.toLocaleString()} IQD</p>
              </div>
              <div className="flex flex-col items-end gap-2">
                <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter ${
                  order.status === 'pending' ? 'bg-amber-500/20 text-amber-500' :
                  order.status === 'approved' ? 'bg-emerald-500/20 text-emerald-500' :
                  order.status === 'cancelled' ? 'bg-red-500/20 text-red-500' :
                  'bg-indigo-500/20 text-indigo-500'
                }`}>
                  {order.status}
                </span>
                
                {order.status === 'pending' ? (
                  <button 
                    onClick={() => handleCancelClick(order)}
                    className="text-[10px] font-bold text-red-400 hover:text-red-300 underline underline-offset-4"
                  >
                    {lang === 'en' ? 'Cancel Order' : 'إلغاء الطلب'}
                  </button>
                ) : (
                  <span className="text-[10px] text-slate-500 italic">
                    {order.status === 'cancelled' ? '' : (lang === 'en' ? 'Cannot Cancel' : 'لا يمكن الإلغاء')}
                  </span>
                )}
              </div>
            </div>
            
            <div className="space-y-2 border-t border-white/5 pt-4">
              {order.items?.map((item, idx) => (
                <div key={idx} className="flex justify-between text-xs text-slate-400">
                  <span>{(item?.name?.[lang] || item?.name?.['en'] || '...') + ` x ${item.quantity}`}</span>
                  <span>{((item.flashSalePrice || item.price || 0) * item.quantity).toLocaleString()} IQD</span>
                </div>
              ))}
            </div>
          </div>
        ))
      )}

      {cancellingOrder && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
          <div className="w-full max-w-sm bg-slate-900 border border-white/10 rounded-3xl p-8 animate-in zoom-in duration-300">
            <h3 className="text-xl font-black text-white mb-6">
              {lang === 'en' ? 'Cancel Order' : 'إلغاء الطلب'}
            </h3>
            <p className="text-slate-400 text-sm mb-6">
              {lang === 'en' ? 'Please select a reason for cancellation:' : 'يرجى اختيار سبب الإلغاء:'}
            </p>
            
            <div className="space-y-3 mb-8">
              {CANCEL_REASONS.map((r, i) => (
                <label key={i} className={`flex items-center gap-3 p-4 rounded-xl border transition-all cursor-pointer ${
                  selectedReason === r.en ? 'bg-[#7f13ec]/20 border-[#7f13ec] text-white' : 'bg-white/5 border-transparent text-slate-400 hover:bg-white/10'
                }`}>
                  <input 
                    type="radio" name="reason" className="hidden" 
                    onChange={() => setSelectedReason(r.en)} 
                  />
                  <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${selectedReason === r.en ? 'border-[#7f13ec]' : 'border-slate-600'}`}>
                    {selectedReason === r.en && <div className="w-2 h-2 bg-[#7f13ec] rounded-full"></div>}
                  </div>
                  <span className="text-sm font-bold">{r[lang]}</span>
                </label>
              ))}
            </div>

            <div className="flex gap-4">
              <button 
                onClick={() => setCancellingOrder(null)}
                className="flex-1 py-4 text-slate-400 font-bold hover:text-white transition-all"
              >
                {lang === 'en' ? 'Keep Order' : 'تراجع'}
              </button>
              <button 
                onClick={confirmCancellation}
                disabled={!selectedReason}
                className="flex-1 py-4 bg-red-600 hover:bg-red-500 text-white font-bold rounded-2xl transition-all disabled:opacity-50"
              >
                {lang === 'en' ? 'Confirm' : 'تأكيد الإلغاء'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderHistory;