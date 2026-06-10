import React, { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ChatPanel from './ChatPanel';

const ChatbotWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleChat = useCallback(() => {
    setIsOpen(prev => !prev);
  }, []);

  const handleClose = useCallback(() => {
    setIsOpen(false);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  return (
    <>
      <ChatPanel isOpen={isOpen} onClose={handleClose} />

      <AnimatePresence>
        <motion.div
          initial={{ scale: 0, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.5 }}
          className="fixed bottom-20 right-3 sm:bottom-6 sm:right-6 z-[9999] flex flex-col items-center"
        >
          {/* Tooltip: Now White Background with Red Text */}
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: isOpen ? 0 : 1, y: isOpen ? 5 : 0 }}
            transition={{ delay: isOpen ? 0 : 1.5, duration: 0.3 }}
            className="mb-2 px-2.5 py-1 sm:px-3 sm:py-1.5 bg-white text-[#800000] border border-[#800000]/20 text-[10px] sm:text-[11px] font-bold tracking-wider rounded-lg shadow-lg shadow-gray-200/50 whitespace-nowrap pointer-events-none"
          >
            <span className="flex items-center gap-1.5">
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
              </svg>
              Ask Saathi
            </span>
            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-white rotate-45 border-r border-b border-[#800000]/20" />
          </motion.div>

          <div className="relative group">
            {/* Pulse ring: Now Red */}
            <div className={`absolute inset-0 rounded-full bg-[#800000]/30 animate-ping ${isOpen ? 'opacity-0' : 'opacity-100'}`} style={{ animationDuration: '2s' }} />

            {/* Button: Now White with Red Icon */}
            <motion.button
              onClick={toggleChat}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`relative w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 border-2 ${
                isOpen
                  ? 'bg-[#800000] border-[#800000] rotate-90'
                  : 'bg-white border-[#800000] group-hover:bg-gray-50'
              }`}
              style={{
                boxShadow: isOpen
                  ? '0 10px 25px -5px rgba(128, 0, 0, 0.3)'
                  : '0 10px 25px -5px rgba(0, 0, 0, 0.1)',
              }}
              aria-label={isOpen ? "Close chat" : "Open chat"}
            >
              {isOpen ? (
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-7 h-7 text-[#800000]" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Ears */}
                  <path d="M28 42 H22 A6 6 0 0 0 16 48 V52 A6 6 0 0 0 22 58 H28" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M72 42 H78 A6 6 0 0 1 84 48 V52 A6 6 0 0 1 78 58 H72" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
                  
                  {/* Head */}
                  <rect x="28" y="32" width="44" height="32" rx="10" stroke="currentColor" strokeWidth="6" strokeLinejoin="round" />
                  
                  {/* Antenna */}
                  <path d="M50 32 V20" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
                  <circle cx="50" cy="14" r="6" fill="currentColor" />
                  
                  {/* Eyes */}
                  <circle cx="40" cy="48" r="5" fill="currentColor" />
                  <circle cx="60" cy="48" r="5" fill="currentColor" />
                  
                  {/* Body */}
                  <path d="M38 70 Q50 92 62 70 Z" fill="currentColor" />
                  
                  {/* Arms */}
                  <path d="M34 76 L26 76" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
                  <path d="M66 76 L74 76" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
                </svg>
              )}
            </motion.button>
          </div>
        </motion.div>
      </AnimatePresence>
    </>
  );
};

export default React.memo(ChatbotWidget);