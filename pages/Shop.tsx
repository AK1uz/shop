
import React, { useState, useMemo } from 'react';
import { useApp } from '../store/AppContext';
import { Link } from 'react-router-dom';

export const Shop: React.FC = () => {
  const { products, theme, addToCart } = useApp();
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('newest');

  const categories = ['All', ...Array.from(new Set(products.map(p => p.category)))];

  const filteredProducts = useMemo(() => {
    let result = products.filter(p => 
      (category === 'All' || p.category === category) &&
      p.name.toLowerCase().includes(search.toLowerCase())
    );

    if (sort === 'price-low') result.sort((a, b) => a.price - b.price);
    if (sort === 'price-high') result.sort((a, b) => b.price - a.price);
    if (sort === 'rating') result.sort((a, b) => b.rating - a.rating);

    return result;
  }, [products, category, search, sort]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
        <h1 className="text-4xl font-extrabold tracking-tight">Bizning <span style={{ color: theme.primaryColor }}>Katalog</span></h1>
        
        <div className="flex flex-wrap items-center gap-4 w-full md:w-auto">
          <div className="relative flex-grow md:flex-grow-0">
            <input 
              type="text" 
              placeholder="Qidiruv..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full md:w-64 pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:outline-none shadow-sm"
            />
            <svg className="w-5 h-5 absolute left-3 top-3.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
          </div>
          
          <select 
            className="px-4 py-3 rounded-xl border border-gray-200 focus:outline-none shadow-sm"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="newest">Yangi</option>
            <option value="price-low">Narx: Arzon</option>
            <option value="price-high">Narx: Qimmat</option>
            <option value="rating">Reyting</option>
          </select>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        <aside className="w-full lg:w-64 flex-shrink-0">
          <div className="sticky top-24 space-y-8">
            <div>
              <h3 className="text-lg font-bold mb-4">Kategoriyalar</h3>
              <div className="flex flex-wrap lg:flex-col gap-2">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setCategory(cat)}
                    className={`px-4 py-2 rounded-xl text-left transition-all ${category === cat ? 'bg-indigo-600 text-white font-bold shadow-md' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                    style={category === cat ? { backgroundColor: theme.primaryColor, borderRadius: theme.borderRadius } : { borderRadius: theme.borderRadius }}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </aside>

        <div className="flex-grow">
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
              {filteredProducts.map(product => (
                <div key={product.id} className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100">
                  <Link to={`/product/${product.id}`} className="block relative h-64 overflow-hidden">
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold shadow">
                      ★ {product.rating}
                    </div>
                  </Link>
                  <div className="p-6">
                    <Link to={`/product/${product.id}`} className="text-lg font-bold mb-1 hover:text-indigo-600 transition-colors block">{product.name}</Link>
                    <p className="text-xs text-gray-400 mb-3 uppercase font-semibold">{product.category}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-xl font-bold">${product.price.toFixed(2)}</span>
                      <button 
                        onClick={() => addToCart(product)}
                        className="px-4 py-2 rounded-xl text-white font-bold transition-all transform active:scale-95 shadow-lg"
                        style={{ backgroundColor: theme.primaryColor, borderRadius: theme.borderRadius }}
                      >
                        Qo'shish
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
              <div className="text-5xl mb-4">🔍</div>
              <h3 className="text-xl font-bold mb-2">Mahsulot topilmadi</h3>
              <p className="text-gray-500">Boshqa so'z bilan qidirib ko'ring.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
