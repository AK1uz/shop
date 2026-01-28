
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../store/AppContext';

export const ProductDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, addToCart, theme } = useApp();
  
  const product = products.find(p => p.id === id);

  if (!product) return (
    <div className="text-center py-20">
      <h2 className="text-2xl font-bold">Mahsulot topilmadi</h2>
      <button onClick={() => navigate('/shop')} className="mt-4 text-indigo-600 font-bold">Do'konga qaytish</button>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row gap-12 bg-white p-8 rounded-3xl shadow-xl">
        <div className="w-full md:w-1/2">
          <img src={product.image} alt={product.name} className="w-full h-auto rounded-2xl shadow-lg" />
        </div>
        <div className="w-full md:w-1/2 flex flex-col justify-center">
          <p className="text-indigo-600 font-bold uppercase tracking-widest text-sm mb-2">{product.category}</p>
          <h1 className="text-4xl font-black mb-4">{product.name}</h1>
          <div className="flex items-center space-x-2 mb-6">
            <span className="text-yellow-400 text-xl">★★★★★</span>
            <span className="text-gray-400 font-bold">{product.rating} (120 sharh)</span>
          </div>
          <p className="text-3xl font-black mb-6" style={{ color: theme.primaryColor }}>${product.price.toFixed(2)}</p>
          <p className="text-gray-600 leading-relaxed mb-8">{product.description}</p>
          
          <div className="flex space-x-4">
            <button 
              onClick={() => addToCart(product)}
              className="flex-grow py-4 rounded-xl text-white font-bold shadow-xl transition-all hover:scale-[1.02] active:scale-95"
              style={{ backgroundColor: theme.primaryColor }}
            >
              Savatga qo'shish
            </button>
            <button className="p-4 bg-gray-100 rounded-xl hover:bg-red-50 hover:text-red-500 transition-colors">
              ❤️
            </button>
          </div>
          
          <div className="mt-8 border-t pt-8 grid grid-cols-2 gap-4">
            <div className="flex items-center space-x-2">
              <span className="text-green-500">✅</span>
              <span className="text-sm font-semibold">Omborda bor ({product.stock})</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-blue-500">🛡️</span>
              <span className="text-sm font-semibold">1 yil kafolat</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
