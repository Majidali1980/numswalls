import React from 'react';
import {
  Sparkles,
  Truck,
  ShieldCheck,
  PhoneCall,
  Tag,
  Star,
  Layers,
  HeartHandshake,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';

interface TopMarqueeBarProps {
  onNavigate?: (view: string) => void;
}

export const TopMarqueeBar: React.FC<TopMarqueeBarProps> = ({ onNavigate }) => {
  const { siteSettings } = useStore();

  if (!siteSettings.marqueeEnabled) {
    return null;
  }

  const defaultMessages = [
    '✨ 100% Waterproof 400 GSM Canvas & Borderless Wooden Mount',
    '🚚 Free Delivery in Karachi on Orders Over Rs. 4,000',
    '⚡ Cash on Delivery (COD) Available Karachi-Wide',
    '🎨 Custom Photo Canvas Printing with 300 DPI Pre-Flight Check',
    '📞 WhatsApp Direct Orders & Proofing: +92 321 2810030',
    '🏷️ Use Code KARACHI10 for 10% Off Your Gallery Wall Set',
    '⭐ 4.9/5 Rating from 2,400+ Satisfied Karachi Homes & Offices',
  ];

  const items = siteSettings.marqueeMessages?.length
    ? siteSettings.marqueeMessages
    : defaultMessages;

  // Duplicate for seamless infinite loop
  const marqueeItems = [...items, ...items, ...items];

  const speedStyle = {
    animationDuration: `${siteSettings.marqueeSpeed || 28}s`,
  };

  return (
    <div
      id="top-marquee-announcement-bar"
      className="bg-[#0f0e0c] text-[#F5C542] text-[11px] sm:text-xs py-2 border-b border-amber-950/60 overflow-hidden relative select-none z-30"
    >
      {/* Side gradient blur masks */}
      <div className="absolute left-0 top-0 bottom-0 w-8 sm:w-16 bg-gradient-to-r from-[#0f0e0c] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-8 sm:w-16 bg-gradient-to-l from-[#0f0e0c] to-transparent z-10 pointer-events-none" />

      <div className="flex whitespace-nowrap overflow-hidden">
        <div
          className="animate-marquee flex items-center gap-8 text-stone-200 font-medium"
          style={speedStyle}
        >
          {marqueeItems.map((msg, idx) => (
            <div
              key={idx}
              className="inline-flex items-center gap-2.5 px-3 hover:text-white transition-colors cursor-default"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#E5A922] shrink-0 animate-ping" />
              <span className="tracking-wide">{msg}</span>
              <span className="text-amber-500/50 text-[10px] ml-4">✦</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
