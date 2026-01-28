
import React, { useState } from 'react';
import { useApp } from '../store/AppContext';
import { UserRole, Product } from '../types';
import { Navigate } from 'react-router-dom';

export const Admin: React.FC = () => {
  const { user, products, allUsers, removeProduct, addProduct, theme } = useApp();
  const [tab, setTab] = useState<'products' | 'users' | 'add'>('products');
  
  // Form State for new product
  const [newP, setNewP] = useState({
    name: '',
    price: 0,
    category: '',
    description: '',
    image: 'https://picsum.photos/600/600'
  });

  if (!user || user.role !== UserRole.ADMIN) {
    return <Navigate to="/login" replace />;
  }

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const p: Product = {
      ...newP,
      id: Math.random().toString(36).substr(2, 9),
      rating: 5,
      stock: 10,
      featured: false
    };
    addProduct(p);
    setTab('products');
    setNewP({ name: '', price: 0, category: '', description: '', image: 'https://picsum.photos/600/600' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
        <div className="flex flex-col md:flex-row border-b border-gray-100">
          <div className="p-8 md:w-1/4 bg-gray-50 border-r border-gray-100">
            <h1 className="text-2xl font-black mb-8">Admin <span style={{ color: theme.primaryColor }}>Dashboard</span></h1>
            <nav className="space-y-2">
              <button 
                onClick={() => setTab('products')}
                className={`w-full text-left px-4 py-3 rounded-xl font-bold transition-all ${tab === 'products' ? 'bg-indigo-600 text-white shadow-lg' : 'hover:bg-gray-200'}`}
                style={tab === 'products' ? { backgroundColor: theme.primaryColor } : {}}
              >
                Inventory
              </button>
              <button 
                onClick={() => setTab('add')}
                className={`w-full text-left px-4 py-3 rounded-xl font-bold transition-all ${tab === 'add' ? 'bg-indigo-600 text-white shadow-lg' : 'hover:bg-gray-200'}`}
                style={tab === 'add' ? { backgroundColor: theme.primaryColor } : {}}
              >
                Add Product
              </button>
              <button 
                onClick={() => setTab('users')}
                className={`w-full text-left px-4 py-3 rounded-xl font-bold transition-all ${tab === 'users' ? 'bg-indigo-600 text-white shadow-lg' : 'hover:bg-gray-200'}`}
                style={tab === 'users' ? { backgroundColor: theme.primaryColor } : {}}
              >
                User Logs
              </button>
            </nav>
          </div>

          <div className="p-8 flex-grow overflow-x-auto">
            {tab === 'products' && (
              <div>
                <h2 className="text-xl font-bold mb-6">Product Management</h2>
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="text-gray-400 border-b border-gray-100">
                      <th className="pb-4 font-semibold">Image</th>
                      <th className="pb-4 font-semibold">Name</th>
                      <th className="pb-4 font-semibold">Price</th>
                      <th className="pb-4 font-semibold">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map(p => (
                      <tr key={p.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                        <td className="py-4"><img src={p.image} className="w-12 h-12 rounded-lg object-cover" alt="" /></td>
                        <td className="py-4 font-semibold">{p.name}</td>
                        <td className="py-4">${p.price.toFixed(2)}</td>
                        <td className="py-4">
                          <button onClick={() => removeProduct(p.id)} className="text-red-500 hover:text-red-700 font-bold transition-colors">Delete</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {tab === 'add' && (
              <div className="max-w-xl mx-auto">
                <h2 className="text-xl font-bold mb-6">Create New Product</h2>
                <form onSubmit={handleAddProduct} className="space-y-4">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1">Product Name</label>
                    <input required className="w-full px-4 py-2 border rounded-xl" type="text" value={newP.name} onChange={e => setNewP({...newP, name: e.target.value})} />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-1">Price ($)</label>
                      <input required className="w-full px-4 py-2 border rounded-xl" type="number" step="0.01" value={newP.price} onChange={e => setNewP({...newP, price: parseFloat(e.target.value)})} />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-1">Category</label>
                      <input required className="w-full px-4 py-2 border rounded-xl" type="text" value={newP.category} onChange={e => setNewP({...newP, category: e.target.value})} />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1">Description</label>
                    <textarea required className="w-full px-4 py-2 border rounded-xl" value={newP.description} onChange={e => setNewP({...newP, description: e.target.value})} />
                  </div>
                  <button className="w-full py-3 bg-indigo-600 text-white rounded-xl font-bold shadow-xl hover:opacity-90" style={{ backgroundColor: theme.primaryColor }}>
                    Save Product
                  </button>
                </form>
              </div>
            )}

            {tab === 'users' && (
              <div>
                <h2 className="text-xl font-bold mb-6">Logged In Users</h2>
                <div className="space-y-4">
                  {allUsers.map(u => (
                    <div key={u.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-gray-100">
                      <div className="flex items-center space-x-4">
                        <img src={u.avatar} className="w-12 h-12 rounded-full" alt="" />
                        <div>
                          <p className="font-bold">{u.name}</p>
                          <p className="text-xs text-gray-500">{u.email}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${u.role === UserRole.ADMIN ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'}`}>
                          {u.role}
                        </span>
                        <p className="text-[10px] text-gray-400 mt-1">Last Login: {new Date(u.lastLogin!).toLocaleTimeString()}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
