
import React from 'react';
import { useApp } from '../store/AppContext';
import { Link } from 'react-router-dom';

export const Home: React.FC = () => {
  const { products, theme, addToCart } = useApp();
  const featured = products.filter(p => p.featured).slice(0, 3);

  return (
    <div className="space-y-16 pb-20">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070&auto=format&fit=crop" 
            alt="Hero Background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 animate-fade-in-up">
            Next Gen <br/><span style={{ color: theme.primaryColor }}>Shopping</span> Experience
          </h1>
          <p className="max-w-xl text-lg md:text-xl text-gray-300 mb-8 leading-relaxed">
            Discover a curated selection of premium goods designed to elevate your lifestyle. Quality meets innovation in every detail.
          </p>
          <div className="flex space-x-4">
            <Link 
              to="/shop" 
              className="px-8 py-4 rounded-xl font-bold text-white transition-all transform hover:scale-105 active:scale-95 shadow-xl inline-block"
              style={{ backgroundColor: theme.primaryColor }}
            >
              Shop Now
            </Link>
            <Link 
              to="/categories" 
              className="px-8 py-4 rounded-xl font-bold bg-white text-gray-900 transition-all transform hover:scale-105 active:scale-95 shadow-xl inline-block"
            >
              Explore Trends
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-extrabold mb-2">Featured Products</h2>
            <div className="h-1.5 w-20 rounded-full" style={{ backgroundColor: theme.primaryColor }}></div>
          </div>
          <Link to="/shop" className="text-indigo-600 font-bold hover:underline">View All</Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featured.map(product => (
            <div key={product.id} className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
              <div className="relative h-72 overflow-hidden">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold shadow">
                  ★ {product.rating}
                </div>
              </div>
              <div className="p-6">
                <p className="text-xs font-bold uppercase tracking-wider text-indigo-500 mb-1">{product.category}</p>
                <h3 className="text-xl font-bold mb-2 group-hover:text-indigo-600 transition-colors">{product.name}</h3>
                <p className="text-gray-500 text-sm mb-4 line-clamp-2">{product.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-black">${product.price.toFixed(2)}</span>
                  <button 
                    onClick={() => addToCart(product)}
                    className="p-3 rounded-xl bg-gray-100 hover:bg-indigo-600 hover:text-white transition-all transform active:scale-90"
                    title="Add to Cart"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-gray-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-12">
          <h2 className="text-4xl font-extrabold mb-4">Elite Benefits</h2>
          <p className="text-gray-600">Why thousands choose us every single day.</p>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            { title: 'Free Shipping', icon: '🚚', desc: 'On orders over $100' },
            { title: 'Safe Payments', icon: '🛡️', desc: 'Secure encryption' },
            { title: '24/7 Support', icon: '💬', desc: 'Expert help anytime' },
            { title: 'Easy Returns', icon: '🔄', desc: '30-day money back' },
          ].map((item, idx) => (
            <div key={idx} className="bg-white p-8 rounded-3xl shadow-sm text-center">
              <div className="text-4xl mb-4">{item.icon}</div>
              <h4 className="font-bold text-lg mb-2">{item.title}</h4>
              <p className="text-sm text-gray-500">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
