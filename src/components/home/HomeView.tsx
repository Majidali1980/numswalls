import React, { useState } from 'react';
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  UploadCloud,
  Layers,
  MessageCircle,
  Truck,
  Star,
  ChevronDown,
  PhoneCall,
  Heart,
  Award,
  Image as ImageIcon,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { Product, HomeSection } from '../../types';
import { CanvasMockup } from '../common/CanvasMockup';
import { HeroCarousel } from './HeroCarousel';
import { PerfectForEverySpace } from './PerfectForEverySpace';
import { NewArrivalsCarousel } from './NewArrivalsCarousel';
import { NewsletterSection } from './NewsletterSection';

interface HomeViewProps {
  onNavigate: (view: string, extraData?: any) => void;
  onSelectProduct: (product: Product) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  onNavigate,
  onSelectProduct,
}) => {
  const {
    homepageContent,
    homeSections,
    categories,
    products,
    sizes,
    testimonials,
    faqs,
    gallery,
    siteSettings,
    addToCart,
    getWhatsAppLink,
    generateWhatsAppProductOrder,
  } = useStore();

  const [activeFaq, setActiveFaq] = useState<string | null>(faqs[0]?.id || null);
  const [selectedRoomFilter, setSelectedRoomFilter] = useState<string>('All');

  const featuredProducts = products.filter((p) => p.isFeatured || p.isBestSeller).slice(0, 8);

  const roomsList = ['All', 'Living Room', 'Bedroom', 'Office', 'Hotel', 'Dining'];

  const filteredGallery = selectedRoomFilter === 'All'
    ? gallery
    : gallery.filter((g) => g.roomType === selectedRoomFilter);

  const handleQuickWhatsAppOrder = (product: Product, e: React.MouseEvent) => {
    e.stopPropagation();
    const defaultSize = sizes[2] || sizes[0];
    const waUrl = generateWhatsAppProductOrder({
      productName: product.name,
      sizeName: defaultSize.name,
      quantity: 1,
      price: product.salePrice || product.basePrice,
    });
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  // Sort sections by their order
  const sortedSections = [...(homeSections || [])]
    .filter((sec) => sec.isActive)
    .sort((a, b) => a.order - b.order);

  // Section render mapping function
  const renderSection = (section: HomeSection) => {
    switch (section.type) {
      case 'hero-carousel':
        return <HeroCarousel key={section.id} onNavigate={onNavigate} />;

      case 'new-arrivals':
        return <NewArrivalsCarousel key={section.id} />;

      case 'room-spaces':
        return <PerfectForEverySpace key={section.id} />;

      case 'newsletter':
        return <NewsletterSection key={section.id} />;

      case 'flash-offer':
        return homepageContent.flashOffer.enabled ? (
          <section key={section.id} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-[#121212] via-stone-900 to-[#1e1a14] p-8 sm:p-12 text-white border border-stone-800 shadow-2xl">
              <div className="absolute right-0 top-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-8 space-y-3 text-center lg:text-left">
                  <span className="text-[11px] font-bold tracking-widest text-[#E5A922] uppercase bg-white/10 px-3 py-1 rounded-full border border-white/10">
                    {homepageContent.flashOffer.tag}
                  </span>
                  <h3 className="font-serif font-bold text-2xl sm:text-3xl lg:text-4xl text-white">
                    {homepageContent.flashOffer.headline}
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-300 max-w-xl leading-relaxed">
                    {homepageContent.flashOffer.description}
                  </p>
                  <div className="text-xs font-semibold text-[#F5C542] pt-1">
                    ★ {homepageContent.flashOffer.discountText}
                  </div>
                </div>
                <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-center">
                  <a
                    href={getWhatsAppLink('Hello NumsWalls! I would like to claim the limited time offer for canvas printing.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white px-6 py-3.5 rounded-full font-bold text-xs sm:text-sm shadow-lg transition-all"
                  >
                    <MessageCircle className="w-5 h-5 fill-current" />
                    <span>{homepageContent.flashOffer.buttonText}</span>
                  </a>
                  <button
                    onClick={() => onNavigate('custom')}
                    className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-full font-bold text-xs transition-all border border-white/20"
                  >
                    <span>Upload Your Photo</span>
                  </button>
                </div>
              </div>
            </div>
          </section>
        ) : null;

      case 'categories':
        return (
          <section key={section.id} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12 gap-4">
              <div>
                <span className="text-xs uppercase font-bold tracking-widest text-[#B8860B]">
                  Curated Collections
                </span>
                <h2 className="font-serif font-bold text-2xl sm:text-4xl text-stone-900 mt-1">
                  Shop by Category
                </h2>
                <p className="text-xs sm:text-sm text-stone-500 mt-1">
                  Find the perfect aesthetic statement designed to elevate your living room, office, or bedroom.
                </p>
              </div>
              <button
                onClick={() => onNavigate('shop')}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-stone-900 hover:text-[#B8860B] transition-colors self-start md:self-auto group"
              >
                <span>View All Categories</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {categories.map((cat) => (
                <div
                  key={cat.id}
                  onClick={() => onNavigate('shop', { categoryId: cat.id })}
                  className="group relative rounded-2xl overflow-hidden bg-stone-900 aspect-[3/4] cursor-pointer shadow-md hover:shadow-2xl transition-all duration-300 border border-stone-200/40"
                >
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex flex-col justify-end">
                    <span className="text-[10px] uppercase tracking-widest text-[#E5A922] font-bold">
                      {cat.itemCount ? `${cat.itemCount} Designs` : 'Collection'}
                    </span>
                    <h3 className="font-serif font-bold text-white text-base sm:text-lg mt-0.5 leading-snug group-hover:text-[#F5C542] transition-colors">
                      {cat.name}
                    </h3>
                    <p className="text-[11px] text-stone-300 line-clamp-2 mt-1 hidden sm:block opacity-80">
                      {cat.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        );

      case 'featured-products':
        return (
          <section key={section.id} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12 gap-4">
              <div>
                <span className="text-xs uppercase font-bold tracking-widest text-[#B8860B]">
                  Handcrafted in Karachi
                </span>
                <h2 className="font-serif font-bold text-2xl sm:text-4xl text-stone-900 mt-1">
                  Trending Best Sellers
                </h2>
                <p className="text-xs sm:text-sm text-stone-500 mt-1">
                  Our most-loved canvas artworks, chosen by hundreds of homes and executive offices across Karachi.
                </p>
              </div>
              <button
                onClick={() => onNavigate('shop')}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-stone-900 hover:text-[#B8860B] transition-colors group"
              >
                <span>Browse Full Catalog</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product) => {
                const effectivePrice = product.salePrice || product.basePrice;
                return (
                  <div
                    key={product.id}
                    onClick={() => onSelectProduct(product)}
                    className="group bg-white rounded-2xl overflow-hidden border border-stone-200 hover:border-amber-300 hover:shadow-xl transition-all duration-300 flex flex-col justify-between cursor-pointer"
                  >
                    <div className="relative aspect-[4/5] bg-stone-950 overflow-hidden">
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        loading="lazy"
                      />
                      <div
                        className="absolute inset-0 pointer-events-none opacity-20 mix-blend-overlay"
                        style={{
                          backgroundImage: `radial-gradient(#000 1px, transparent 1px)`,
                          backgroundSize: '4px 4px',
                        }}
                      />
                      <div className="absolute top-3 left-3 flex flex-col gap-1 z-10">
                        {product.isBestSeller && (
                          <span className="bg-[#121212]/90 backdrop-blur-md text-[#F5C542] text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full shadow-xs">
                            Best Seller
                          </span>
                        )}
                      </div>
                      <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-md text-stone-900 text-[10px] font-semibold px-2.5 py-0.5 rounded-full shadow-xs border border-stone-200/60">
                        400 GSM Canvas
                      </div>
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                        <button
                          onClick={(e) => handleQuickWhatsAppOrder(product, e)}
                          className="bg-[#25D366] hover:bg-[#20bd5a] text-white p-3 rounded-full shadow-lg transition-transform hover:scale-110"
                          title="Quick Order on WhatsApp"
                        >
                          <MessageCircle className="w-5 h-5 fill-current" />
                        </button>
                      </div>
                    </div>
                    <div className="p-4 flex flex-col justify-between flex-1 space-y-3">
                      <div>
                        <span className="text-[10px] font-semibold text-[#B8860B] uppercase tracking-wider block">
                          {product.categoryName}
                        </span>
                        <h3 className="font-serif font-bold text-stone-900 text-sm sm:text-base line-clamp-1 group-hover:text-[#B8860B] transition-colors mt-0.5">
                          {product.name}
                        </h3>
                        <p className="text-xs text-stone-500 line-clamp-2 mt-1 leading-relaxed">
                          {product.shortDescription}
                        </p>
                      </div>
                      <div className="pt-2 border-t border-stone-100 flex items-center justify-between">
                        <div>
                          <span className="text-[10px] text-stone-400 block">From</span>
                          <div className="flex items-center gap-1.5">
                            <span className="font-serif font-bold text-stone-900 text-base">
                              Rs. {effectivePrice.toLocaleString()}
                            </span>
                            {product.salePrice && (
                              <span className="text-xs text-stone-400 line-through">
                                Rs. {product.basePrice.toLocaleString()}
                              </span>
                            )}
                          </div>
                        </div>
                        <span className="text-xs font-bold text-stone-900 group-hover:text-[#B8860B]">
                          Customize →
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        );

      case 'custom-canvas-cta':
        return (
          <section key={section.id} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative rounded-3xl overflow-hidden bg-[#FAF8F5] border border-stone-300/80 p-8 sm:p-14 shadow-sm">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
                  <span className="text-xs uppercase font-bold tracking-widest text-[#B8860B] bg-amber-50 px-3.5 py-1 rounded-full border border-amber-200/60">
                    {homepageContent.customSection.subheadline}
                  </span>
                  <h2 className="font-serif font-bold text-3xl sm:text-4xl lg:text-5xl text-stone-900 leading-tight">
                    {homepageContent.customSection.headline}
                  </h2>
                  <p className="text-xs sm:text-sm text-stone-600 max-w-xl leading-relaxed">
                    {homepageContent.customSection.description}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs text-stone-800">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#E5A922]" /> Wedding & Couple Portraits
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#E5A922]" /> Family & Baby Milestone Prints
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#E5A922]" /> Travel & Vacation Memories
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#E5A922]" /> Custom Islamic Calligraphy
                    </div>
                  </div>
                  <div className="pt-4 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
                    <button
                      id="spotlight-upload-photo-btn"
                      onClick={() => onNavigate('custom')}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#121212] hover:bg-stone-800 text-white px-7 py-4 rounded-full font-bold text-xs sm:text-sm shadow-lg transition-transform active:scale-95 cursor-pointer"
                    >
                      <UploadCloud className="w-4 h-4 text-[#E5A922]" />
                      <span>{homepageContent.customSection.buttonText}</span>
                    </button>
                    <a
                      href={getWhatsAppLink('Hello NumsWalls! I have a photo on my phone and would like to print it on 400 GSM canvas.')}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white px-6 py-4 rounded-full font-bold text-xs sm:text-sm shadow transition-transform"
                    >
                      <MessageCircle className="w-4 h-4 fill-current" />
                      <span>Send Photo on WhatsApp</span>
                    </a>
                  </div>
                </div>
                <div className="lg:col-span-5">
                  <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
                    <img
                      src={homepageContent.customSection.image}
                      alt="Custom Canvas"
                      className="w-full h-80 object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                      <div className="text-white">
                        <span className="text-[10px] uppercase font-bold tracking-widest text-[#E5A922]">
                          Zero Glass Reflection
                        </span>
                        <h4 className="font-serif font-bold text-lg">Pure Museum Texture</h4>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        );

      case 'karachi-quality':
        return (
          <section key={section.id} className="bg-stone-900 text-white py-16 sm:py-24 rounded-3xl max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto space-y-3 mb-14">
              <span className="text-xs uppercase font-bold tracking-widest text-[#E5A922] bg-white/10 px-4 py-1.5 rounded-full border border-white/10">
                {homepageContent.qualitySection.subheadline}
              </span>
              <h2 className="font-serif font-bold text-3xl sm:text-4xl lg:text-5xl text-white">
                {homepageContent.qualitySection.headline}
              </h2>
              <p className="text-xs sm:text-sm text-stone-400 leading-relaxed">
                {homepageContent.qualitySection.description}
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {homepageContent.qualitySection.points.map((pt, idx) => (
                <div
                  key={idx}
                  className="bg-stone-800/60 hover:bg-stone-800 p-6 rounded-2xl border border-stone-700/60 transition-all space-y-2.5 group"
                >
                  <div className="w-10 h-10 rounded-full bg-amber-500/10 text-[#E5A922] flex items-center justify-center border border-amber-500/20 group-hover:scale-110 transition-transform">
                    <Award className="w-5 h-5" />
                  </div>
                  <h4 className="font-serif font-bold text-white text-base">
                    {pt.title}
                  </h4>
                  <p className="text-xs text-stone-400 leading-relaxed">
                    {pt.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>
        );

      case 'wall-gallery':
        return (
          <section key={section.id} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
              <div>
                <span className="text-xs uppercase font-bold tracking-widest text-[#B8860B]">
                  Real Karachi Homes Gallery
                </span>
                <h2 className="font-serif font-bold text-2xl sm:text-4xl text-stone-900 mt-1">
                  How NumsWalls Looks in Real Homes
                </h2>
                <p className="text-xs sm:text-sm text-stone-500 mt-1">
                  Customer submissions from Clifton, DHA, Gulshan-e-Iqbal, and PECHS Karachi.
                </p>
              </div>
              <div className="flex items-center gap-1.5 overflow-x-auto pb-2">
                {roomsList.map((room) => (
                  <button
                    key={room}
                    onClick={() => setSelectedRoomFilter(room)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                      selectedRoomFilter === room
                        ? 'bg-[#121212] text-white'
                        : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                    }`}
                  >
                    {room}
                  </button>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredGallery.map((item) => (
                <div
                  key={item.id}
                  className="group relative rounded-2xl overflow-hidden bg-stone-900 aspect-[4/3] shadow-md border border-stone-200/60 cursor-pointer"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-5 text-white">
                    <span className="text-[10px] uppercase tracking-widest text-[#E5A922] font-bold">
                      {item.roomType} • {item.sizeName}
                    </span>
                    <h4 className="font-serif font-bold text-base mt-0.5">{item.title}</h4>
                  </div>
                </div>
              ))}
            </div>
          </section>
        );

      case 'testimonials':
        return (
          <section key={section.id} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
              <span className="text-xs uppercase font-bold tracking-widest text-[#B8860B]">
                Verified Customer Feedback
              </span>
              <h2 className="font-serif font-bold text-2xl sm:text-4xl text-stone-900">
                What Karachi Customers Say
              </h2>
              <div className="flex items-center justify-center gap-1 text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
                <span className="text-xs text-stone-600 font-bold ml-1.5">
                  4.9/5 Average Rating across Karachi
                </span>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {testimonials.map((t) => (
                <div
                  key={t.id}
                  className="bg-white p-6 rounded-2xl border border-stone-200 shadow-xs flex flex-col justify-between space-y-4 hover:border-amber-300 transition-all"
                >
                  <div className="space-y-3">
                    <div className="flex items-center text-amber-400 gap-0.5">
                      {[...Array(t.rating)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                    <p className="text-xs text-stone-700 italic leading-relaxed">
                      "{t.review}"
                    </p>
                  </div>
                  <div className="pt-3 border-t border-stone-100">
                    <h5 className="font-bold text-xs text-stone-900">{t.name}</h5>
                    <p className="text-[11px] text-stone-400">{t.location}</p>
                    {t.canvasPurchased && (
                      <span className="text-[10px] text-[#B8860B] font-semibold block mt-1">
                        {t.canvasPurchased}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        );

      case 'faq':
        return (
          <section key={section.id} className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-3 mb-10">
              <span className="text-xs uppercase font-bold tracking-widest text-[#B8860B]">
                Have Questions?
              </span>
              <h2 className="font-serif font-bold text-2xl sm:text-4xl text-stone-900">
                Frequently Asked Questions
              </h2>
              <p className="text-xs sm:text-sm text-stone-500">
                Everything you need to know about our 400 GSM canvas, wooden mounting & Karachi delivery.
              </p>
            </div>
            <div className="space-y-3">
              {faqs.map((faq) => {
                const isOpen = activeFaq === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="bg-white rounded-2xl border border-stone-200 overflow-hidden transition-all shadow-xs"
                  >
                    <button
                      onClick={() => setActiveFaq(isOpen ? null : faq.id)}
                      className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                    >
                      <span className="font-serif font-bold text-sm sm:text-base text-stone-900">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-stone-400 transition-transform duration-200 shrink-0 ${
                          isOpen ? 'rotate-180 text-[#B8860B]' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 text-xs sm:text-sm text-stone-600 leading-relaxed border-t border-stone-100 pt-3 animate-in fade-in">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        );

      default:
        return null;
    }
  };

  return (
    <div className="space-y-16 sm:space-y-24 pb-16">
      {sortedSections.map((sec) => renderSection(sec))}

      {/* Final Bottom Order Callout */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#121212] text-white rounded-3xl p-8 sm:p-14 text-center space-y-6 relative overflow-hidden shadow-2xl">
          <div className="max-w-2xl mx-auto space-y-3">
            <span className="text-xs uppercase font-bold tracking-widest text-[#E5A922]">
              Ready to Upgrade Your Living Space?
            </span>
            <h2 className="font-serif font-bold text-3xl sm:text-4xl lg:text-5xl text-white leading-tight">
              Order Your Canvas Print Today
            </h2>
            <p className="text-xs sm:text-sm text-stone-400">
              Handcrafted in Karachi. Delivered ready to hang. Free Karachi delivery on orders over Rs. 5,000.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <button
              onClick={() => onNavigate('shop')}
              className="w-full sm:w-auto bg-white hover:bg-stone-100 text-stone-950 px-8 py-4 rounded-full font-bold text-xs sm:text-sm shadow transition-all hover:scale-105 cursor-pointer"
            >
              Explore All Canvas Art
            </button>

            <a
              href={getWhatsAppLink('Hello NumsWalls! I want to consult regarding canvas sizes for my living room wall.')}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white px-8 py-4 rounded-full font-bold text-xs sm:text-sm shadow transition-all"
            >
              <MessageCircle className="w-5 h-5 fill-current" />
              <span>Consult on WhatsApp: {siteSettings.formattedPhone}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

