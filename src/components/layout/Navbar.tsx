import React, { useState, useEffect } from 'react';
import {
  Search,
  ShoppingBag,
  Menu,
  X,
  Sparkles,
  PhoneCall,
  ShieldCheck,
  ChevronRight,
  MessageCircle,
} from 'lucide-react';
import { Logo } from '../common/Logo';
import { useStore } from '../../context/StoreContext';
import { SearchModal } from '../common/SearchModal';
import { TopMarqueeBar } from './TopMarqueeBar';
import { Product } from '../../types';

interface NavbarProps {
  currentView: string;
  onNavigate: (view: string, extraData?: any) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentView, onNavigate }) => {
  const { cartCount, openCart, siteSettings, getWhatsAppLink } = useStore();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', view: 'home' },
    { label: 'Shop Canvas', view: 'shop' },
    { label: 'Custom Prints', view: 'custom', highlight: true },
    { label: 'Categories', view: 'categories' },
    { label: 'How It Works', view: 'how-it-works' },
    { label: 'Canvas Quality', view: 'quality' },
    { label: 'About Us', view: 'about' },
    { label: 'Contact', view: 'contact' },
  ];

  const handleSelectProductFromSearch = (product: Product) => {
    onNavigate('product-detail', { productId: product.id });
  };

  return (
    <>
      {/* Top Continuous Marquee Announcement Ticker */}
      <TopMarqueeBar onNavigate={onNavigate} />

      {/* Top Utility Contact Bar */}
      <div className="bg-[#121212] text-white text-[11px] sm:text-xs py-1.5 px-4 border-b border-stone-800 hidden sm:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-[#E5A922] animate-pulse" />
            <span className="font-medium text-stone-300">
              Karachi Studio • 400 GSM Waterproof Borderless Canvas
            </span>
          </div>

          <div className="flex items-center gap-5 text-stone-400">
            <span>Free Karachi Delivery on orders over Rs. 5,000</span>
            <span className="text-stone-600">|</span>
            <a
              href={`tel:${siteSettings.phone.replace(/[^0-9+]/g, '')}`}
              className="hover:text-white flex items-center gap-1 transition-colors"
            >
              <PhoneCall className="w-3 h-3 text-[#E5A922]" /> {siteSettings.formattedPhone}
            </a>
            <span className="text-stone-600">|</span>
            <button
              id="admin-portal-nav-btn"
              onClick={() => onNavigate('admin')}
              className="hover:text-[#E5A922] flex items-center gap-1 text-[11px] font-semibold transition-colors"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#E5A922]" /> Admin Panel (PIN 1980)
            </button>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-md py-3 border-b border-stone-200/80'
            : 'bg-[#FAF8F5] py-4 border-b border-stone-200/40'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <Logo
            onClick={() => {
              onNavigate('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            size="md"
          />

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => {
              const isActive = currentView === link.view;
              return (
                <button
                  key={link.view}
                  id={`nav-link-${link.view}`}
                  onClick={() => {
                    onNavigate(link.view);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`relative px-3 py-2 text-xs xl:text-sm font-semibold tracking-wide rounded-full transition-all duration-200 ${
                    link.highlight
                      ? 'text-[#B8860B] bg-amber-50/80 hover:bg-amber-100/90 border border-amber-200/60'
                      : isActive
                      ? 'text-stone-950 bg-stone-100 font-bold'
                      : 'text-stone-600 hover:text-stone-950 hover:bg-stone-50'
                  }`}
                >
                  {link.highlight && <Sparkles className="w-3 h-3 inline mr-1 text-[#E5A922]" />}
                  {link.label}
                  {isActive && !link.highlight && (
                    <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Search Icon */}
            <button
              id="global-search-trigger"
              onClick={() => setIsSearchOpen(true)}
              className="p-2.5 rounded-full text-stone-600 hover:text-stone-900 hover:bg-stone-100 transition-colors"
              title="Search Catalog"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Cart Icon with badge */}
            <button
              id="header-cart-btn"
              onClick={openCart}
              className="relative p-2.5 rounded-full text-stone-700 hover:text-stone-950 hover:bg-stone-100 transition-colors"
              title="Shopping Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#121212] text-[#F5C542] text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white shadow-sm animate-in zoom-in">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Direct WhatsApp Order CTA */}
            <a
              id="nav-whatsapp-order-btn"
              href={getWhatsAppLink('Hello NumsWalls! I would like to place an order for custom canvas printing.')}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-2 bg-[#121212] hover:bg-stone-800 text-white text-xs font-semibold px-4 py-2.5 rounded-full shadow-sm transition-all hover:scale-[1.02] border border-stone-800"
            >
              <div className="w-2 h-2 rounded-full bg-[#25D366] animate-ping" />
              <span>WhatsApp Order</span>
            </a>

            {/* Mobile Menu Toggle */}
            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2.5 rounded-full text-stone-700 hover:bg-stone-100 transition-colors"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-black/60 backdrop-blur-sm">
          <div className="fixed inset-y-0 right-0 w-4/5 max-w-sm bg-white shadow-2xl p-6 flex flex-col justify-between overflow-y-auto animate-in slide-in-from-right duration-300">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-stone-100 mb-6">
                <Logo size="sm" />
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 text-stone-400 hover:text-stone-700"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Mobile Search Button */}
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setIsSearchOpen(true);
                }}
                className="w-full mb-4 flex items-center justify-between px-4 py-3 bg-stone-100 rounded-xl text-stone-600 text-xs font-medium"
              >
                <span className="flex items-center gap-2">
                  <Search className="w-4 h-4 text-stone-400" /> Search canvas art...
                </span>
                <span className="text-[10px] uppercase font-bold text-stone-400 bg-white px-2 py-0.5 rounded">
                  Search
                </span>
              </button>

              {/* Mobile Navigation Links */}
              <div className="space-y-1">
                {navLinks.map((link) => (
                  <button
                    key={link.view}
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      onNavigate(link.view);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold text-left transition-colors ${
                      currentView === link.view
                        ? 'bg-stone-900 text-white'
                        : link.highlight
                        ? 'bg-amber-50 text-[#B8860B] border border-amber-200/60'
                        : 'text-stone-700 hover:bg-stone-50'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      {link.highlight && <Sparkles className="w-4 h-4 text-[#E5A922]" />}
                      {link.label}
                    </span>
                    <ChevronRight className="w-4 h-4 opacity-50" />
                  </button>
                ))}
              </div>
            </div>

            {/* Mobile Footer Area */}
            <div className="pt-6 border-t border-stone-100 space-y-3">
              <a
                href={getWhatsAppLink('Hello NumsWalls! I would like to place an order.')}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-[#25D366] text-white py-3 rounded-xl font-bold text-xs shadow-md"
              >
                <MessageCircle className="w-4 h-4 fill-current" /> Order Directly on WhatsApp
              </a>

              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onNavigate('admin');
                }}
                className="w-full flex items-center justify-center gap-2 text-stone-600 hover:text-stone-900 text-xs font-semibold py-2"
              >
                <ShieldCheck className="w-4 h-4" /> Admin Portal
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Global Search Modal */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectProduct={handleSelectProductFromSearch}
      />
    </>
  );
};
