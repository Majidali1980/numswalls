import React, { useRef, useEffect, useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { Product } from '../../types';
import {
  Sparkles,
  ShoppingBag,
  ArrowRight,
  Eye,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Heart,
  Check,
} from 'lucide-react';

export const NewArrivalsCarousel: React.FC = () => {
  const { products, sizes, addToCart, openCart, setCurrentView, getWhatsAppLink } = useStore();
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({});
  const [quickAddedId, setQuickAddedId] = useState<string | null>(null);

  // Filter newest or featured products
  const newProducts = products.filter((p) => p.isNew || p.isFeatured || p.isBestSeller);
  const displayProducts = newProducts.length > 0 ? newProducts : products;

  // Auto scroll from left to right smoothly
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      if (!scrollRef.current) return;
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;

      if (scrollLeft + clientWidth >= scrollWidth - 10) {
        // Reset smoothly to the start
        scrollRef.current.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        scrollRef.current.scrollBy({ left: 320, behavior: 'smooth' });
      }
    }, 3500);

    return () => clearInterval(interval);
  }, [isPaused]);

  const handleManualScroll = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return;
    const offset = direction === 'left' ? -340 : 340;
    scrollRef.current.scrollBy({ left: offset, behavior: 'smooth' });
  };

  const handleSizeSelect = (productId: string, sizeId: string) => {
    setSelectedSizes((prev) => ({ ...prev, [productId]: sizeId }));
  };

  const handleQuickAdd = (product: Product) => {
    const sizeId = selectedSizes[product.id] || sizes[0]?.id || 'size-2';
    const sizeObj = sizes.find((s) => s.id === sizeId) || sizes[0];
    const unitPrice = sizeObj ? sizeObj.salePrice || sizeObj.price : product.salePrice || product.basePrice;

    addToCart({
      productId: product.id,
      productName: product.name,
      productImage: product.images[0],
      sizeId: sizeObj?.id || 'size-2',
      sizeName: sizeObj?.name || '12 × 18 inch',
      unitPrice,
      quantity: 1,
      isCustom: false,
    });

    setQuickAddedId(product.id);
    setTimeout(() => setQuickAddedId(null), 1800);
  };

  return (
    <section id="new-arrivals-carousel" className="py-16 md:py-20 bg-stone-950 text-white relative overflow-hidden border-y border-stone-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              Fresh from Karachi Workshop
            </div>
            <h2 className="text-2xl md:text-4xl font-serif font-bold text-white tracking-tight">
              New Arrivals & Fresh Artworks
            </h2>
            <p className="text-stone-400 text-sm md:text-base mt-1">
              Auto-scrolling collection of brand new museum-grade canvases handcrafted this week.
            </p>
          </div>

          {/* Controls: Play/Pause, Left, Right & View All */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              id="btn-pause-carousel"
              onClick={() => setIsPaused(!isPaused)}
              title={isPaused ? 'Resume Auto-Scroll' : 'Pause Auto-Scroll'}
              className={`p-2.5 rounded-full border transition-all cursor-pointer ${
                isPaused
                  ? 'bg-amber-500 text-stone-950 border-amber-400 font-bold'
                  : 'bg-stone-900 border-stone-700 text-stone-300 hover:text-white hover:bg-stone-800'
              }`}
            >
              {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
            </button>

            <button
              id="btn-scroll-left"
              onClick={() => handleManualScroll('left')}
              className="p-2.5 rounded-full bg-stone-900 border border-stone-700 text-stone-300 hover:text-white hover:bg-stone-800 transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              id="btn-scroll-right"
              onClick={() => handleManualScroll('right')}
              className="p-2.5 rounded-full bg-stone-900 border border-stone-700 text-stone-300 hover:text-white hover:bg-stone-800 transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            <button
              id="btn-view-all-new"
              onClick={() => setCurrentView('shop')}
              className="ml-2 px-4 py-2 rounded-full bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs shadow-md transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <span>Explore All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Horizontal Auto-Scrolling Track */}
        <div
          ref={scrollRef}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="flex gap-6 overflow-x-auto pb-6 scroll-smooth no-scrollbar select-none"
        >
          {displayProducts.map((product) => {
            const activeSizeId = selectedSizes[product.id] || sizes[0]?.id || 'size-2';
            const selectedSizeObj = sizes.find((s) => s.id === activeSizeId) || sizes[0];
            const currentPrice = selectedSizeObj
              ? selectedSizeObj.salePrice || selectedSizeObj.price
              : product.salePrice || product.basePrice;

            return (
              <div
                key={product.id}
                id={`new-arrival-card-${product.id}`}
                className="w-72 sm:w-80 shrink-0 bg-stone-900 rounded-2xl border border-stone-800 hover:border-amber-500/50 p-4 transition-all duration-300 shadow-lg hover:shadow-2xl hover:-translate-y-1 flex flex-col justify-between group"
              >
                <div>
                  {/* Image Container with Badge */}
                  <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-stone-950 mb-3.5">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />

                    {/* Floating Badges */}
                    <div className="absolute top-2.5 left-2.5 flex flex-col gap-1">
                      {product.isNew && (
                        <span className="px-2.5 py-0.5 rounded-md bg-amber-500 text-stone-950 text-[10px] font-extrabold uppercase tracking-wider shadow-md">
                          New
                        </span>
                      )}
                      {product.badge && (
                        <span className="px-2.5 py-0.5 rounded-md bg-black/75 backdrop-blur-sm text-amber-300 text-[10px] font-semibold">
                          {product.badge}
                        </span>
                      )}
                    </div>

                    {/* Quick View Button on Hover */}
                    <button
                      onClick={() => setCurrentView('shop')}
                      className="absolute inset-0 m-auto w-10 h-10 rounded-full bg-black/60 backdrop-blur-sm text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-amber-500 hover:text-stone-950 cursor-pointer shadow-lg"
                      title="View Details"
                    >
                      <Eye className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Category & Title */}
                  <div className="text-[11px] text-amber-400/90 font-medium uppercase tracking-wider mb-1">
                    {product.category}
                  </div>
                  <h3
                    onClick={() => setCurrentView('shop')}
                    className="text-base font-bold text-white line-clamp-1 hover:text-amber-400 cursor-pointer transition-colors"
                  >
                    {product.name}
                  </h3>

                  {/* Size Selector Pills */}
                  <div className="mt-3">
                    <div className="text-[10px] text-stone-400 mb-1 font-medium">Select Size:</div>
                    <div className="flex flex-wrap gap-1.5">
                      {sizes.slice(0, 3).map((sz) => (
                        <button
                          key={sz.id}
                          onClick={() => handleSizeSelect(product.id, sz.id)}
                          className={`text-[10px] px-2 py-1 rounded-md border transition-colors cursor-pointer ${
                            activeSizeId === sz.id
                              ? 'bg-amber-500/20 text-amber-300 border-amber-500 font-bold'
                              : 'bg-stone-950 text-stone-400 border-stone-800 hover:border-stone-700'
                          }`}
                        >
                          {sz.name}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Price & Action Button */}
                <div className="mt-4 pt-3 border-t border-stone-800/80 flex items-center justify-between gap-2">
                  <div>
                    <div className="text-xs text-stone-400">Total Price</div>
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-base font-bold text-amber-400">
                        Rs. {currentPrice.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  <button
                    id={`btn-quick-add-${product.id}`}
                    onClick={() => handleQuickAdd(product)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-md ${
                      quickAddedId === product.id
                        ? 'bg-emerald-500 text-white'
                        : 'bg-amber-500 hover:bg-amber-400 text-stone-950'
                    }`}
                  >
                    {quickAddedId === product.id ? (
                      <>
                        <Check className="w-3.5 h-3.5" /> Added
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-3.5 h-3.5" /> Add
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
