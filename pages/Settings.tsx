
import React from 'react';
import { useApp } from '../store/AppContext';

export const Settings: React.FC = () => {
  const { theme, updateTheme } = useApp();

  const colorOptions = [
    { name: 'Classic Indigo', value: '#4f46e5' },
    { name: 'Royal Purple', value: '#7c3aed' },
    { name: 'Emerald Green', value: '#10b981' },
    { name: 'Ruby Red', value: '#e11d48' },
    { name: 'Sky Blue', value: '#0ea5e9' },
    { name: 'Midnight', value: '#111827' },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
        <h1 className="text-3xl font-black mb-8">Site <span style={{ color: theme.primaryColor }}>Settings</span></h1>
        
        <div className="space-y-12">
          {/* Color Selection */}
          <section>
            <h3 className="text-lg font-bold mb-4">Branding Color</h3>
            <p className="text-gray-500 text-sm mb-6">Choose a primary color that suits your aesthetic style.</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {colorOptions.map(opt => (
                <button
                  key={opt.value}
                  onClick={() => updateTheme({ primaryColor: opt.value })}
                  className={`flex items-center space-x-3 p-4 rounded-2xl border-2 transition-all ${theme.primaryColor === opt.value ? 'border-indigo-600 bg-indigo-50 shadow-md' : 'border-gray-100 hover:border-gray-300'}`}
                >
                  <div className="w-6 h-6 rounded-full shadow-inner" style={{ backgroundColor: opt.value }}></div>
                  <span className="font-semibold text-sm">{opt.name}</span>
                </button>
              ))}
            </div>
          </section>

          {/* Border Radius */}
          <section>
            <h3 className="text-lg font-bold mb-4">UI Roundedness</h3>
            <div className="flex items-center space-x-4">
              {['0rem', '0.5rem', '1rem', '2rem'].map(r => (
                <button
                  key={r}
                  onClick={() => updateTheme({ borderRadius: r })}
                  className={`px-6 py-2 rounded-xl border-2 font-bold transition-all ${theme.borderRadius === r ? 'bg-gray-900 text-white' : 'border-gray-200 hover:bg-gray-50'}`}
                >
                  {r === '0rem' ? 'Sharp' : r === '2rem' ? 'Pill' : 'Rounded'}
                </button>
              ))}
            </div>
          </section>

          {/* Dark Mode */}
          <section>
            <h3 className="text-lg font-bold mb-4">Appearance</h3>
            <div className="flex items-center space-x-4">
              <button 
                onClick={() => updateTheme({ mode: 'light' })}
                className={`flex-1 p-4 rounded-2xl border-2 flex items-center justify-center space-x-2 ${theme.mode === 'light' ? 'border-indigo-600 bg-indigo-50 font-bold' : 'border-gray-100'}`}
              >
                <span>☀️</span> <span>Light Mode</span>
              </button>
              <button 
                onClick={() => updateTheme({ mode: 'dark' })}
                className={`flex-1 p-4 rounded-2xl border-2 flex items-center justify-center space-x-2 ${theme.mode === 'dark' ? 'border-indigo-600 bg-indigo-50 font-bold' : 'border-gray-100'}`}
              >
                <span>🌙</span> <span>Dark Mode</span>
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
