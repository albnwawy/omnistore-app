
import React, { useEffect, useState } from 'react';
import { UserProfile, Language, Order, OrderStatus, Product, BlogPost } from '../types';
import { 
  getAllUsers, 
  getAllOrders, 
  addProduct as apiAddProduct,
  getBlogPosts,
  saveBlogPost,
  deleteBlogPost,
  updateUserProfile
} from '../services/firebase';

interface AdminDashboardProps {
  user: UserProfile;
  lang: Language;
  onClose: () => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ user, lang, onClose }) => {
  const [activeTab, setActiveTab] = useState<'orders' | 'users' | 'products' | 'blog'>('orders');
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  // Stats for the header
  const stats = {
    totalOrders: orders.length,
    totalUsers: users.length,
    activeBlog: blogPosts.length,
    revenue: orders.filter(o => o.status === 'delivered').reduce((sum, o) => sum + (o.totalAmount || 0), 0)
  };

  // Form States
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
  const [newBlog, setNewBlog] = useState<Partial<BlogPost>>({
    title: { ar: '', en: '' },
    excerpt: { ar: '', en: '' },
    content: { ar: '', en: '' },
    category: 'Tech',
    imageUrl: '',
    author: 'Omni Admin'
  });

  const [newProduct, setNewProduct] = useState<Partial<Product>>({
    name: { ar: '', en: '' },
    price: 0,
    category: 'electronics',
    imageUrl: ''
  });

  useEffect(() => { loadData(); }, [activeTab]);

  const loadData = async () => {
    setLoading(true);
    try {
      if (activeTab === 'users') setUsers(await getAllUsers());
      else if (activeTab === 'orders') setOrders(await getAllOrders());
      else if (activeTab === 'blog') setBlogPosts(await getBlogPosts());
    } finally { setLoading(false); }
  };

  const toggleUserRole = async (targetUser: UserProfile) => {
    const newRole = targetUser.role === 'admin' ? 'customer' : 'admin';
    if (confirm(lang === 'ar' ? `هل أنت متأكد من تغيير صلاحية ${targetUser.name}؟` : `Change role for ${targetUser.name}?`)) {
      await updateUserProfile(targetUser.uid, { role: newRole });
      loadData();
    }
  };

  const handleSaveBlog = async (e: React.FormEvent) => {
    e.preventDefault();
    const postToSave: BlogPost = {
      id: editingPost?.id || 'post-' + Date.now(),
      title: newBlog.title!,
      excerpt: newBlog.excerpt!,
      content: newBlog.content!,
      imageUrl: newBlog.imageUrl!,
      category: newBlog.category!,
      author: newBlog.author!,
      date: new Date().toISOString().split('T')[0]
    } as BlogPost;

    await saveBlogPost(postToSave);
    setEditingPost(null);
    setNewBlog({ title: { ar: '', en: '' }, excerpt: { ar: '', en: '' }, content: { ar: '', en: '' }, category: 'Tech', imageUrl: '', author: 'Omni Admin' });
    loadData();
  };

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    await apiAddProduct(newProduct);
    alert(lang === 'ar' ? 'تم إضافة المنتج وإرسال تنبيه للزبائن!' : 'Product added and notification sent!');
    setNewProduct({ name: { ar: '', en: '' }, price: 0, category: 'electronics', imageUrl: '' });
  };

  if (user.role !== 'admin') return null;

  return (
    <div className={`fixed inset-0 z-[2000] bg-slate-950 overflow-y-auto custom-scrollbar ${lang === 'ar' ? 'font-arabic' : ''}`} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      {/* Dynamic Background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-primary/10 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[30%] h-[30%] bg-purple-900/10 blur-[100px] rounded-full"></div>
      </div>

      <nav className="sticky top-0 z-[2010] bg-slate-900/95 backdrop-blur-2xl border-b border-white/10 px-4 md:px-8 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4 w-full md:w-auto">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/30 shrink-0">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
          </div>
          <h2 className="text-xl font-black text-white whitespace-nowrap">{lang === 'en' ? 'Admin Hub' : 'مركز الإدارة'}</h2>
        </div>
        
        <div className="flex bg-white/5 p-1 rounded-2xl border border-white/5 w-full md:w-auto overflow-x-auto no-scrollbar justify-center">
          {[
            { id: 'orders', label: lang === 'ar' ? 'الطلبات' : 'Orders' },
            { id: 'users', label: lang === 'ar' ? 'المستخدمين' : 'Users' },
            { id: 'products', label: lang === 'ar' ? 'المنتجات' : 'Products' },
            { id: 'blog', label: lang === 'ar' ? 'المدونة' : 'Blog' }
          ].map((tab: any) => (
            <button 
              key={tab.id} 
              onClick={() => setActiveTab(tab.id)} 
              className={`px-4 md:px-6 py-2 rounded-xl text-xs font-black transition-all whitespace-nowrap ${activeTab === tab.id ? 'bg-primary text-white shadow-lg' : 'text-slate-500 hover:text-white'}`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <button onClick={onClose} className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 text-slate-400 hover:text-red-500 hover:bg-red-500/10 transition-all shrink-0">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12"/></svg>
        </button>
      </nav>

      <main className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 py-10 space-y-10">
        
        {/* Statistics Bar - Improved spacing and responsive grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: lang === 'ar' ? 'إجمالي المبيعات' : 'Revenue', value: (stats.revenue || 0).toLocaleString(), unit: lang === 'ar' ? 'د.ع' : 'IQD', color: 'text-emerald-400' },
            { label: lang === 'ar' ? 'الطلبات' : 'Orders', value: stats.totalOrders, unit: '', color: 'text-primary' },
            { label: lang === 'ar' ? 'المستخدمين' : 'Users', value: stats.totalUsers, unit: '', color: 'text-amber-400' },
            { label: lang === 'ar' ? 'مقالات المدونة' : 'Blog Posts', value: stats.activeBlog, unit: '', color: 'text-blue-400' }
          ].map((stat, i) => (
            <div key={i} className="bg-white/5 border border-white/5 p-6 rounded-[2rem] backdrop-blur-xl flex flex-col justify-center min-h-[120px]">
              <p className="text-[10px] font-black uppercase text-slate-500 tracking-widest mb-2">{stat.label}</p>
              <div className="flex items-baseline gap-2 overflow-hidden">
                <p className={`text-2xl md:text-3xl font-black truncate ${stat.color}`}>{stat.value}</p>
                {stat.unit && <span className={`text-xs font-bold ${stat.color} opacity-80`}>{stat.unit}</span>}
              </div>
            </div>
          ))}
        </div>

        {loading && activeTab !== 'products' && activeTab !== 'blog' ? (
          <div className="flex flex-col items-center justify-center py-32 space-y-4">
            <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
            <p className="text-slate-500 font-bold">{lang === 'ar' ? 'جاري تحميل البيانات...' : 'Fetching Data...'}</p>
          </div>
        ) : activeTab === 'users' ? (
          <div className="bg-white/5 border border-white/5 rounded-[2.5rem] overflow-hidden backdrop-blur-xl">
            <div className="overflow-x-auto">
              <table className="w-full text-right" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
                <thead>
                  <tr className="bg-white/5 text-slate-500 text-[10px] font-black uppercase tracking-widest">
                    <th className="px-8 py-6">{lang === 'ar' ? 'المستخدم' : 'User'}</th>
                    <th className="px-8 py-6">{lang === 'ar' ? 'الصلاحية' : 'Role'}</th>
                    <th className="px-8 py-6 text-center">{lang === 'ar' ? 'الإجراءات' : 'Actions'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {users.map(u => (
                    <tr key={u.uid} className="hover:bg-white/[0.02] transition-colors group">
                      <td className="px-8 py-5">
                        <div className="flex items-center gap-4">
                          <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(u.name)}&background=7f13ec&color=fff`} className="w-10 h-10 rounded-full" alt="" />
                          <div>
                            <p className="text-white font-bold">{u.name}</p>
                            <p className="text-xs text-slate-500">{u.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-5">
                        <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase ${u.role === 'admin' ? 'bg-amber-400/10 text-amber-400' : 'bg-slate-400/10 text-slate-400'}`}>
                          {u.role}
                        </span>
                      </td>
                      <td className="px-8 py-5 text-center">
                        <button 
                          onClick={() => toggleUserRole(u)}
                          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${u.role === 'admin' ? 'text-red-400 hover:bg-red-400/10' : 'text-primary hover:bg-primary/10'}`}
                        >
                          {u.role === 'admin' ? (lang === 'ar' ? 'إزالة الإدارة' : 'Revoke Admin') : (lang === 'ar' ? 'جعل أدمن' : 'Promote to Admin')}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : activeTab === 'orders' ? (
          <div className="bg-white/5 border border-white/5 rounded-[2.5rem] overflow-hidden backdrop-blur-xl">
            <div className="overflow-x-auto">
              <table className="w-full text-right" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
                <thead>
                  <tr className="bg-white/5 text-slate-500 text-[10px] font-black uppercase tracking-widest">
                    <th className="px-8 py-6">{lang === 'ar' ? 'الطلب' : 'Order'}</th>
                    <th className="px-8 py-6">{lang === 'ar' ? 'الزبون' : 'Customer'}</th>
                    <th className="px-8 py-6">{lang === 'ar' ? 'المجموع' : 'Total'}</th>
                    <th className="px-8 py-6">{lang === 'ar' ? 'الحالة' : 'Status'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {orders.map(o => (
                    <tr key={o.id} className="hover:bg-white/[0.02] transition-colors">
                      <td className="px-8 py-5">
                        <p className="text-primary font-black">#{o.id.slice(-6).toUpperCase()}</p>
                        <p className="text-[10px] text-slate-500">{new Date(o.createdAt?.seconds * 1000 || Date.now()).toLocaleDateString()}</p>
                      </td>
                      <td className="px-8 py-5">
                        <p className="text-white font-bold">{o.customerName}</p>
                        <p className="text-xs text-slate-500">{o.shippingAddress?.phone || 'N/A'}</p>
                      </td>
                      <td className="px-8 py-5">
                        <p className="text-white font-black">{(o.totalAmount || 0).toLocaleString()} د.ع</p>
                      </td>
                      <td className="px-8 py-5">
                        <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase ${
                          o.status === 'delivered' ? 'bg-emerald-400/10 text-emerald-400' :
                          o.status === 'cancelled' ? 'bg-red-400/10 text-red-400' :
                          'bg-primary/10 text-primary animate-pulse'
                        }`}>
                          {o.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : activeTab === 'blog' ? (
          <div className="space-y-10">
            <div className="bg-white/5 border border-white/5 p-8 md:p-12 rounded-[3rem] backdrop-blur-xl">
              <h3 className="text-2xl font-black mb-8 text-white">{editingPost ? (lang === 'ar' ? 'تعديل المقال' : 'Edit Post') : (lang === 'ar' ? 'نشر مقال جديد' : 'Write New Post')}</h3>
              <form onSubmit={handleSaveBlog} className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-slate-500 tracking-widest">{lang === 'ar' ? 'العنوان بالعربي' : 'Title AR'}</label>
                    <input type="text" required className="w-full bg-white/5 border border-white/10 p-4 rounded-2xl text-white text-sm outline-none focus:border-primary transition-all" value={newBlog.title?.ar} onChange={e => setNewBlog({...newBlog, title: {...newBlog.title!, ar: e.target.value}})} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-slate-500 tracking-widest">{lang === 'ar' ? 'نبذة قصيرة' : 'Excerpt AR'}</label>
                    <textarea className="w-full bg-white/5 border border-white/10 p-4 rounded-2xl text-white text-sm h-32 outline-none focus:border-primary transition-all" value={newBlog.excerpt?.ar} onChange={e => setNewBlog({...newBlog, excerpt: {...newBlog.excerpt!, ar: e.target.value}})} />
                  </div>
                </div>
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-slate-500 tracking-widest">{lang === 'ar' ? 'رابط الصورة' : 'Image URL'}</label>
                    <input type="url" required className="w-full bg-white/5 border border-white/10 p-4 rounded-2xl text-white text-sm outline-none focus:border-primary transition-all" value={newBlog.imageUrl} onChange={e => setNewBlog({...newBlog, imageUrl: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-slate-500 tracking-widest">{lang === 'ar' ? 'المحتوى' : 'Content AR'}</label>
                    <textarea className="w-full bg-white/5 border border-white/10 p-4 rounded-2xl text-white text-sm h-32 outline-none focus:border-primary transition-all" value={newBlog.content?.ar} onChange={e => setNewBlog({...newBlog, content: {...newBlog.content!, ar: e.target.value}})} />
                  </div>
                </div>
                <button type="submit" className="md:col-span-2 py-5 bg-primary text-white font-black rounded-[2rem] hover:bg-secondary transition-all shadow-xl shadow-primary/20 active:scale-[0.98]">
                  {lang === 'ar' ? 'نشر المقال فوراً' : 'Publish Post Now'}
                </button>
              </form>
            </div>
          </div>
        ) : activeTab === 'products' ? (
           <div className="max-w-2xl mx-auto">
             <div className="bg-white/5 border border-white/5 p-8 md:p-12 rounded-[3rem] backdrop-blur-xl">
                <h3 className="text-2xl font-black mb-8 text-white">{lang === 'ar' ? 'إضافة منتج جديد' : 'New Product Listing'}</h3>
                <form onSubmit={handleAddProduct} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase text-slate-500 tracking-widest">{lang === 'ar' ? 'الاسم' : 'Name AR'}</label>
                      <input type="text" required className="w-full bg-white/5 border border-white/10 p-4 rounded-2xl text-white text-sm outline-none focus:border-primary transition-all" value={newProduct.name?.ar} onChange={e => setNewProduct({...newProduct, name: {...newProduct.name!, ar: e.target.value}})} />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase text-slate-500 tracking-widest">{lang === 'ar' ? 'السعر' : 'Price IQD'}</label>
                      <input type="number" required className="w-full bg-white/5 border border-white/10 p-4 rounded-2xl text-white text-sm outline-none focus:border-primary transition-all" value={newProduct.price} onChange={e => setNewProduct({...newProduct, price: Number(e.target.value)})} />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-slate-500 tracking-widest">{lang === 'ar' ? 'رابط الصورة' : 'Image URL'}</label>
                    <input type="url" required className="w-full bg-white/5 border border-white/10 p-4 rounded-2xl text-white text-sm outline-none focus:border-primary transition-all" value={newProduct.imageUrl} onChange={e => setNewProduct({...newProduct, imageUrl: e.target.value})} />
                  </div>
                  <button type="submit" className="w-full py-5 bg-primary text-white font-black rounded-[2rem] hover:bg-secondary transition-all shadow-xl shadow-primary/20 active:scale-[0.98]">
                    {lang === 'ar' ? 'حفظ وإرسال إشعار للزبائن' : 'Save & Notify Customers'}
                  </button>
                </form>
             </div>
           </div>
        ) : null}
      </main>
    </div>
  );
};

export default AdminDashboard;
