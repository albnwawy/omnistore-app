

export type Language = 'en' | 'ar';

export interface LocalizedString {
  en: string;
  ar: string;
}

export interface IraqiSubDistrict {
  id: string;
  name: LocalizedString;
}

export interface IraqiDistrict {
  id: string;
  name: LocalizedString;
  subDistricts: IraqiSubDistrict[];
}

export interface IraqiGovernorate {
  id: string;
  name: LocalizedString;
  districts: IraqiDistrict[];
}

export interface SocialLinks {
  facebook?: string;
  instagram?: string;
  whatsapp?: string;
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
  socialLinks?: SocialLinks;
  createdAt: any;
}

export interface Product {
  id: string;
  name: LocalizedString;
  description: LocalizedString;
  price: number;
  category: 'electronics' | 'food' | 'fashion';
  imageUrl: string;
  isFlashSale?: boolean;
  flashSalePrice?: number;
  brand?: string;
  rating?: number;
  colors?: string[];
  sizes?: string[];
  isNewArrival?: boolean;
  material?: string;
  specs?: { [key: string]: string };
}

/**
 * Added 'processing' to the OrderStatus type to align with its usage in AdminDashboard.tsx.
 */
export type OrderStatus = 'pending' | 'approved' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

export interface Order {
  id: string;
  userId: string;
  customerName: string;
  items: CartItem[];
  totalAmount: number;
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