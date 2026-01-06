
import React, { useState, useEffect } from 'react';
import { Order, Language, OrderStatus } from '../types';
import { getUserOrders, cancelOrder } from '../services/firebase';
import { TRANSLATIONS } from '../constants';

interface OrderHistoryProps {
  userId: string;
  lang: Language;
}

const CANCEL_REASONS = [
  { en: "Found a better price", ar: "وجدت سعراً أفضل" },
  { en: "Ordered by mistake", ar: "تم الطلب عن طريق الخطأ" },
  { en: "Other", ar: "سبب آخر" }
];

const ORDER_STEPS: OrderStatus[] = ['pending', 'approved', 'processing', 'shipped', 'delivered'];

const OrderHistory: React.FC<OrderHistoryProps> = ({ userId, lang }) => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);
  const [cancellingOrder, setCancellingOrder] = useState<Order | null>(null);
  const [selectedReason, setSelectedReason] = useState("");
  const t = TRANSLATIONS[lang];

  useEffect(() => { loadOrders(); }, [userId]);

  const loadOrders = async () => {
    setLoading(true);
    const data = await getUserOrders(userId);
    setOrders(data);
    setLoading(false);
  };

  const confirmCancellation = async () => {
    if (!cancellingOrder || !selectedReason) return;
    await cancelOrder(cancellingOrder.id, selectedReason);
    setCancellingOrder(null);
    setSelectedReason("");
    loadOrders();
  };

  const getStatusIndex = (status: OrderStatus) => ORDER_STEPS.indexOf(status);

  if (loading) return <div className="p-10 text-center animate-pulse text-slate-400">Loading Tracking Hub...</div>;

  return (
    <div className="space-y-6">
      <h3 className="text-xl font-black text-white mb-6 flex items-center gap-3">
        <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>
        {t.trackOrder}
      </h3>

      {orders.length === 0 ? (
        <div className="text-center py-10 text-slate-500 bg-white/5 rounded-3xl border border-dashed border-white/10">
          {lang === 'en' ? "No active orders found." : "لا توجد طلبات نشطة حالياً."}
        </div>
      ) : (
        orders.map(order => {
          const currentIndex = getStatusIndex(order.status);
          const isCancelled = order.status === 'cancelled';

          return (
            <div key={order.id} className="bg-slate-900/50 border border-white/5 rounded-[2rem] overflow-hidden transition-all hover:border-primary/30">
              <div className="p-6">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <p className="text-[10px] text-primary font-black uppercase tracking-[0.2em]">#{order.id.slice(-6).toUpperCase()}</p>
                    <p className="text-xl font-black text-white mt-1">{(order.totalAmount || 0).toLocaleString()} {t.iqDinar}</p>
                    <p className="text-[10px] text-slate-500 mt-1">{new Date(order.createdAt?.seconds * 1000 || Date.now()).toLocaleDateString(lang === 'ar' ? 'ar-IQ' : 'en-US')}</p>
                  </div>
                  <button 
                    onClick={() => setExpandedOrder(expandedOrder === order.id ? null : order.id)}
                    className="px-4 py-2 bg-white/5 hover:bg-primary/20 text-xs font-bold rounded-xl transition-all text-slate-300"
                  >
                    {expandedOrder === order.id ? t.hideDetails : t.viewDetails}
                  </button>
                </div>

                {/* Progress Visualizer */}
                {!isCancelled ? (
                  <div className="relative pt-10 pb-4">
                    <div className="absolute top-10 inset-x-0 h-1 bg-slate-800 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-primary to-purple-400 transition-all duration-1000"
                        style={{ width: `${(currentIndex / (ORDER_STEPS.length - 1)) * 100}%` }}
                      ></div>
                    </div>
                    <div className="relative flex justify-between items-center px-1">
                      {ORDER_STEPS.map((step, idx) => (
                        <div key={step} className="flex flex-col items-center">
                          <div className={`w-3 h-3 rounded-full transition-all duration-500 z-10 ${
                            idx <= currentIndex ? 'bg-primary scale-125 ring-4 ring-primary/20 shadow-[0_0_15px_rgba(127,19,236,0.5)]' : 'bg-slate-700'
                          }`}></div>
                          <span className={`text-[8px] font-black uppercase tracking-tighter mt-4 transition-colors ${
                            idx <= currentIndex ? 'text-white' : 'text-slate-600'
                          }`}>
                            {t[step]}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-2xl flex items-center gap-3">
                    <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                    <p className="text-xs font-bold text-red-500">{t.cancelled}: {order.cancellationReason}</p>
                  </div>
                )}
              </div>

              {/* Collapsible Details */}
              {expandedOrder === order.id && (
                <div className="px-6 pb-6 pt-2 space-y-4 border-t border-white/5 animate-in slide-in-from-top-4 duration-300">
                  <div className="space-y-2">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="flex justify-between items-center text-xs">
                        <div className="flex items-center gap-3">
                          <img src={item.imageUrl} className="w-8 h-8 rounded-lg object-cover" alt="" />
                          <span className="text-slate-300 font-bold">{item.name[lang]} <span className="text-slate-600 ml-1">x{item.quantity}</span></span>
                        </div>
                        <span className="text-white font-black">{((item.price || 0) * (item.quantity || 1)).toLocaleString()} {t.iqDinar}</span>
                      </div>
                    ))}
                  </div>
                  <div className="pt-4 border-t border-white/5 flex justify-between items-center">
                    <div className="text-xs">
                      <p className="text-slate-500 mb-1 tracking-widest uppercase text-[8px] font-black">{lang === 'ar' ? 'عنوان الشحن' : 'Shipping To'}</p>
                      <p className="text-white font-bold">{order.shippingAddress?.governorate || 'N/A'} - {order.shippingAddress?.district || 'N/A'}</p>
                    </div>
                    {!isCancelled && order.status === 'pending' && (
                      <button 
                        onClick={() => setCancellingOrder(order)}
                        className="text-[10px] font-black text-red-500/50 hover:text-red-500 transition-all uppercase tracking-widest"
                      >
                        {lang === 'ar' ? 'إلغاء الطلب' : 'Cancel Order'}
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })
      )}

      {/* Cancellation Modal */}
      {cancellingOrder && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
          <div className="w-full max-w-sm bg-slate-950 border border-white/10 rounded-[2.5rem] p-8">
            <h3 className="text-xl font-black text-white mb-6">{lang === 'ar' ? 'سبب الإلغاء' : 'Cancellation Reason'}</h3>
            <div className="space-y-3 mb-8">
              {CANCEL_REASONS.map((r, i) => (
                <button 
                  key={i} 
                  onClick={() => setSelectedReason(r.en)} 
                  className={`w-full p-4 rounded-2xl border text-sm font-bold transition-all text-right ${
                    selectedReason === r.en ? 'bg-primary/20 border-primary text-white' : 'bg-white/5 border-transparent text-slate-500'
                  }`}
                >
                  {r[lang]}
                </button>
              ))}
            </div>
            <div className="flex gap-4">
              <button onClick={() => setCancellingOrder(null)} className="flex-1 py-4 text-slate-400 font-bold">{lang === 'ar' ? 'تراجع' : 'Keep it'}</button>
              <button onClick={confirmCancellation} disabled={!selectedReason} className="flex-1 py-4 bg-red-600 text-white rounded-2xl font-black disabled:opacity-50">
                {lang === 'ar' ? 'تأكيد الإلغاء' : 'Confirm'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderHistory;
