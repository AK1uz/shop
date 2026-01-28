
import { Product, User, UserRole, ThemeConfig } from './types';

// 50 tadan ko'p mahsulot hosil qilish uchun helper
const generateProducts = (): Product[] => {
  const categories = ['Electronics', 'Fashion', 'Home', 'Accessories', 'Beauty', 'Sports'];
  const products: Product[] = [];
  
  for (let i = 1; i <= 60; i++) {
    products.push({
      id: i.toString(),
      name: `Premium Item ${i}`,
      price: Math.floor(Math.random() * 500) + 10,
      description: `Bu yuqori sifatli mahsulot ${i}. U barcha xalqaro standartlarga javob beradi va foydalanish uchun juda qulay.`,
      category: categories[Math.floor(Math.random() * categories.length)],
      image: `https://picsum.photos/seed/item${i}/600/600`,
      rating: parseFloat((Math.random() * 2 + 3).toFixed(1)),
      stock: Math.floor(Math.random() * 100),
      featured: i <= 6
    });
  }
  return products;
};

export const INITIAL_PRODUCTS: Product[] = generateProducts();

export const INITIAL_USERS: User[] = [
  {
    id: 'admin-1',
    name: 'Asosiy Admin',
    email: 'admin@example.com',
    password: 'admin123',
    role: UserRole.ADMIN,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Admin',
    lastLogin: new Date().toISOString()
  },
  {
    id: 'user-1',
    name: 'Ali Valiyev',
    email: 'ali@example.com',
    password: 'ali777',
    role: UserRole.CUSTOMER,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ali',
    lastLogin: new Date().toISOString()
  }
];

export const DEFAULT_THEME: ThemeConfig = {
  primaryColor: '#6366f1',
  secondaryColor: '#10b981',
  borderRadius: '0.75rem',
  mode: 'light'
};
