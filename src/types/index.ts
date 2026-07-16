export interface UserAddress {
  _id?: string;
  id?: number | string;
  type: string;
  address: string;
  isDefault: boolean;
  name?: string;
  phone?: string;
}

export interface User {
  _id?: string;
  id?: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
  phone?: string;
  joined?: string;
  status?: string;
  addresses?: UserAddress[];
}

export interface Product {
  _id?: string;
  id?: string;
  name: string;
  price: any;
  discountPrice?: number;
  description?: string;
  categoryId?: string;
  category?: string;
  stock: number;
  images?: string[];
  image?: string;
  slug?: string;
  status: string;
  createdAt?: string;
}

export interface Category {
  _id?: string;
  id?: string;
  name: string;
  slug: string;
  parentId?: string;
  count?: number;
  description?: string;
  image?: string;
}

export interface CartItem {
  _id?: string;
  productId: string;
  quantity: number;
  price: number;
  isSelected?: boolean;
  product?: Product;
}

export interface Order {
  _id?: string;
  id?: string;
  code?: string;
  userId?: any; // Thêm trường này vì API trả về object userId
  items: any[]; // Mảng sản phẩm
  status: string;
  paymentMethod?: string;
  paymentStatus?: string;
  totalPrice?: number;
  finalPrice?: number; // API của bạn dùng finalPrice
  shippingFee?: number;
  discountAmount?: number;
  address?: any;
  createdAt?: string;
  updatedAt?: string;
}
