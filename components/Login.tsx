
import React, { useState } from 'react';
import { authService } from '../services/authService';
import { User } from '../types';

interface LoginProps {
  onLogin: (user: User) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [isNewUser, setIsNewUser] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!username.trim()) return;

    try {
      if (isNewUser) {
        const newUser = authService.signup(username.trim());
        onLogin(newUser);
      } else {
        const user = authService.login(username.trim());
        onLogin(user);
      }
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md glass rounded-[2.5rem] shadow-2xl overflow-hidden border border-white/50 p-10 animate-in zoom-in-95 duration-500">
        <div className="text-center mb-10">
          <div className="h-20 w-20 bg-indigo-600 rounded-[1.5rem] flex items-center justify-center shadow-2xl mx-auto mb-6 transform rotate-6 animate-pulse">
            <span className="text-white font-bold text-4xl">A</span>
          </div>
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">AkoAI</h1>
          <p className="text-slate-500 mt-2 font-medium">Your personal digital companion</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest ml-1 mb-2">Username</label>
            <input 
              type="text" 
              placeholder="Enter your name..."
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full bg-white/50 backdrop-blur-md border border-white/60 rounded-2xl px-5 py-4 text-lg focus:ring-4 focus:ring-indigo-100 focus:outline-none transition-all placeholder:text-slate-400"
            />
          </div>

          {error && <p className="text-red-500 text-sm font-medium ml-1 animate-bounce">{error}</p>}

          <button 
            type="submit"
            className="w-full bg-indigo-600 text-white font-bold py-4 rounded-2xl shadow-xl hover:bg-indigo-700 active:scale-95 transition-all text-lg"
          >
            {isNewUser ? 'Create Profile' : 'Start Chatting'}
          </button>

          <div className="text-center pt-4">
            <button 
              type="button"
              onClick={() => setIsNewUser(!isNewUser)}
              className="text-slate-600 font-semibold hover:text-indigo-600 transition-colors underline-offset-4 hover:underline"
            >
              {isNewUser ? 'Already have a profile?' : 'New here? Create a profile'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
