import React, { useState } from 'react';
import { HOSPITAL_INFO } from '../data';
import { MessageCircle, X, Send, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function WhatsAppChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');

  const preWrittenMessages = [
    "I want to ask about daily OPD hours.",
    "Are yellow fever vaccine cards available today?",
    "Do you accept National Health Insurance Scheme (NHIS)?"
  ];

  const handleSendMessage = (textToSend?: string) => {
    const finalMsg = textToSend || message || "Hello DOC Healthcare!";
    const encodedText = encodeURIComponent(finalMsg);
    const whatsappUrl = `https://wa.me/${HOSPITAL_INFO.whatsappNumber}?text=${encodedText}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    setMessage('');
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 font-sans">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 20 }}
            className="mb-4 w-80 md:w-88 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-100 dark:border-slate-800 overflow-hidden"
            id="whatsapp-chatbox"
          >
            {/* Header */}
            <div className="bg-emerald-600 p-4 text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center font-bold text-lg">
                    🇬🇭
                  </div>
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 border-2 border-emerald-600 rounded-full"></span>
                </div>
                <div>
                  <h4 className="font-extrabold text-sm leading-tight font-sans">DOC Help Desk</h4>
                  <p className="text-[10px] text-emerald-255 font-medium">Typically replies in under 15 mins</p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-1 hover:bg-white/10 rounded-full text-white cursor-pointer"
                id="close-whatsapp-chat"
              >
                <X size={18} />
              </button>
            </div>

            {/* Chat Body */}
            <div className="p-4 bg-slate-50 dark:bg-slate-950/70 max-h-64 overflow-y-auto space-y-3">
              <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-3 rounded-2xl rounded-tl-none shadow-xs text-sm text-slate-700 dark:text-slate-350">
                <p className="leading-relaxed font-sans">
                  Akwaaba! Welcome to DOC Healthcare online assistance. How can we help you today?
                </p>
                <span className="text-[9px] text-slate-400 block mt-1 text-right font-mono">DOC Support Desk</span>
              </div>

              {/* Quick Preset Queries */}
              <div className="space-y-1.5 pt-2">
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">Frequently Asked Questions</p>
                {preWrittenMessages.map((msg, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSendMessage(msg)}
                    className="w-full text-left bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/30 dark:hover:bg-emerald-900/40 border border-emerald-100/50 dark:border-emerald-900/30 px-3 py-1.5 rounded-lg text-xs font-semibold text-emerald-800 dark:text-emerald-300 transition-colors text-ellipsis overflow-hidden whitespace-nowrap block cursor-pointer"
                    id={`whatsapp-preset-${idx}`}
                  >
                    "{msg}"
                  </button>
                ))}
              </div>
            </div>

            {/* Chat Footer Input */}
            <div className="p-3 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 flex gap-2">
              <input
                id="whatsapp-chat-input"
                type="text"
                placeholder="Type your message..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                className="flex-1 bg-slate-100 dark:bg-slate-800 border-0 focus:ring-2 focus:ring-emerald-500 rounded-xl px-3 py-2 text-sm text-slate-800 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 outline-none"
              />
              <button
                id="whatsapp-send-btn"
                onClick={() => handleSendMessage()}
                className="bg-emerald-600 hover:bg-emerald-700 text-white p-2 text-sm rounded-xl flex items-center justify-center transition-colors cursor-pointer"
              >
                <Send size={16} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Icon */}
      <button
        id="whatsapp-floating-btn"
        onClick={() => setIsOpen(!isOpen)}
        className="relative bg-emerald-500 hover:bg-emerald-600 text-white p-4.5 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95 group focus:outline-none focus:ring-4 focus:ring-emerald-300 dark:focus:ring-emerald-800 cursor-pointer"
        aria-label="Chat on WhatsApp"
      >
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 text-[10px] text-white font-extrabold flex items-center justify-center rounded-full border border-white animate-bounce">
          1
        </span>
        <MessageCircle size={22} className="group-hover:rotate-12 transition-transform duration-300" />
      </button>
    </div>
  );
}
