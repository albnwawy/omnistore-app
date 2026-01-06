
export type Language = 'en' | 'ar';

export interface LocalizedString {
  en: string;
  ar: string;
}

export interface BlogPost {
  id: string;
  title: LocalizedString;
  excerpt: LocalizedString;
  content: LocalizedString;
  date: string;
  imageUrl: string;
  author: string;
  category: string;
}

export interface DiscountCode {
  code: string;
  percentage?: number;
  fixedAmount?: number;
  description: LocalizedString;
}

export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  role: 'customer' | 'admin';
  phone?: string;
  governorate?: string;
  district?: string;
  subDistrict?: string;
  wishlist?: string[]; // مصفوفة لمعرفات المنتجات المفضلة
  createdAt: any;
}

export interface Product {
  id: string;
  name: LocalizedString;
  description: LocalizedString;
  price: number;
  category: 'electronics' | 'food' | 'fashion';
  imageUrl: string;
  gallery?: string[];
  isFlashSale?: boolean;
  flashSalePrice?: number;
  brand?: string;
  rating?: number;
  colors?: string[];
  sizes?: string[];
  isNewArrival?: boolean;
  specs?: { [key: string]: string };
}

export type OrderStatus = 'pending' | 'approved' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
export type PaymentMethod = 'zain_cash' | 'cash' | 'qi_card';

export interface Order {
  id: string;
  userId: string;
  customerName: string;
  items: CartItem[];
  totalAmount: number;
  discountApplied?: number;
  paymentMethod: PaymentMethod;
  paymentStatus: 'paid' | 'unpaid';
  status: OrderStatus;
  cancellationReason?: string;
  shippingAddress: {
    governorate: string;
    district: string;
    subDistrict: string;
    phone: string;
    details?: string;
  };
  createdAt: any;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface ProductFilters {
  categories: string[];
  priceRange: [number, number];
  brands: string[];
  colors: string[];
  sizes: string[];
  minRating: number;
  isNewArrival: boolean;
  onSale: boolean;
  sortBy: 'newest' | 'priceAsc' | 'priceDesc' | 'rating';
}
