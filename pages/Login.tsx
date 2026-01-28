
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../store/AppContext';

export const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);
  const [name, setName] = useState('');
  
  const { login, register, theme } = useApp();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isRegistering) {
      register(name, email, password);
      navigate('/');
    } else {
      if (login(email, password)) {
        navigate('/');
      } else {
        setError('Invalid credentials. Hint: admin@elite.com / password123');
      }
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl p-10 border border-gray-100">
        <div className="text-center mb-10">
          <div className="w-16 h-16 mx-auto rounded-2xl flex items-center justify-center text-white font-black text-3xl mb-4 shadow-lg" style={{ backgroundColor: theme.primaryColor }}>
            E
          </div>
          <h2 className="text-3xl font-black">{isRegistering ? 'Create Account' : 'Welcome Back'}</h2>
          <p className="text-gray-500 mt-2">{isRegistering ? 'Join the Elite community today.' : 'Sign in to access your dashboard.'}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {error && <div className="bg-red-50 text-red-600 p-4 rounded-xl text-sm font-bold border border-red-100">{error}</div>}
          
          {isRegistering && (
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Full Name</label>
              <input required type="text" value={name} onChange={e => setName(e.target.value)} className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="John Doe" />
            </div>
          )}

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Email Address</label>
            <input required type="email" value={email} onChange={e => setEmail(e.target.value)} className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="name@company.com" />
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Password</label>
            <input required type="password" value={password} onChange={e => setPassword(e.target.value)} className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="••••••••" />
          </div>

          {!isRegistering && (
            <div className="flex justify-end">
              <Link to="#" className="text-sm font-bold text-indigo-600 hover:underline">Forgot password?</Link>
            </div>
          )}

          <button 
            type="submit" 
            className="w-full py-4 rounded-xl text-white font-black shadow-xl transform transition-all hover:scale-[1.02] active:scale-95"
            style={{ backgroundColor: theme.primaryColor }}
          >
            {isRegistering ? 'Create Elite Account' : 'Sign In Now'}
          </button>
        </form>

        <div className="mt-8 text-center text-sm text-gray-500 font-medium">
          {isRegistering ? 'Already have an account?' : "Don't have an account?"}
          <button onClick={() => setIsRegistering(!isRegistering)} className="ml-2 text-indigo-600 font-bold hover:underline">
            {isRegistering ? 'Login here' : 'Register now'}
          </button>
        </div>
      </div>
    </div>
  );
};
