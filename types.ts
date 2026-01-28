
export enum UserRole {
  ADMIN = 'ADMIN',
  CUSTOMER = 'CUSTOMER'
}

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string;
  role: UserRole;
  avatar?: string;
  lastLogin?: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: number;
  stock: number;
  featured?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface ThemeConfig {
  primaryColor: string;
  secondaryColor: string;
  borderRadius: string;
  mode: 'light' | 'dark';
}

export interface AppState {
  user: User | null;
  products: Product[];
  cart: CartItem[];
  theme: ThemeConfig;
  allUsers: User[]; // For admin view
}
