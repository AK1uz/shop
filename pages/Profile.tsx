
import React from 'react';
import { useApp } from '../store/AppContext';
import { Navigate } from 'react-router-dom';

export const Profile: React.FC = () => {
  const { user, theme } = useApp();

  if (!user) return <Navigate to="/login" />;

  return (
    <div className="max-w-2xl mx-auto px-4 py-16">
      <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
        <div className="h-32" style={{ backgroundColor: theme.primaryColor }}></div>
        <div className="px-8 pb-8">
          <div className="relative -mt-16 mb-6">
            <img 
              src={user.avatar} 
              alt={user.name} 
              className="w-32 h-32 rounded-full border-4 border-white shadow-lg bg-white"
            />
          </div>
          <h1 className="text-3xl font-black mb-2">{user.name}</h1>
          <p className="text-gray-500 mb-8 uppercase tracking-widest text-xs font-bold">{user.role}</p>
          
          <div className="space-y-6">
            <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
              <label className="text-xs font-bold text-gray-400 uppercase">Elektron Pochta</label>
              <p className="text-lg font-semibold text-gray-800">{user.email}</p>
            </div>
            
            <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
              <label className="text-xs font-bold text-gray-400 uppercase">Maxfiy Parol</label>
              <p className="text-lg font-semibold text-gray-800 tracking-tighter">
                {user.password} <span className="text-xs font-normal text-gray-400 ml-2">(Sizning shaxsiy parolingiz)</span>
              </p>
            </div>

            <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
              <label className="text-xs font-bold text-gray-400 uppercase">Oxirgi Kirish</label>
              <p className="text-lg font-semibold text-gray-800">
                {new Date(user.lastLogin || '').toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
