
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { AppState, User, Product, CartItem, ThemeConfig, UserRole } from '../types';
import { INITIAL_PRODUCTS, INITIAL_USERS, DEFAULT_THEME } from '../constants';

interface AppContextType extends AppState {
  login: (email: string, pass: string) => boolean;
  logout: () => void;
  addToCart: (product: Product) => void;
  removeFromCart: (id: string) => void;
  updateCartQuantity: (id: string, qty: number) => void;
  addProduct: (product: Product) => void;
  removeProduct: (id: string) => void;
  updateTheme: (newTheme: Partial<ThemeConfig>) => void;
  register: (name: string, email: string, pass: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('elite_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('elite_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  const [allUsers, setAllUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('elite_all_users');
    return saved ? JSON.parse(saved) : INITIAL_USERS;
  });

  const [cart, setCart] = useState<CartItem[]>([]);
  const [theme, setTheme] = useState<ThemeConfig>(() => {
    const saved = localStorage.getItem('elite_theme');
    return saved ? JSON.parse(saved) : DEFAULT_THEME;
  });

  useEffect(() => {
    localStorage.setItem('elite_products', JSON.stringify(products));
    localStorage.setItem('elite_all_users', JSON.stringify(allUsers));
    localStorage.setItem('elite_theme', JSON.stringify(theme));
    if (user) localStorage.setItem('elite_user', JSON.stringify(user));
    else localStorage.removeItem('elite_user');
  }, [products, allUsers, theme, user]);

  const login = (email: string, pass: string) => {
    const found = allUsers.find(u => u.email === email && u.password === pass);
    if (found) {
      const updatedUser = { ...found, lastLogin: new Date().toISOString() };
      setUser(updatedUser);
      setAllUsers(prev => prev.map(u => u.id === found.id ? updatedUser : u));
      return true;
    }
    return false;
  };

  const logout = () => setUser(null);

  const register = (name: string, email: string, pass: string) => {
    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      email,
      password: pass,
      role: UserRole.CUSTOMER,
      avatar: `https://picsum.photos/seed/${email}/100/100`,
      lastLogin: new Date().toISOString()
    };
    setAllUsers(prev => [...prev, newUser]);
    setUser(newUser);
  };

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id: string) => setCart(prev => prev.filter(i => i.id !== id));

  const updateCartQuantity = (id: string, qty: number) => {
    setCart(prev => prev.map(i => i.id === id ? { ...i, quantity: Math.max(1, qty) } : i));
  };

  const addProduct = (p: Product) => setProducts(prev => [p, ...prev]);
  const removeProduct = (id: string) => setProducts(prev => prev.filter(p => p.id !== id));

  const updateTheme = (newTheme: Partial<ThemeConfig>) => setTheme(prev => ({ ...prev, ...newTheme }));

  return (
    <AppContext.Provider value={{
      user, products, cart, theme, allUsers,
      login, logout, addToCart, removeFromCart, updateCartQuantity,
      addProduct, removeProduct, updateTheme, register
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
