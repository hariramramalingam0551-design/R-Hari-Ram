
import React, { useState, useEffect, useCallback } from 'react';
// FIX: Import Variants type from framer-motion to fix type inference issue.
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { UserDetails, Message } from '../types';
import { TrashIcon } from './icons/Icons';

interface ChatHistoryPageProps {
  userDetails: UserDetails;
  theme: 'dark' | 'light';
  onGoToChat: () => void;
  onClearChatHistory: () => void;
}

const ChatHistoryPage: React.FC<ChatHistoryPageProps> = ({ userDetails, theme, onGoToChat, onClearChatHistory }) => {
  const [history, setHistory] = useState<Message[]>([]);
  const [notification, setNotification] = useState<string | null>(null);
  
  const getHistoryKey = useCallback(() => `chatHistory_${userDetails.email}`, [userDetails.email]);

  useEffect(() => {
    try {
      const savedHistory = localStorage.getItem(getHistoryKey());
      if (savedHistory) {
        setHistory(JSON.parse(savedHistory));
      }
    } catch (error) {
      console.error("Failed to load chat history:", error);
    }
  }, [getHistoryKey]);

  const handleDeleteHistory = () => {
    if (window.confirm('Are you sure you want to delete the entire chat history? This action cannot be undone.')) {
      try {
        localStorage.removeItem(getHistoryKey());
        setHistory([]);
        onClearChatHistory(); // Triggers a reset in ChatPage to clear its state
        setNotification('Chat history deleted successfully.');
        setTimeout(() => setNotification(null), 3000);
      } catch (error) {
        console.error("Failed to delete chat history:", error);
        setNotification('Error deleting history. Please try again.');
        setTimeout(() => setNotification(null), 3000);
      }
    }
  };
  
  const handleButtonMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--x', `${x}px`);
    e.currentTarget.style.setProperty('--y', `${y}px`);
  };

  const listVariants: Variants = {
    visible: { transition: { staggerChildren: 0.1 } },
    hidden: {},
  };

  const itemVariants: Variants = {
    visible: { opacity: 1, y: 0, transition: { type: 'spring' } },
    hidden: { opacity: 0, y: 20 },
  };

  return (
    <div className={`flex flex-col h-screen ${theme === 'dark' ? 'bg-black text-gray-200' : 'bg-gray-100 text-slate-800'} transition-colors duration-300`}>
      <AnimatePresence>
        {notification && (
            <motion.div
                initial={{ opacity: 0, y: -50, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                className="fixed top-5 left-1/2 -translate-x-1/2 bg-green-500 text-white px-6 py-3 rounded-full shadow-lg z-50 font-semibold"
            >
                {notification}
            </motion.div>
        )}
      </AnimatePresence>

      <header className={`backdrop-blur-xl border-b p-4 flex justify-between items-center shadow-md z-20 ${theme === 'dark' ? 'bg-gray-950/60 border-gray-800' : 'bg-white/50 border-gray-200'}`}>
        <h1 className={`text-xl font-bold ${theme === 'dark' ? 'text-white' : 'text-slate-800'}`}>Chat History</h1>
        <div className="flex items-center gap-4">
            {history.length > 0 && (
                <button
                  onClick={handleDeleteHistory}
                  onMouseMove={handleButtonMouseMove}
                  className="btn-liquid flex items-center px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-opacity-75"
                >
                  <TrashIcon />
                  Delete History
                </button>
            )}
            <button
              onClick={onGoToChat}
              onMouseMove={handleButtonMouseMove}
              className="btn-liquid px-4 py-2 text-sm font-medium text-slate-900 bg-purple-500 rounded-lg hover:bg-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-opacity-75"
            >
              Back to Chat
            </button>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto p-4 md:p-6">
        {history.length > 0 ? (
          <motion.div 
            className="space-y-6"
            initial="hidden"
            animate="visible"
            variants={listVariants}
          >
            {history.map((msg) => (
              <motion.div key={msg.id} variants={itemVariants}>
                <ChatMessage message={msg} theme={theme} />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <div className="text-center text-slate-500 mt-10">
            <p className="text-lg">No chat history found.</p>
            <p>Your conversation will be saved here automatically.</p>
          </div>
        )}
      </main>
    </div>
  );
};

// Re-using the ChatMessage and LinkifiedText components from ChatPage for consistency.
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

export default ChatHistoryPage;