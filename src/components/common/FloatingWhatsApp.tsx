import React, { useState } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export const FloatingWhatsApp: React.FC = () => {
  const { siteSettings, getWhatsAppLink } = useStore();
  const [isOpen, setIsOpen] = useState(false);
  const [customMsg, setCustomMsg] = useState('');

  const defaultGreeting = "Hello NumsWalls! I would like to know more about your premium 400 GSM canvas prints.";

  const handleSend = () => {
    const textToSend = customMsg.trim() || defaultGreeting;
    const url = getWhatsAppLink(textToSend);
    window.open(url, '_blank', 'noopener,noreferrer');
    setIsOpen(false);
    setCustomMsg('');
  };

  return (
    <div id="floating-whatsapp-widget" className="fixed bottom-6 right-6 z-40 flex flex-col items-end">
      {/* Expanded Interactive Chat Bubble */}
      {isOpen && (
        <div className="mb-3 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-stone-200 overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-200">
          {/* Header */}
          <div className="bg-[#121212] p-4 text-white flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#25D366] flex items-center justify-center text-white shadow">
                <MessageCircle className="w-6 h-6 fill-current" />
              </div>
              <div>
                <h4 className="font-semibold text-sm">NumsWalls Karachi</h4>
                <div className="flex items-center gap-1.5 text-[11px] text-[#25D366]">
                  <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse" />
                  Online • Typically replies in 5 mins
                </div>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-stone-400 hover:text-white p-1 rounded-full"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Chat Body */}
          <div className="p-4 bg-[#F7F5F0] space-y-3 text-xs text-stone-700 max-h-60 overflow-y-auto">
            <div className="bg-white p-3 rounded-2xl rounded-tl-sm shadow-sm border border-stone-100 max-w-[85%]">
              <p className="font-medium text-stone-900 mb-1">Assalam-o-Alaikum! 👋</p>
              <p>Welcome to NumsWalls. How can we help you bring your walls to life today?</p>
              <span className="text-[10px] text-stone-400 block mt-1 text-right">Just now</span>
            </div>

            <div className="bg-white p-3 rounded-2xl rounded-tl-sm shadow-sm border border-stone-100 max-w-[85%]">
              <p className="text-stone-600">
                ✨ <strong>Specialties:</strong> Custom Photo Prints, Islamic Calligraphy & 400 GSM Waterproof Borderless Canvas.
              </p>
            </div>
          </div>

          {/* Quick Input & Send */}
          <div className="p-3 bg-white border-t border-stone-100">
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={customMsg}
                onChange={(e) => setCustomMsg(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Type your message..."
                className="flex-1 bg-stone-100 text-xs text-stone-800 rounded-full px-4 py-2.5 outline-none focus:ring-2 focus:ring-[#25D366]/40"
              />
              <button
                id="whatsapp-chat-send-btn"
                onClick={handleSend}
                className="bg-[#25D366] hover:bg-[#20bd5a] text-white p-2.5 rounded-full transition-colors shadow-sm"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
            <div className="text-[10px] text-stone-400 text-center mt-2">
              Official WhatsApp: {siteSettings.formattedPhone}
            </div>
          </div>
        </div>
      )}

      {/* Floating Toggle Button */}
      <button
        id="floating-whatsapp-toggle-btn"
        onClick={() => setIsOpen(!isOpen)}
        className="group relative flex items-center gap-2.5 bg-[#25D366] hover:bg-[#20BD5A] text-white pl-4 pr-5 py-3.5 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95"
        aria-label="Contact NumsWalls on WhatsApp"
      >
        <MessageCircle className="w-6 h-6 fill-current" />
        <span className="font-semibold text-sm tracking-wide hidden sm:inline-block">
          Order on WhatsApp
        </span>

        {/* Pulsing ring indicator */}
        <span className="absolute -top-1 -right-1 flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-4 w-4 bg-[#E5A922] border-2 border-white"></span>
        </span>
      </button>
    </div>
  );
};
