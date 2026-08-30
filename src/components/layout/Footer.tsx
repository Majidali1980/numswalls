import React, { useState } from 'react';
import {
  PhoneCall,
  MapPin,
  Mail,
  Instagram,
  Facebook,
  Send,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';
import { Logo } from '../common/Logo';
import { useStore } from '../../context/StoreContext';

interface FooterProps {
  onNavigate: (view: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { siteSettings, categories, showToast, getWhatsAppLink } = useStore();
  const [newsletterEmail, setNewsletterEmail] = useState('');

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      showToast('Thank you for subscribing to NumsWalls gallery updates!');
      setNewsletterEmail('');
    }
  };

  return (
    <footer className="bg-[#121212] text-stone-300 pt-16 pb-12 border-t border-stone-800">
      {/* Top Highlights Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 border-b border-stone-800/80">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center text-[#E5A922] shrink-0 border border-amber-500/20">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <h5 className="font-semibold text-white text-xs sm:text-sm">400 GSM Canvas</h5>
              <p className="text-[11px] text-stone-400">Thick, waterproof texture</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center text-[#E5A922] shrink-0 border border-amber-500/20">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h5 className="font-semibold text-white text-xs sm:text-sm">Fade-Proof Inks</h5>
              <p className="text-[11px] text-stone-400">Vibrant for decades</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center text-[#E5A922] shrink-0 border border-amber-500/20">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <h5 className="font-semibold text-white text-xs sm:text-sm">Wooden Mount</h5>
              <p className="text-[11px] text-stone-400">Clean borderless wrap</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center text-[#E5A922] shrink-0 border border-amber-500/20">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <h5 className="font-semibold text-white text-xs sm:text-sm">Karachi Delivery</h5>
              <p className="text-[11px] text-stone-400">Fast & ready to hang</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <Logo
              variant="light"
              size="lg"
              onClick={() => {
                onNavigate('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />

            <p className="text-stone-400 text-xs sm:text-sm leading-relaxed max-w-sm">
              Turn your favorite memories, photographs, Islamic calligraphy, and artwork into timeless wall decor. Meticulously handcrafted in Karachi on 400 GSM waterproof canvas with sturdy borderless wooden frames.
            </p>

            <div className="pt-2">
              <a
                href={getWhatsAppLink('Hello NumsWalls! I have a question regarding canvas printing in Karachi.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-semibold px-4 py-2.5 rounded-full transition-all shadow"
              >
                <span>WhatsApp: {siteSettings.formattedPhone}</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white text-xs font-bold uppercase tracking-wider mb-4 border-b border-stone-800 pb-2">
              Explore
            </h4>
            <ul className="space-y-2.5 text-xs text-stone-400">
              <li>
                <button
                  onClick={() => onNavigate('home')}
                  className="hover:text-[#E5A922] transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('shop')}
                  className="hover:text-[#E5A922] transition-colors"
                >
                  All Canvas Prints
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('custom')}
                  className="hover:text-[#E5A922] text-[#E5A922] font-semibold transition-colors"
                >
                  Create Custom Canvas ★
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('how-it-works')}
                  className="hover:text-[#E5A922] transition-colors"
                >
                  How It Works
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('quality')}
                  className="hover:text-[#E5A922] transition-colors"
                >
                  400 GSM Quality Guide
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('about')}
                  className="hover:text-[#E5A922] transition-colors"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('contact')}
                  className="hover:text-[#E5A922] transition-colors"
                >
                  Contact & Location
                </button>
              </li>
            </ul>
          </div>

          {/* Popular Categories */}
          <div>
            <h4 className="text-white text-xs font-bold uppercase tracking-wider mb-4 border-b border-stone-800 pb-2">
              Categories
            </h4>
            <ul className="space-y-2.5 text-xs text-stone-400">
              {categories.slice(0, 6).map((cat) => (
                <li key={cat.id}>
                  <button
                    onClick={() => onNavigate('shop')}
                    className="hover:text-[#E5A922] transition-colors text-left"
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter & Contact */}
          <div>
            <h4 className="text-white text-xs font-bold uppercase tracking-wider mb-4 border-b border-stone-800 pb-2">
              Join Our Circle
            </h4>
            <p className="text-stone-400 text-xs leading-relaxed mb-3">
              Get inspiration, seasonal offers & new canvas designs delivered to your inbox.
            </p>

            <form onSubmit={handleNewsletterSubmit} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="w-full bg-stone-900 border border-stone-700 text-xs text-white rounded-lg px-3.5 py-2.5 outline-none focus:border-[#E5A922] placeholder:text-stone-500"
                />
                <button
                  type="submit"
                  className="absolute right-1.5 top-1.5 bottom-1.5 bg-[#E5A922] hover:bg-[#d49918] text-stone-950 px-2.5 rounded-md text-xs font-bold transition-colors"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>

            <div className="mt-4 pt-3 border-t border-stone-800/80 space-y-1.5 text-xs text-stone-400">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#E5A922]" />
                <span>Karachi, Pakistan</span>
              </div>
              <div className="flex items-center gap-2">
                <PhoneCall className="w-3.5 h-3.5 text-[#E5A922]" />
                <span>{siteSettings.formattedPhone}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright & Admin Trigger */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 border-t border-stone-800 text-xs text-stone-500 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          © 2026 NumsWalls. All Rights Reserved. Karachi, Pakistan.
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={() => onNavigate('contact')}
            className="hover:text-stone-300 transition-colors"
          >
            Terms & Delivery Info
          </button>
          <span>•</span>
          <button
            onClick={() => onNavigate('admin')}
            className="hover:text-[#E5A922] flex items-center gap-1 transition-colors"
          >
            <ShieldCheck className="w-3.5 h-3.5" /> Admin Control
          </button>
        </div>
      </div>
    </footer>
  );
};
