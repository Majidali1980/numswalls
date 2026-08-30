import React, { useState, useRef, useEffect } from 'react';
import { useStore } from '../../context/StoreContext';
import {
  MessageSquare,
  X,
  Send,
  Sparkles,
  Bot,
  User,
  ShoppingBag,
  ArrowRight,
  PhoneCall,
  Loader2,
  Minimize2,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react';

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: string;
  productSuggestion?: {
    name: string;
    size: string;
    price: number;
  };
}

export const GeminiChatbot: React.FC = () => {
  const {
    siteSettings,
    products,
    sizes,
    addToCart,
    openCart,
    setCurrentView,
    getWhatsAppLink,
    playNotificationSound,
  } = useStore();

  const [isOpen, setIsOpen] = useState(false);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedRole, setSelectedRole] = useState<'art-consultant' | 'quick-quote' | 'interior-curator'>('art-consultant');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-welcome',
      role: 'model',
      text: `Salam! I am your AI Canvas Art & Order Assistant at ${siteSettings.brandName || 'NumsWalls'}. How can I assist you today? Ask about canvas sizing for Karachi rooms, custom photo prints, materials, or place an order directly!`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);

  // Direct Order Form Modal within Chatbot
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [orderFormData, setOrderFormData] = useState({
    customerName: '',
    phone: '',
    address: '',
    city: 'Karachi',
    selectedProduct: products[0]?.name || 'Ayatul Kursi Emerald Gold Edition',
    selectedSize: sizes[1]?.name || '12 × 18 inch',
    notes: '',
  });

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const quickPrompts = [
    'What size for 3-seater living room sofa?',
    'Show best-selling Islamic Calligraphy',
    'How do I send custom photo on WhatsApp?',
    'Direct Order: Ayatul Kursi 16x24',
    'What are the delivery charges in Karachi?',
  ];

  const roleConfigs = {
    'art-consultant': {
      title: 'Art Advisor',
      modelName: 'Gemini 3.5 Flash',
      mode: 'general',
      desc: 'General consultations, styling & orders',
    },
    'quick-quote': {
      title: 'Instant Quote',
      modelName: 'Gemini 3.1 Flash-Lite',
      mode: 'fast',
      desc: 'Rapid sizes & pricing calculation',
    },
    'interior-curator': {
      title: 'Master Curator',
      modelName: 'Gemini 3.1 Pro',
      mode: 'complex',
      desc: 'Deep multi-room architectural curation',
    },
  };

  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || inputMessage).trim();
    if (!text || isLoading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputMessage('');
    setIsLoading(true);

    try {
      // Build full multi-turn conversation history for the backend
      const history = messages.map((m) => ({
        role: m.role,
        text: m.text,
      }));

      const res = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          history,
          roleType: selectedRole,
          mode: roleConfigs[selectedRole].mode,
        }),
      });

      const data = await res.json();
      const replyText =
        data.reply ||
        'I am delighted to assist with your canvas choice. Please let me know your preferred size or artwork theme!';

      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        role: 'model',
        text: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, botMsg]);
      playNotificationSound('ding');
    } catch (err) {
      console.error('Chat error:', err);
      const fallbackMsg: ChatMessage = {
        id: `bot-fallback-${Date.now()}`,
        role: 'model',
        text: `We specialize in 400 GSM waterproof canvas prints in Karachi with free Cash on Delivery! Would you like to view our catalog or place an order via WhatsApp?`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDirectOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderFormData.customerName || !orderFormData.phone || !orderFormData.address) return;

    const matchedProd = products.find((p) => p.name === orderFormData.selectedProduct) || products[0];
    const matchedSize = sizes.find((s) => s.name === orderFormData.selectedSize) || sizes[0];
    const price = matchedSize ? matchedSize.salePrice || matchedSize.price : matchedProd?.basePrice || 2500;

    // Add to cart
    if (matchedProd && matchedSize) {
      addToCart({
        productId: matchedProd.id,
        productName: matchedProd.name,
        productImage: matchedProd.images[0],
        sizeId: matchedSize.id,
        sizeName: matchedSize.name,
        unitPrice: price,
        quantity: 1,
        isCustom: false,
      });
    }

    // Generate WhatsApp Message
    const orderText = `*DIRECT AI CHAT ORDER — NUMSWALLS*\n\n*Product:* ${orderFormData.selectedProduct}\n*Size:* ${orderFormData.selectedSize}\n*Price:* Rs. ${price.toLocaleString()}\n*Customer:* ${orderFormData.customerName}\n*Phone:* ${orderFormData.phone}\n*Address:* ${orderFormData.address}, ${orderFormData.city}\n*Notes:* ${orderFormData.notes || 'AI Chat Assistant Direct Checkout'}`;

    const link = getWhatsAppLink(orderText);

    setIsOrderModalOpen(false);

    // Append confirmation into chat
    setMessages((prev) => [
      ...prev,
      {
        id: `bot-order-conf-${Date.now()}`,
        role: 'model',
        text: `🎉 Thank you, ${orderFormData.customerName}! Your direct order for "${orderFormData.selectedProduct}" (${orderFormData.selectedSize}) has been prepared. We also opened WhatsApp to confirm with our Karachi workshop craftsman.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);

    // Open WhatsApp
    window.open(link, '_blank');
  };

  return (
    <>
      {/* Floating Toggle Button */}
      <div className="fixed bottom-6 right-6 z-40">
        {!isOpen && (
          <button
            id="btn-open-gemini-chat"
            onClick={() => {
              setIsOpen(true);
              playNotificationSound('chime');
            }}
            className="group flex items-center gap-2.5 px-4 py-3 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-bold shadow-2xl hover:shadow-amber-500/40 hover:scale-105 transition-all cursor-pointer border-2 border-amber-300"
          >
            <div className="relative">
              <Bot className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-500 rounded-full animate-ping" />
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-500 rounded-full border border-stone-950" />
            </div>
            <span className="text-xs tracking-wide">Gemini Art Advisor & Order</span>
          </button>
        )}
      </div>

      {/* Main Floating Chat Window */}
      {isOpen && (
        <div
          id="gemini-chatbot-window"
          className="fixed bottom-6 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-[420px] h-[580px] max-h-[85vh] bg-stone-900 border border-amber-500/40 rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-bottom-5 duration-300 backdrop-blur-lg"
        >
          {/* Header */}
          <div className="p-4 bg-gradient-to-r from-stone-950 via-amber-950/60 to-stone-950 border-b border-stone-800 flex items-center justify-between text-white">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 shadow-inner">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="font-serif font-bold text-sm text-white">
                    {siteSettings.brandName || 'NumsWalls'} AI Art Advisor
                  </h3>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    Online
                  </span>
                </div>
                <p className="text-[11px] text-stone-400">
                  Powered by Gemini • Live Karachi Art Guidance
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                id="btn-direct-order-chat"
                onClick={() => setIsOrderModalOpen(true)}
                className="px-2.5 py-1 rounded-lg bg-amber-500 hover:bg-amber-400 text-stone-950 text-[11px] font-bold transition-colors flex items-center gap-1 cursor-pointer"
                title="Send Order Directly"
              >
                <ShoppingBag className="w-3 h-3" /> Order
              </button>
              <button
                id="btn-close-chat"
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg text-stone-400 hover:text-white hover:bg-stone-800 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Role / Model Selection Tabs */}
          <div className="px-3 py-2 bg-stone-950/90 border-b border-stone-800 flex items-center gap-1.5 overflow-x-auto no-scrollbar shrink-0">
            {(
              [
                { id: 'art-consultant', label: 'Art Advisor', model: '3.5 Flash', badge: 'General' },
                { id: 'quick-quote', label: 'Instant Quote', model: '3.1 Flash-Lite', badge: 'Fast' },
                { id: 'interior-curator', label: 'Master Curator', model: '3.1 Pro', badge: 'Complex' },
              ] as const
            ).map((role) => {
              const isSelected = selectedRole === role.id;
              return (
                <button
                  key={role.id}
                  id={`role-btn-${role.id}`}
                  onClick={() => {
                    setSelectedRole(role.id);
                    playNotificationSound('pop');
                  }}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-medium transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                    isSelected
                      ? 'bg-amber-500 text-stone-950 font-bold shadow-sm'
                      : 'bg-stone-800/80 text-stone-300 hover:bg-stone-700/80 border border-stone-700/50'
                  }`}
                  title={`${roleConfigs[role.id].title}: ${roleConfigs[role.id].desc}`}
                >
                  <span>{role.label}</span>
                  <span
                    className={`text-[8px] px-1 py-0.2 rounded font-mono ${
                      isSelected
                        ? 'bg-stone-950/20 text-stone-950'
                        : 'bg-stone-900 text-amber-400 border border-amber-500/20'
                    }`}
                  >
                    {role.badge}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Quick Prompts Bar */}
          <div className="p-2 bg-stone-950/60 border-b border-stone-800/80 overflow-x-auto flex gap-1.5 no-scrollbar shrink-0">
            {quickPrompts.map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(prompt)}
                className="px-2.5 py-1 rounded-full bg-stone-800/90 hover:bg-amber-500/20 text-stone-300 hover:text-amber-300 text-[10px] font-medium border border-stone-700 hover:border-amber-500/40 whitespace-nowrap transition-colors cursor-pointer"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Chat Messages List */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-stone-950/40">
            {messages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex gap-2.5 ${isUser ? 'justify-end' : 'justify-start'}`}
                >
                  {!isUser && (
                    <div className="w-7 h-7 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/30 flex items-center justify-center shrink-0 text-xs">
                      <Bot className="w-3.5 h-3.5" />
                    </div>
                  )}

                  <div
                    className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed shadow-md ${
                      isUser
                        ? 'bg-amber-500 text-stone-950 font-medium rounded-tr-none'
                        : 'bg-stone-800/90 text-stone-200 border border-stone-700/80 rounded-tl-none'
                    }`}
                  >
                    <p className="whitespace-pre-line">{msg.text}</p>
                    <span
                      className={`block text-[9px] mt-1 text-right ${
                        isUser ? 'text-stone-800' : 'text-stone-500'
                      }`}
                    >
                      {msg.timestamp}
                    </span>
                  </div>

                  {isUser && (
                    <div className="w-7 h-7 rounded-full bg-amber-500 text-stone-950 flex items-center justify-center shrink-0 text-xs font-bold">
                      <User className="w-3.5 h-3.5" />
                    </div>
                  )}
                </div>
              );
            })}

            {isLoading && (
              <div className="flex gap-2.5 items-center text-stone-400 text-xs">
                <div className="w-7 h-7 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/30 flex items-center justify-center shrink-0">
                  <Bot className="w-3.5 h-3.5" />
                </div>
                <div className="px-3.5 py-2 rounded-2xl bg-stone-800/90 border border-stone-700 text-stone-300 flex items-center gap-2">
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-amber-400" />
                  <span>Gemini is thinking...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Direct Order Action CTA Strip */}
          <div className="px-3 py-1.5 bg-stone-950 border-t border-stone-800 flex items-center justify-between text-[11px] text-stone-400">
            <span>Need immediate help?</span>
            <button
              onClick={() => setIsOrderModalOpen(true)}
              className="text-amber-400 hover:underline font-semibold flex items-center gap-1 cursor-pointer"
            >
              <ShoppingBag className="w-3 h-3" /> Quick Order Form
            </button>
          </div>

          {/* Message Input Box */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="p-3 bg-stone-950 border-t border-stone-800 flex items-center gap-2"
          >
            <input
              id="gemini-chat-input"
              type="text"
              placeholder="Ask about sizes, rooms, or type your order..."
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              className="flex-1 px-3.5 py-2.5 rounded-xl bg-stone-900 border border-stone-700 text-white text-xs sm:text-sm focus:outline-none focus:border-amber-500 placeholder:text-stone-500"
            />
            <button
              id="btn-gemini-send-message"
              type="submit"
              disabled={!inputMessage.trim() || isLoading}
              className="p-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold transition-all disabled:opacity-40 cursor-pointer shadow"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* Direct Order Modal */}
      {isOrderModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-stone-900 border border-amber-500/40 rounded-2xl p-6 shadow-2xl text-white relative animate-in fade-in zoom-in-95">
            <button
              onClick={() => setIsOrderModalOpen(false)}
              className="absolute top-4 right-4 text-stone-400 hover:text-white p-1"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center border border-amber-500/40">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-lg text-white">
                  Send Order Directly
                </h3>
                <p className="text-xs text-stone-400">
                  Instant order dispatch via WhatsApp & Cash on Delivery
                </p>
              </div>
            </div>

            <form onSubmit={handleDirectOrderSubmit} className="space-y-3.5 text-xs">
              <div>
                <label className="block text-stone-300 font-medium mb-1">Select Artwork</label>
                <select
                  value={orderFormData.selectedProduct}
                  onChange={(e) =>
                    setOrderFormData({ ...orderFormData, selectedProduct: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-xl bg-stone-950 border border-stone-700 text-white text-xs focus:border-amber-500"
                >
                  {products.map((p) => (
                    <option key={p.id} value={p.name}>
                      {p.name} (from Rs. {p.basePrice.toLocaleString()})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-stone-300 font-medium mb-1">Canvas Size</label>
                  <select
                    value={orderFormData.selectedSize}
                    onChange={(e) =>
                      setOrderFormData({ ...orderFormData, selectedSize: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-stone-950 border border-stone-700 text-white text-xs focus:border-amber-500"
                  >
                    {sizes.map((s) => (
                      <option key={s.id} value={s.name}>
                        {s.name} (Rs. {(s.salePrice || s.price).toLocaleString()})
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-stone-300 font-medium mb-1">City</label>
                  <input
                    type="text"
                    value={orderFormData.city}
                    onChange={(e) =>
                      setOrderFormData({ ...orderFormData, city: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-stone-950 border border-stone-700 text-white text-xs focus:border-amber-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-stone-300 font-medium mb-1">Your Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Tariq Mehmood"
                  value={orderFormData.customerName}
                  onChange={(e) =>
                    setOrderFormData({ ...orderFormData, customerName: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-xl bg-stone-950 border border-stone-700 text-white text-xs focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-stone-300 font-medium mb-1">WhatsApp / Phone Number *</label>
                <input
                  type="tel"
                  required
                  placeholder="0300 1234567"
                  value={orderFormData.phone}
                  onChange={(e) =>
                    setOrderFormData({ ...orderFormData, phone: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-xl bg-stone-950 border border-stone-700 text-white text-xs focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-stone-300 font-medium mb-1">Delivery Address *</label>
                <textarea
                  rows={2}
                  required
                  placeholder="House/Apartment #, Street, Area (e.g. DHA Phase 6, Karachi)"
                  value={orderFormData.address}
                  onChange={(e) =>
                    setOrderFormData({ ...orderFormData, address: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-xl bg-stone-950 border border-stone-700 text-white text-xs focus:border-amber-500"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs shadow-lg transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <PhoneCall className="w-4 h-4" />
                  Confirm & Send Order via WhatsApp
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};
