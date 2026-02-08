
import React, { useState } from 'react';
import { User, UserPreferences, ThemeType } from '../types';

interface SettingsProps {
  user: User;
  onUpdate: (prefs: UserPreferences) => void;
  onClose: () => void;
  onLogout: () => void;
}

const Settings: React.FC<SettingsProps> = ({ user, onUpdate, onClose, onLogout }) => {
  const [name, setName] = useState(user.preferences.displayName);
  const [theme, setTheme] = useState<ThemeType>(user.preferences.theme);

  const handleSave = () => {
    onUpdate({ displayName: name, theme });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="w-full max-w-md glass rounded-3xl shadow-2xl overflow-hidden border border-white/40 p-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-slate-800">Profile Settings</h2>
          <button onClick={onClose} className="p-2 hover:bg-black/5 rounded-full transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-slate-600 mb-2 uppercase tracking-wider">Display Name</label>
            <input 
              type="text" 
              value={name} 
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-white/40 border border-white/50 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-400 focus:outline-none transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-600 mb-2 uppercase tracking-wider">Interface Theme</label>
            <div className="grid grid-cols-3 gap-3">
              {(['sunset', 'midnight', 'ocean'] as ThemeType[]).map((t) => (
                <button
                  key={t}
                  onClick={() => setTheme(t)}
                  className={`py-3 rounded-xl border-2 transition-all capitalize font-medium ${
                    theme === t ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-white/50 hover:bg-white/40 text-slate-600'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-4 space-y-3">
            <button 
              onClick={handleSave}
              className="w-full bg-indigo-600 text-white font-bold py-3 rounded-xl shadow-lg hover:bg-indigo-700 active:scale-[0.98] transition-all"
            >
              Save Changes
            </button>
            <button 
              onClick={onLogout}
              className="w-full bg-red-50 text-red-600 font-bold py-3 rounded-xl border border-red-100 hover:bg-red-100 transition-all"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
