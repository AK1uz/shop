
import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useApp } from '../store/AppContext';
import { UserRole } from '../types';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, logout, cart, theme } = useApp();
  const navigate = useNavigate();
  const location = useLocation();

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className={`min-h-screen flex flex-col ${theme.mode === 'dark' ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-900'}`}>
      {/* Premium Navigation Header */}
      <header 
        className="sticky top-0 z-50 backdrop-blur-md bg-white/80 border-b border-gray-200 shadow-sm transition-all"
        style={{ borderColor: theme.mode === 'dark' ? '#374151' : '#E5E7EB', backgroundColor: theme.mode === 'dark' ? 'rgba(17, 24, 39, 0.8)' : 'rgba(255, 255, 255, 0.8)' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg transform hover:scale-105 transition-transform" style={{ backgroundColor: theme.primaryColor }}>
                E
              </div>
              <span className="text-xl font-extrabold tracking-tight">ELITE<span style={{ color: theme.primaryColor }}>SHOP</span></span>
            </Link>

            {/* Nav Links */}
            <nav className="hidden md:flex space-x-8">
              <Link to="/" className={`font-medium hover:text-[${theme.primaryColor}] transition-colors ${location.pathname === '/' ? 'text-indigo-600' : ''}`}>Home</Link>
              <Link to="/shop" className="font-medium hover:text-indigo-600 transition-colors">Shop</Link>
              <Link to="/categories" className="font-medium hover:text-indigo-600 transition-colors">Categories</Link>
              {user?.role === UserRole.ADMIN && (
                <Link to="/admin" className="font-medium text-red-600 hover:text-red-700 transition-colors">Admin Panel</Link>
              )}
            </nav>

            {/* Actions */}
            <div className="flex items-center space-x-4">
              <Link to="/settings" className="p-2 hover:bg-gray-100 rounded-full transition-colors" title="Settings">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
              </Link>
              
              <Link to="/cart" className="relative p-2 hover:bg-gray-100 rounded-full transition-colors">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white animate-pulse">
                    {cartCount}
                  </span>
                )}
              </Link>

              {user ? (
                <div className="flex items-center space-x-3">
                  <Link to="/profile" className="flex items-center space-x-2 p-1 rounded-lg hover:bg-gray-100 transition-all">
                    <img src={user.avatar} alt={user.name} className="w-8 h-8 rounded-full border border-gray-300" />
                    <span className="hidden sm:inline font-medium">{user.name.split(' ')[0]}</span>
                  </Link>
                  <button onClick={() => { logout(); navigate('/'); }} className="text-sm font-semibold text-gray-500 hover:text-red-600 transition-colors">Logout</button>
                </div>
              ) : (
                <Link 
                  to="/login" 
                  className="px-5 py-2 rounded-lg font-semibold text-white transition-all transform hover:scale-105 active:scale-95 shadow-md"
                  style={{ backgroundColor: theme.primaryColor }}
                >
                  Login
                </Link>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 text-white mb-4">
              <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center font-bold">E</div>
              <span className="text-xl font-bold">ELITE SHOP</span>
            </div>
            <p className="text-sm leading-relaxed">The ultimate destination for premium quality products and world-class shopping experiences.</p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Shop</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/shop" className="hover:text-white transition-colors">All Products</Link></li>
              <li><Link to="/shop?cat=electronics" className="hover:text-white transition-colors">Electronics</Link></li>
              <li><Link to="/shop?cat=fashion" className="hover:text-white transition-colors">Fashion</Link></li>
              <li><Link to="/shop?cat=home" className="hover:text-white transition-colors">Home & Decor</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
              <li><Link to="/faq" className="hover:text-white transition-colors">FAQ</Link></li>
              <li><Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Newsletter</h4>
            <p className="text-sm mb-4">Get 10% off your first order!</p>
            <div className="flex">
              <input type="email" placeholder="Email" className="bg-gray-800 text-white px-4 py-2 rounded-l-lg focus:outline-none w-full" />
              <button className="bg-indigo-600 text-white px-4 py-2 rounded-r-lg font-bold">Join</button>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-gray-800 text-center text-xs">
          © {new Date().getFullYear()} EliteCommerce Pro. All rights reserved.
        </div>
      </footer>
    </div>
  );
};
