import React, { useEffect, useState } from 'react';
import { UserProfile, Language, Order, OrderStatus, Product } from '../types';
import { 
  getAllUsers, 
  updateUserRole, 
  getAllOrders, 
  updateOrderStatus, 
  deleteOrder, 
  addProduct, 
  deleteProduct 
} from '../services/firebase';
import { iraqGeo } from '../data/iraqGeo';
import { PRODUCTS } from '../constants';

interface AdminDashboardProps {
  user: UserProfile;
  lang: Language;
  onClose: () => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ user, lang, onClose }) => {
  const [activeTab, setActiveTab] = useState<'orders' | 'users' | 'products'>('orders');
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [customProducts, setCustomProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const [newProduct, setNewProduct] = useState({
    nameEn: '',
    nameAr: '',
    descEn: '',
    descAr: '',
    price: '',
    category: 'electronics' as 'electronics' | 'food' | 'fashion',
    imageUrl: ''
  });

  useEffect(() => {
    loadData();
  }, [activeTab]);

  const loadData = async () => {
    setLoading(true);
    try {
      if (activeTab === 'users') {
        const data = await getAllUsers();
        setUsers(data);
      } else if (activeTab === 'orders') {
        const data = await getAllOrders();
        setOrders(data);
      } else {
        // In a real app we'd fetch from Firestore, here we use static as base
        setCustomProducts(PRODUCTS);
      }
    } catch (err) {
      console.error("Failed to fetch admin data", err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProduct.nameEn || !newProduct.price) return;
    
    try {
      const productData: Omit<Product, 'id'> = {
        name: { en: newProduct.nameEn, ar: newProduct.nameAr || newProduct.nameEn },
        description: { en: newProduct.descEn, ar: newProduct.descAr || newProduct.descEn },
        price: Number(newProduct.price),
        category: newProduct.category,
        imageUrl: newProduct.imageUrl || 'https://via.placeholder.com/400'
      };
      
      await addProduct(productData);
      alert(lang === 'en' ? 'Product added successfully!' : 'تم إضافة المنتج بنجاح!');
      setNewProduct({
        nameEn: '', nameAr: '', descEn: '', descAr: '', price: '', category: 'electronics', imageUrl: ''
      });
      loadData();
    } catch (err) {
      alert("Failed to add product");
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

  const handleApproveOrder = async (orderId: string) => {
    await updateOrderStatus(orderId, 'approved');
    setOrders(orders.map(o => o.id === orderId ? { ...o, status: 'approved' } : o));
  };

  const handleDeleteOrder = async (orderId: string) => {
    if (!confirm(lang === 'en' ? 'Delete this order?' : 'حذف هذا الطلب؟')) return;
    await deleteOrder(orderId);
    setOrders(orders.filter(o => o.id !== orderId));
  };

  const handleDeleteProduct = async (id: string) => {
    if (!confirm(lang === 'en' ? 'Delete this product?' : 'حذف هذا المنتج؟')) return;
    await deleteProduct(id);
    loadData();
  };

  const statusColors: Record<OrderStatus, string> = {
    pending: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
    approved: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
    processing: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    shipped: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400',
    delivered: 'bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-400',
    cancelled: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
  };

  if (user.role !== 'admin') return null;

  return (
    <div className={`fixed inset-0 z-[110] bg-slate-50 dark:bg-slate-950 overflow-y-auto ${lang === 'ar' ? 'font-arabic' : ''}`} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <nav className="sticky top-0 z-20 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-slate-200 dark:border-white/5 px-8 h-20 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <h2 className="text-xl font-black dark:text-white flex items-center gap-3">
            <span className="p-2 bg-[#7f13ec] rounded-lg shadow-lg shadow-[#7f13ec]/20">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
            </span>
            {lang === 'en' ? 'Admin Hub' : 'مركز الإدارة'}
          </h2>
          <div className="flex bg-slate-100 dark:bg-slate-800 rounded-xl p-1 shadow-inner">
            <button 
              onClick={() => setActiveTab('orders')} 
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${activeTab === 'orders' ? 'bg-white dark:bg-slate-700 text-[#7f13ec] dark:text-white shadow-sm' : 'text-slate-500 hover:text-slate-700 dark:hover:text-white'}`}
            >
              {lang === 'en' ? 'Orders' : 'الطلبات'}
            </button>
            <button 
              onClick={() => setActiveTab('users')} 
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${activeTab === 'users' ? 'bg-white dark:bg-slate-700 text-[#7f13ec] dark:text-white shadow-sm' : 'text-slate-500 hover:text-slate-700 dark:hover:text-white'}`}
            >
              {lang === 'en' ? 'Users' : 'المستخدمين'}
            </button>
            <button 
              onClick={() => setActiveTab('products')} 
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${activeTab === 'products' ? 'bg-white dark:bg-slate-700 text-[#7f13ec] dark:text-white shadow-sm' : 'text-slate-500 hover:text-slate-700 dark:hover:text-white'}`}
            >
              {lang === 'en' ? 'Products' : 'المنتجات'}
            </button>
          </div>
        </div>
        <button onClick={onClose} className="p-2 text-slate-400 hover:text-red-500 transition-colors">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/></svg>
        </button>
      </nav>

      <main className="max-w-7xl mx-auto px-8 py-12">
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-12 h-12 border-4 border-[#7f13ec] border-t-transparent rounded-full animate-spin"></div>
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
                    <th className="p-6 text-slate-500 dark:text-slate-400 font-bold text-xs uppercase tracking-widest">{lang === 'en' ? 'Actions' : 'إجراءات'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-white/5">
                  {orders.map(o => (
                    <tr key={o.id} className="hover:bg-slate-50 dark:hover:bg-white/[0.02] transition-colors group">
                      <td className="p-6">
                        <p className="font-bold dark:text-white text-xs">#{o.id.slice(-6).toUpperCase()}</p>
                      </td>
                      <td className="p-6">
                        <p className="font-bold dark:text-white text-sm">{o.customerName}</p>
                        <p className="text-xs text-slate-500">{o.shippingAddress?.phone}</p>
                      </td>
                      <td className="p-6 text-xs text-slate-500 dark:text-slate-400 max-w-[200px]">
                        {getAddressName(o.shippingAddress?.governorate, o.shippingAddress?.district, o.shippingAddress?.subDistrict)}
                      </td>
                      <td className="p-6 font-black text-[#7f13ec] dark:text-[#7f13ec] text-sm">
                        {o.totalAmount.toLocaleString()} IQD
                      </td>
                      <td className="p-6">
                        <span className={`text-[10px] font-black uppercase tracking-tighter px-3 py-1 rounded-lg ${statusColors[o.status]}`}>
                          {o.status}
                        </span>
                        {o.status === 'cancelled' && o.cancellationReason && (
                          <p className="text-[10px] text-red-400 mt-1 italic">Reason: {o.cancellationReason}</p>
                        )}
                      </td>
                      <td className="p-6 space-x-2 rtl:space-x-reverse flex">
                        {o.status === 'pending' && (
                          <button 
                            onClick={() => handleApproveOrder(o.id)}
                            className="p-2 bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500 hover:text-white rounded-lg transition-all"
                            title="Approve"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/></svg>
                          </button>
                        )}
                        <button 
                          onClick={() => handleDeleteOrder(o.id)}
                          className="p-2 bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white rounded-lg transition-all"
                          title="Delete Order"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : activeTab === 'products' ? (
          <div className="space-y-8">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/5 p-8 rounded-3xl shadow-sm">
              <h3 className="text-xl font-black mb-6 dark:text-white">{lang === 'en' ? 'Add New Product' : 'إضافة منتج جديد'}</h3>
              <form onSubmit={handleAddProduct} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input 
                  type="text" placeholder="Name (English)" required
                  className="bg-slate-50 dark:bg-slate-800 p-4 rounded-xl border-none outline-none dark:text-white text-sm"
                  value={newProduct.nameEn} onChange={e => setNewProduct({...newProduct, nameEn: e.target.value})}
                />
                <input 
                  type="text" placeholder="الاسم (عربي)"
                  className="bg-slate-50 dark:bg-slate-800 p-4 rounded-xl border-none outline-none dark:text-white text-sm"
                  value={newProduct.nameAr} onChange={e => setNewProduct({...newProduct, nameAr: e.target.value})}
                />
                <input 
                  type="number" placeholder="Price (IQD)" required
                  className="bg-slate-50 dark:bg-slate-800 p-4 rounded-xl border-none outline-none dark:text-white text-sm"
                  value={newProduct.price} onChange={e => setNewProduct({...newProduct, price: e.target.value})}
                />
                <select 
                  className="bg-slate-50 dark:bg-slate-800 p-4 rounded-xl border-none outline-none dark:text-white text-sm appearance-none"
                  value={newProduct.category} onChange={e => setNewProduct({...newProduct, category: e.target.value as any})}
                >
                  <option value="electronics">Electronics</option>
                  <option value="food">Food</option>
                  <option value="fashion">Fashion</option>
                </select>
                <input 
                  type="url" placeholder="Image URL"
                  className="bg-slate-50 dark:bg-slate-800 p-4 rounded-xl border-none outline-none dark:text-white text-sm md:col-span-2"
                  value={newProduct.imageUrl} onChange={e => setNewProduct({...newProduct, imageUrl: e.target.value})}
                />
                <button type="submit" className="md:col-span-2 py-4 bg-[#7f13ec] text-white font-black rounded-xl hover:bg-[#6c11c9] transition-all">
                  {lang === 'en' ? 'Add Product' : 'حفظ المنتج'}
                </button>
              </form>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/5 rounded-3xl overflow-hidden shadow-sm">
              <table className="w-full text-left rtl:text-right">
                <thead className="bg-slate-50 dark:bg-white/5 border-b border-slate-200 dark:border-white/5">
                  <tr>
                    <th className="p-6 text-slate-500 font-bold text-xs uppercase">{lang === 'en' ? 'Image' : 'صورة'}</th>
                    <th className="p-6 text-slate-500 font-bold text-xs uppercase">{lang === 'en' ? 'Name' : 'الاسم'}</th>
                    <th className="p-6 text-slate-500 font-bold text-xs uppercase">{lang === 'en' ? 'Price' : 'السعر'}</th>
                    <th className="p-6 text-slate-500 font-bold text-xs uppercase">{lang === 'en' ? 'Actions' : 'إجراءات'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-white/5">
                  {customProducts.map(p => (
                    <tr key={p.id}>
                      <td className="p-6"><img src={p.imageUrl} className="w-12 h-12 rounded-lg object-cover" alt="" /></td>
                      <td className="p-6 font-bold dark:text-white text-sm">{p.name?.[lang] || p.name?.['en'] || '...'}</td>
                      <td className="p-6 font-black text-[#7f13ec]">{p.price?.toLocaleString() || '0'} IQD</td>
                      <td className="p-6">
                        <button 
                          onClick={() => handleDeleteProduct(p.id)}
                          className="p-2 text-red-500 hover:bg-red-500/10 rounded-lg"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                        </button>
                      </td>
                    </tr>
                  ))}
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
                  <tr key={u.uid}>
                    <td className="p-6 flex items-center gap-4">
                      <img src={`https://ui-avatars.com/api/?name=${u.name}&background=random`} className="w-10 h-10 rounded-full border dark:border-white/10" alt="" />
                      <div>
                        <p className="font-bold dark:text-white text-sm">{u.name}</p>
                        <p className="text-[10px] text-slate-500">{u.email}</p>
                      </div>
                    </td>
                    <td className="p-6"><span className="text-[10px] font-black uppercase tracking-widest px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded">{u.role}</span></td>
                    <td className="p-6">
                      <button 
                        onClick={() => updateUserRole(u.uid, u.role === 'admin' ? 'customer' : 'admin').then(loadData)} 
                        className="text-xs font-bold text-[#7f13ec] hover:underline"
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