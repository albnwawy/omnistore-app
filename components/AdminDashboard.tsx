
import React, { useEffect, useState } from 'react';
import { UserProfile, Language, Order, OrderStatus } from '../types';
import { getAllUsers, updateUserRole, getAllOrders, updateOrderStatus } from '../services/firebase';
import { iraqGeo } from '../data/iraqGeo';

interface AdminDashboardProps {
  user: UserProfile;
  lang: Language;
  onClose: () => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ user, lang, onClose }) => {
  const [activeTab, setActiveTab] = useState<'orders' | 'users'>('orders');
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, [activeTab]);

  const loadData = async () => {
    setLoading(true);
    try {
      if (activeTab === 'users') {
        const data = await getAllUsers();
        setUsers(data);
      } else {
        const data = await getAllOrders();
        setOrders(data);
      }
    } catch (err) {
      console.error("Failed to fetch admin data", err);
    } finally {
      setLoading(false);
    }
  };

  const getAddressName = (governorateId?: string, districtId?: string, subDistrictId?: string) => {
    if (!governorateId) return 'N/A';
    const gov = iraqGeo.find(g => g.id.toString() === governorateId);
    const dist = gov?.districts.find(d => d.id.toString() === districtId);
    const sub = dist?.subdistricts.find(s => s.id.toString() === subDistrictId);
    
    const govName = lang === 'ar' ? gov?.name_ar : gov?.name_en;
    const distName = lang === 'ar' ? dist?.name_ar : dist?.name_en;
    const subName = lang === 'ar' ? sub?.name_ar : sub?.name_en;

    return `${govName || '??'} / ${distName || '??'} ${subName ? `/ ${subName}` : ''}`;
  };

  const handleStatusUpdate = async (orderId: string, status: OrderStatus) => {
    try {
      await updateOrderStatus(orderId, status);
      setOrders(orders.map(o => o.id === orderId ? { ...o, status } : o));
    } catch (err) {
      alert("Failed to update status");
    }
  };

  const statusColors: Record<OrderStatus, string> = {
    pending: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
    processing: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    shipped: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400',
    delivered: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
    cancelled: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
  };

  // Stats
  const totalRevenue = orders.reduce((sum, o) => o.status !== 'cancelled' ? sum + o.totalAmount : sum, 0);
  const pendingCount = orders.filter(o => o.status === 'pending').length;

  if (user.role !== 'admin') return null;

  return (
    <div className={`fixed inset-0 z-[110] bg-slate-50 dark:bg-slate-950 overflow-y-auto ${lang === 'ar' ? 'font-arabic' : ''}`} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <nav className="sticky top-0 z-20 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-slate-200 dark:border-white/5 px-8 h-20 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <h2 className="text-xl font-black dark:text-white flex items-center gap-3">
            <span className="p-2 bg-indigo-600 rounded-lg shadow-lg shadow-indigo-600/20">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
            </span>
            {lang === 'en' ? 'Admin Dashboard' : 'لوحة الإدارة'}
          </h2>
          <div className="flex bg-slate-100 dark:bg-slate-800 rounded-xl p-1 shadow-inner">
            <button 
              onClick={() => setActiveTab('orders')} 
              className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'orders' ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-white shadow-sm' : 'text-slate-500 hover:text-slate-700 dark:hover:text-white'}`}
            >
              {lang === 'en' ? 'Orders' : 'الطلبات'}
            </button>
            <button 
              onClick={() => setActiveTab('users')} 
              className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'users' ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-white shadow-sm' : 'text-slate-500 hover:text-slate-700 dark:hover:text-white'}`}
            >
              {lang === 'en' ? 'Users' : 'المستخدمين'}
            </button>
          </div>
        </div>
        <button onClick={onClose} className="p-2 text-slate-400 hover:text-red-500 transition-colors">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/></svg>
        </button>
      </nav>

      <main className="max-w-7xl mx-auto px-8 py-12">
        {/* Statistics Cards */}
        {activeTab === 'orders' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-white/5 p-8 rounded-3xl shadow-sm">
              <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">{lang === 'en' ? 'Total Revenue' : 'إجمالي الإيرادات'}</p>
              <p className="text-3xl font-black text-emerald-600 dark:text-emerald-400">{totalRevenue.toLocaleString()} <span className="text-sm font-normal">IQD</span></p>
            </div>
            <div className="bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-white/5 p-8 rounded-3xl shadow-sm">
              <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">{lang === 'en' ? 'Total Orders' : 'إجمالي الطلبات'}</p>
              <p className="text-3xl font-black dark:text-white">{orders.length}</p>
            </div>
            <div className="bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-white/5 p-8 rounded-3xl shadow-sm">
              <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">{lang === 'en' ? 'Pending Action' : 'طلبات معلقة'}</p>
              <p className="text-3xl font-black text-amber-500">{pendingCount}</p>
            </div>
          </div>
        )}

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : activeTab === 'orders' ? (
          <div className="bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-white/5 rounded-3xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left rtl:text-right">
                <thead className="bg-slate-50 dark:bg-white/5 border-b border-slate-200 dark:border-white/5">
                  <tr>
                    <th className="p-6 text-slate-500 dark:text-slate-400 font-bold text-xs uppercase tracking-widest">{lang === 'en' ? 'Order ID' : 'رقم الطلب'}</th>
                    <th className="p-6 text-slate-500 dark:text-slate-400 font-bold text-xs uppercase tracking-widest">{lang === 'en' ? 'Customer' : 'الزبون'}</th>
                    <th className="p-6 text-slate-500 dark:text-slate-400 font-bold text-xs uppercase tracking-widest">{lang === 'en' ? 'Address' : 'العنوان'}</th>
                    <th className="p-6 text-slate-500 dark:text-slate-400 font-bold text-xs uppercase tracking-widest">{lang === 'en' ? 'Total' : 'المجموع'}</th>
                    <th className="p-6 text-slate-500 dark:text-slate-400 font-bold text-xs uppercase tracking-widest">{lang === 'en' ? 'Status' : 'الحالة'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-white/5">
                  {orders.map(o => (
                    <tr key={o.id} className="hover:bg-slate-50 dark:hover:bg-white/[0.02] transition-colors group">
                      <td className="p-6">
                        <p className="font-bold dark:text-white text-xs">#{o.id.slice(-6).toUpperCase()}</p>
                        <p className="text-[10px] text-slate-400 mt-1">
                          {o.createdAt?.seconds ? new Date(o.createdAt.seconds * 1000).toLocaleDateString() : 'Just now'}
                        </p>
                      </td>
                      <td className="p-6">
                        <p className="font-bold dark:text-white text-sm">{o.customerName}</p>
                        <p className="text-xs text-slate-500">{o.shippingAddress?.phone || 'N/A'}</p>
                      </td>
                      <td className="p-6 text-xs text-slate-500 dark:text-slate-400 max-w-[200px]">
                        {getAddressName(o.shippingAddress?.governorate, o.shippingAddress?.district, o.shippingAddress?.subDistrict)}
                      </td>
                      <td className="p-6 font-black text-indigo-600 dark:text-indigo-400 text-sm">
                        {o.totalAmount.toLocaleString()} <span className="text-[10px]">IQD</span>
                      </td>
                      <td className="p-6">
                        <div className="relative inline-block w-full">
                          <select 
                            value={o.status}
                            onChange={(e) => handleStatusUpdate(o.id, e.target.value as OrderStatus)}
                            className={`w-full text-[10px] font-black uppercase tracking-tighter px-3 py-1.5 rounded-lg border-none outline-none cursor-pointer appearance-none transition-all ${statusColors[o.status]}`}
                          >
                            <option value="pending">Pending</option>
                            <option value="processing">Processing</option>
                            <option value="shipped">Shipped</option>
                            <option value="delivered">Delivered</option>
                            <option value="cancelled">Cancelled</option>
                          </select>
                          <div className="absolute inset-y-0 right-2 flex items-center pointer-events-none opacity-50">
                             <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd"/></svg>
                          </div>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {orders.length === 0 && (
                    <tr>
                      <td colSpan={5} className="p-20 text-center text-slate-400">
                        No orders found yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-white/5 rounded-3xl overflow-hidden shadow-sm">
            <table className="w-full text-left rtl:text-right">
              <thead className="bg-slate-50 dark:bg-white/5 border-b border-slate-200 dark:border-white/5">
                <tr>
                  <th className="p-6 text-slate-500 dark:text-slate-400 font-bold text-xs uppercase tracking-widest">{lang === 'en' ? 'User' : 'المستخدم'}</th>
                  <th className="p-6 text-slate-500 dark:text-slate-400 font-bold text-xs uppercase tracking-widest">{lang === 'en' ? 'Role' : 'الصلاحية'}</th>
                  <th className="p-6 text-slate-500 dark:text-slate-400 font-bold text-xs uppercase tracking-widest">{lang === 'en' ? 'Actions' : 'الإجراءات'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-white/5">
                {users.map(u => (
                  <tr key={u.uid} className="hover:bg-slate-50 dark:hover:bg-white/[0.02] transition-colors">
                    <td className="p-6 flex items-center gap-4">
                      <img src={`https://ui-avatars.com/api/?name=${u.name}&background=random`} className="w-10 h-10 rounded-full border dark:border-white/10" alt="" />
                      <div>
                        <p className="font-bold dark:text-white text-sm">{u.name}</p>
                        <p className="text-[10px] text-slate-500">{u.email}</p>
                      </div>
                    </td>
                    <td className="p-6">
                      <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded-md ${u.role === 'admin' ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400' : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'}`}>
                        {u.role}
                      </span>
                    </td>
                    <td className="p-6">
                      <button 
                        onClick={() => updateUserRole(u.uid, u.role === 'admin' ? 'customer' : 'admin').then(loadData)} 
                        className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline underline-offset-4"
                      >
                        {u.role === 'admin' ? (lang === 'en' ? 'Revoke Admin' : 'إزالة الأدمن') : (lang === 'en' ? 'Make Admin' : 'جعله أدمن')}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
