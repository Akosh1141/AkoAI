
import React from 'react';
import { Message } from '../types';

interface ChatMessageProps {
  message: Message;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isModel = message.role === 'model';

  return (
    <div className={`flex w-full mb-8 animate-in slide-in-from-bottom-2 duration-300 ${isModel ? 'justify-start' : 'justify-end'}`}>
      <div className={`flex max-w-[90%] md:max-w-[80%] ${isModel ? 'flex-row' : 'flex-row-reverse'}`}>
        {/* Avatar */}
        <div className={`flex-shrink-0 h-11 w-11 rounded-2xl flex items-center justify-center text-white font-black shadow-lg transform transition-transform hover:scale-110 ${isModel ? 'bg-indigo-600 mr-3 rotate-3' : 'bg-pink-500 ml-3 -rotate-3'}`}>
          {isModel ? 'A' : 'U'}
        </div>

        {/* Bubble */}
        <div className={`flex flex-col ${isModel ? 'items-start' : 'items-end'}`}>
          <div className={`px-5 py-3.5 rounded-3xl shadow-sm border ${
            isModel 
              ? 'bg-white/80 backdrop-blur-md rounded-tl-none border-indigo-100 text-slate-800' 
              : 'bg-indigo-600 text-white border-transparent rounded-tr-none shadow-indigo-200'
          }`}>
            {message.image && (
              <img 
                src={message.image} 
                alt="User upload" 
                className="max-w-full rounded-2xl mb-3 border-2 border-white/20 shadow-md"
              />
            )}
            <div className="whitespace-pre-wrap leading-relaxed text-[15px] md:text-base font-medium">
              {message.text || (isModel && !message.text ? (
                <div className="flex gap-1 py-1">
                  <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce"></span>
                  <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                  <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                </div>
              ) : '')}
            </div>
          </div>
          <span className="text-[10px] text-slate-400 mt-1.5 uppercase tracking-widest font-bold px-1">
            {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ChatMessage;
