
import React, { useState, useEffect, useRef } from 'react';
import { Message, ChatState, User, UserPreferences } from './types';
import { gemini } from './services/geminiService';
import { authService } from './services/authService';
import ChatMessage from './components/ChatMessage';
import ChatInput from './components/ChatInput';
import Login from './components/Login';
import Settings from './components/Settings';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(authService.getCurrentUser());
  const [showSettings, setShowSettings] = useState(false);
  const [chatState, setChatState] = useState<ChatState>({
    messages: [],
    isLoading: false,
    error: null,
  });

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (user) {
      const history = authService.getHistory(user.id);
      if (history.length === 0) {
        setChatState({
          messages: [{
            role: 'model',
            text: `Salom ${user.preferences.displayName}! Men Ako. Sizga yordam berishga tayyorman ✨ Bugun nima haqida gaplashamiz? 😊`,
            timestamp: Date.now(),
          }],
          isLoading: false,
          error: null
        });
      } else {
        setChatState(prev => ({ ...prev, messages: history }));
      }
    }
  }, [user]);

  useEffect(() => {
    if (user && chatState.messages.length > 0) {
      authService.saveHistory(user.id, chatState.messages);
    }
  }, [chatState.messages, user]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [chatState.messages]);

  const handleUpdatePrefs = (prefs: UserPreferences) => {
    if (user) {
      authService.updatePreferences(user.id, prefs);
      setUser({ ...user, preferences: prefs });
    }
  };

  const handleLogout = () => {
    authService.logout();
    setUser(null);
    setShowSettings(false);
  };

  const handleSendMessage = async (text: string, imageBase64?: string) => {
    if (!user) return;

    const userMessage: Message = {
      role: 'user',
      text,
      image: imageBase64,
      timestamp: Date.now(),
    };

    setChatState(prev => ({
      ...prev,
      messages: [...prev.messages, userMessage],
      isLoading: true,
      error: null
    }));

    const modelMessage: Message = {
      role: 'model',
      text: '',
      timestamp: Date.now(),
    };

    setChatState(prev => ({
      ...prev,
      messages: [...prev.messages, modelMessage]
    }));

    try {
      let fullResponse = "";
      const stream = gemini.streamChat(chatState.messages, text, imageBase64);

      for await (const chunk of stream) {
        fullResponse += chunk;
        setChatState(prev => {
          const newMessages = [...prev.messages];
          newMessages[newMessages.length - 1] = {
            ...newMessages[newMessages.length - 1],
            text: fullResponse
          };
          return { ...prev, messages: newMessages };
        });
      }
    } catch (err) {
      setChatState(prev => ({
        ...prev,
        error: "Aloqa uzildi. Iltimos, internetni tekshiring. 🌐",
        isLoading: false
      }));
    } finally {
      setChatState(prev => ({ ...prev, isLoading: false }));
    }
  };

  const themeClasses = {
    sunset: 'from-orange-100 via-pink-100 to-indigo-200',
    midnight: 'from-slate-950 via-slate-900 to-indigo-950',
    ocean: 'from-cyan-100 via-blue-100 to-indigo-200'
  };

  const currentTheme = user?.preferences?.theme || 'sunset';

  if (!user) return <div className={`bg-gradient-to-br ${themeClasses.sunset}`}><Login onLogin={setUser} /></div>;

  return (
    <div className={`min-h-screen p-3 md:p-8 transition-all duration-700 bg-gradient-to-br ${themeClasses[currentTheme]} ${currentTheme === 'midnight' ? 'text-white' : 'text-slate-900'}`}>
      <div className="max-w-4xl mx-auto h-[92vh] flex flex-col glass rounded-[2.5rem] overflow-hidden shadow-[0_32px_80px_-16px_rgba(0,0,0,0.3)] border border-white/40">
        
        {/* Header */}
        <header className="p-5 flex items-center justify-between border-b border-white/20 glass-white z-20">
          <div className="flex items-center gap-4">
            <div className={`h-12 w-12 rounded-2xl flex items-center justify-center shadow-xl transform rotate-3 transition-all hover:rotate-0 hover:scale-110 ${currentTheme === 'midnight' ? 'bg-indigo-500' : 'bg-indigo-600'}`}>
              <span className="text-white font-black text-2xl tracking-tighter">A</span>
            </div>
            <div>
              <h1 className={`text-2xl font-black tracking-tighter ${currentTheme === 'midnight' ? 'text-white' : 'text-slate-800'}`}>
                AkoAI <span className="text-xs font-black opacity-60 uppercase tracking-[0.2em] ml-1">Mini</span>
              </h1>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="h-2 w-2 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.8)]"></span>
                <span className={`text-[10px] font-black uppercase tracking-widest ${currentTheme === 'midnight' ? 'text-indigo-300' : 'text-indigo-600'}`}>
                  Online
                </span>
              </div>
            </div>
          </div>

          <button 
            onClick={() => setShowSettings(true)}
            className={`flex items-center gap-3 px-4 py-2.5 rounded-2xl transition-all border border-white/30 glass hover:scale-105 active:scale-95 ${currentTheme === 'midnight' ? 'hover:bg-white/10' : 'hover:bg-black/5'}`}
          >
            <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-indigo-500 to-pink-500 flex items-center justify-center text-white font-bold text-sm shadow-lg">
              {user.preferences.displayName.charAt(0).toUpperCase()}
            </div>
            <span className={`hidden sm:block font-bold text-sm tracking-tight ${currentTheme === 'midnight' ? 'text-indigo-100' : 'text-slate-700'}`}>
              {user.preferences.displayName}
            </span>
          </button>
        </header>

        {/* Chat Area */}
        <main 
          ref={scrollRef}
          className={`flex-1 overflow-y-auto p-4 md:p-8 custom-scrollbar relative ${currentTheme === 'midnight' ? 'bg-black/40' : 'bg-white/20'}`}
        >
          {chatState.messages.map((msg, idx) => (
            <ChatMessage key={`${msg.timestamp}-${idx}`} message={msg} />
          ))}
          {chatState.error && (
            <div className="mx-auto max-w-sm p-4 bg-red-100/90 backdrop-blur-md border border-red-200 text-red-600 rounded-2xl text-center text-sm font-black animate-shake shadow-xl">
              {chatState.error}
            </div>
          )}
        </main>

        {/* Input Area */}
        <ChatInput onSendMessage={handleSendMessage} isLoading={chatState.isLoading} />
      </div>

      {showSettings && (
        <Settings 
          user={user} 
          onUpdate={handleUpdatePrefs} 
          onClose={() => setShowSettings(false)} 
          onLogout={handleLogout}
        />
      )}
    </div>
  );
};

export default App;
