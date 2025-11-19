
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Chat } from '@google/genai';
import { UserDetails, Message } from '../types';
import { startChatSession, sendMessageStream } from '../services/geminiService';
import { SCHOOL_CONTACT_INFO } from '../constants';
import { SendIcon, SupportIcon, LoadingIcon, SunIcon, MoonIcon, UserIcon } from './icons/Icons';
import AccountManager from './AccountManager';


interface ChatPageProps {
  userDetails: UserDetails;
  allProfiles: UserDetails[];
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  onLogout: () => void;
  onSwitchProfile: (profile: UserDetails) => void;
  onUpdateProfile: (updatedDetails: UserDetails, originalEmail: string) => void;
  onDeleteProfile: (profile: UserDetails) => void;
  onAddProfile: (profile: UserDetails) => void;
}

const ChatPage: React.FC<ChatPageProps> = (props) => {
  const { userDetails, theme, toggleTheme } = props;
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showSupport, setShowSupport] = useState(false);
  const [isAccountModalOpen, setIsAccountModalOpen] = useState(false);

  const chatRef = useRef<Chat | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Effect for initializing or re-initializing chat when user switches
  useEffect(() => {
    // Start a new chat session for the current user
    chatRef.current = startChatSession();
    
    // Start with a fresh welcome message
    const initialMessage = { id: 'initial-bot-message', text: `Hello ${userDetails.parentName}! How can I assist you today regarding MS Dhoni Global School?`, sender: 'bot' as const };
    setMessages([initialMessage]);
  }, [userDetails]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = useCallback(async (messageText: string) => {
    if (!messageText.trim() || isLoading || !chatRef.current) return;
  
    const userMessage: Message = { id: Date.now().toString(), text: messageText, sender: 'user' };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);
  
    const botMessageId = (Date.now() + 1).toString();
    setMessages(prev => [...prev, { id: botMessageId, text: '', sender: 'bot', isStreaming: true }]);
  
    try {
      const stream = await sendMessageStream(chatRef.current, messageText);
      let currentText = '';
      
      for await (const chunk of stream) {
        currentText += chunk.text;
        setMessages(prev => {
          return prev.map(msg => 
            msg.id === botMessageId ? { ...msg, text: currentText } : msg
          );
        });
      }

    } catch (error) {
      console.error(error);
      const errorText = 'Sorry, I encountered an error. Please try again.';
      setMessages(prev => {
          return prev.map(msg => 
              msg.id === botMessageId ? { ...msg, text: errorText, isStreaming: false } : msg
          );
      });
    } finally {
      setIsLoading(false);
      setMessages(prev => {
          return prev.map(msg => 
              msg.id === botMessageId ? { ...msg, isStreaming: false } : msg
          );
      });
    }
  }, [isLoading]);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage(input);
  };
  
  const handleButtonMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--x', `${x}px`);
    e.currentTarget.style.setProperty('--y', `${y}px`);
  };

  const quickReplyOptions = ["Academics", "Facilities", "Admissions", "Transport"];

  return (
    <div className={`flex flex-col h-screen ${theme === 'dark' ? 'bg-gray-950' : 'bg-gray-100'} transition-colors duration-300`}>
      <header className={`backdrop-blur-xl border-b p-4 flex justify-between items-center shadow-md z-20 ${theme === 'dark' ? 'bg-gray-950/60 border-gray-800' : 'bg-white/50 border-gray-200'}`}>
        <div>
          <h1 className={`text-xl font-bold ${theme === 'dark' ? 'text-white' : 'text-slate-800'}`}>MSDGS Buddy</h1>
          <p className="text-sm text-purple-400">For {userDetails.childName}'s Parent ({userDetails.parentName})</p>
        </div>
        <div className="flex items-center space-x-2">
            <button 
                onClick={toggleTheme}
                className={`p-2 rounded-full transition-colors ${theme === 'dark' ? 'hover:bg-gray-800' : 'hover:bg-gray-200'}`}
                aria-label="Toggle theme"
            >
                {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
            </button>
            <button 
              onClick={() => setShowSupport(!showSupport)}
              className={`relative p-2 rounded-full transition-colors ${theme === 'dark' ? 'hover:bg-gray-800' : 'hover:bg-gray-200'}`}
              aria-label="Support"
            >
              <SupportIcon />
            </button>
            <button
              onClick={() => setIsAccountModalOpen(true)}
              className={`relative p-2 rounded-full transition-colors ${theme === 'dark' ? 'hover:bg-gray-800' : 'hover:bg-gray-200'}`}
              aria-label="Manage Accounts"
            >
              <UserIcon />
            </button>
        </div>
      </header>
      
      {showSupport && <SupportInfo onClose={() => setShowSupport(false)} theme={theme} />}

      <AccountManager 
        isOpen={isAccountModalOpen}
        onClose={() => setIsAccountModalOpen(false)}
        theme={theme}
        {...props}
      />

      <main className="flex-1 overflow-y-auto p-4 md:p-6">
        <div className="space-y-6">
          <AnimatePresence>
            {messages.map((msg) => (
              <motion.div
                layout
                key={msg.id}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 400, damping: 40 }}
              >
                <ChatMessage message={msg} theme={theme} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        <div ref={messagesEndRef} />
      </main>

      <footer className={`p-4 border-t z-10 ${theme === 'dark' ? 'bg-gray-950/80 backdrop-blur-sm border-gray-800' : 'bg-white/80 backdrop-blur-sm border-gray-200'}`}>
        <div className="flex flex-wrap gap-2 mb-3">
          {quickReplyOptions.map(option => (
            <button key={option} onClick={() => handleSendMessage(option)} disabled={isLoading} className={`btn-shimmer px-3 py-1 text-sm rounded-full border ${theme === 'dark' ? 'bg-gray-800 border-gray-700 text-purple-300 hover:bg-gray-700' : 'bg-gray-200 border-gray-300 text-slate-700 hover:bg-gray-300'} disabled:opacity-50 disabled:cursor-not-allowed`}>
              {option}
            </button>
          ))}
        </div>
        <form onSubmit={handleFormSubmit} className="flex items-center space-x-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about facilities, academics, etc..."
            className={`input-glow flex-1 w-full px-4 py-3 border rounded-full transition-all ${theme === 'dark' ? 'bg-gray-900 border-gray-700 text-white' : 'bg-white border-gray-300 text-slate-900'}`}
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            onMouseMove={handleButtonMouseMove}
            className="btn-liquid p-3 bg-purple-500 rounded-full text-slate-900 disabled:bg-slate-600 disabled:cursor-not-allowed hover:bg-purple-400 transition-colors"
          >
            {isLoading ? <LoadingIcon /> : <SendIcon />}
          </button>
        </form>
      </footer>
    </div>
  );
};

const LinkifiedText: React.FC<{ text: string }> = ({ text }) => {
  const linkRegex = /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g;
  const parts = text.split(linkRegex);

  return (
    <>
      {parts.map((part, i) => {
        if (i % 3 === 1) { // This is the link text
          const linkUrl = parts[i + 1];
          return (
            <a key={i} href={linkUrl} target="_blank" rel="noopener noreferrer" className="text-purple-400 font-semibold underline hover:text-purple-300">
              {part}
            </a>
          );
        }
        if (i % 3 === 2) { // This is the URL, we skip it as it's already used
          return null;
        }
        return part; // This is regular text
      })}
    </>
  );
};

const ChatMessage: React.FC<{ message: Message; theme: 'dark' | 'light' }> = ({ message, theme }) => {
    const isUser = message.sender === 'user';
    
    const bubbleStyles = isUser 
        ? 'bg-purple-600 text-white rounded-br-none' 
        : (theme === 'dark' ? 'bg-slate-800 text-gray-200 rounded-bl-none' : 'bg-gray-200 text-slate-800 rounded-bl-none');
        
    return (
      <div className={`flex items-end gap-2 ${isUser ? 'justify-end' : 'justify-start'}`}>
        <div className={`max-w-xs md:max-w-xl lg:max-w-2xl px-5 py-3 rounded-2xl shadow-md ${bubbleStyles}`}>
          <div className="whitespace-pre-wrap">
            <LinkifiedText text={message.text} />
            {message.isStreaming && <span className="inline-block w-2 h-4 bg-slate-400 animate-pulse ml-1 rounded-full"></span>}
          </div>
        </div>
      </div>
    );
};
  
const SupportInfo: React.FC<{ onClose: () => void; theme: 'dark' | 'light' }> = ({ onClose, theme }) => {
    return (
      <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={onClose}>
        <div className={`rounded-lg shadow-xl p-6 w-full max-w-sm border ${theme === 'dark' ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'}`} onClick={e => e.stopPropagation()}>
          <h3 className={`text-xl font-bold mb-4 ${theme === 'dark' ? 'text-purple-300' : 'text-purple-600'}`}>Contact Support</h3>
          <div className={`space-y-3 ${theme === 'dark' ? 'text-slate-300' : 'text-slate-700'}`}>
            <p><strong>Email:</strong> <a href={`mailto:${SCHOOL_CONTACT_INFO.email}`} className="text-purple-500 hover:underline">{SCHOOL_CONTACT_INFO.email}</a></p>
            <p><strong>Phone:</strong> <a href={`tel:${SCHOOL_CONTACT_INFO.phone}`} className="text-purple-500 hover:underline">{SCHOOL_CONTACT_INFO.phone}</a></p>
            <p><strong>Address:</strong> {SCHOOL_CONTACT_INFO.address}</p>
          </div>
          <button onClick={onClose} className="mt-6 w-full py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-500 transition-colors">
            Close
          </button>
        </div>
      </div>
    );
};

export default ChatPage;