import React, { useState, useMemo } from 'react';
import {
  Search,
  Filter,
  ArrowUpDown,
  Sparkles,
  ShoppingBag,
  MessageCircle,
  Eye,
  CheckCircle2,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { Product } from '../../types';

interface ShopViewProps {
  initialCategoryId?: string;
  onSelectProduct: (product: Product) => void;
  onCustomCanvasClick: () => void;
}

export const ShopView: React.FC<ShopViewProps> = ({
  initialCategoryId,
  onSelectProduct,
  onCustomCanvasClick,
}) => {
  const {
    products,
    categories,
    sizes,
    addToCart,
    siteSettings,
    getWhatsAppLink,
    generateWhatsAppProductOrder,
  } = useStore();

  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategoryId || 'all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedSizeFilter, setSelectedSizeFilter] = useState<string>('all');
  const [priceFilter, setPriceFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high' | 'rating' | 'newest'>('featured');

  // Filtered & Sorted products
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      // Category filter
      if (selectedCategory !== 'all' && product.categoryId !== selectedCategory) {
        return false;
      }

      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesName = product.name.toLowerCase().includes(q);
        const matchesCat = product.categoryName?.toLowerCase().includes(q);
        const matchesDesc = product.shortDescription.toLowerCase().includes(q);
        if (!matchesName && !matchesCat && !matchesDesc) return false;
      }

      // Size filter
      if (selectedSizeFilter !== 'all') {
        if (!product.availableSizeIds.includes(selectedSizeFilter)) return false;
      }

      // Price filter
      const effectivePrice = product.salePrice || product.basePrice;
      if (priceFilter === 'under-3000' && effectivePrice >= 3000) return false;
      if (priceFilter === '3000-5000' && (effectivePrice < 3000 || effectivePrice > 5000)) return false;
      if (priceFilter === 'over-5000' && effectivePrice <= 5000) return false;

      return true;
    }).sort((a, b) => {
      const priceA = a.salePrice || a.basePrice;
      const priceB = b.salePrice || b.basePrice;

      if (sortBy === 'price-low') return priceA - priceB;
      if (sortBy === 'price-high') return priceB - priceA;
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'newest') return (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0);
      return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
    });
  }, [products, selectedCategory, searchQuery, selectedSizeFilter, priceFilter, sortBy]);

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

  const handleQuickAddToCart = (product: Product, e: React.MouseEvent) => {
    e.stopPropagation();
    const defaultSize = sizes[2] || sizes[0];
    addToCart({
      productId: product.id,
      productName: product.name,
      productImage: product.images[0],
      sizeId: defaultSize.id,
      sizeName: defaultSize.name,
      price: product.salePrice || product.basePrice,
      quantity: 1,
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 border-b border-stone-200 gap-4">
        <div>
          <span className="text-xs uppercase font-bold tracking-widest text-[#B8860B]">
            NumsWalls Gallery
          </span>
          <h1 className="font-serif font-bold text-3xl sm:text-4xl text-stone-900 mt-1">
            Premium Canvas Prints Collection
          </h1>
          <p className="text-xs sm:text-sm text-stone-500 mt-1">
            Hand-crafted in Karachi on 400 GSM waterproof canvas with borderless kiln-dried wooden mounting.
          </p>
        </div>

        {/* Custom Canvas Banner CTA */}
        <button
          onClick={onCustomCanvasClick}
          className="inline-flex items-center gap-2 bg-[#121212] hover:bg-stone-800 text-white px-5 py-3 rounded-full text-xs font-bold transition-all shadow-md active:scale-95 shrink-0"
        >
          <Sparkles className="w-4 h-4 text-[#E5A922]" />
          <span>Upload Custom Photo</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="py-6 space-y-4">
        {/* Category Pills Slider */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
              selectedCategory === 'all'
                ? 'bg-[#121212] text-white shadow-sm'
                : 'bg-white text-stone-700 hover:bg-stone-100 border border-stone-200'
            }`}
          >
            All Canvas Designs ({products.length})
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                selectedCategory === cat.id
                  ? 'bg-[#121212] text-white shadow-sm'
                  : 'bg-white text-stone-700 hover:bg-stone-100 border border-stone-200'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Secondary Controls: Search, Size, Price, Sort */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {/* Search Input */}
          <div className="relative">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by title, style, verse..."
              className="w-full bg-white border border-stone-200 rounded-xl pl-9 pr-4 py-2.5 text-xs text-stone-800 outline-none focus:border-[#E5A922] transition-colors"
            />
          </div>

          {/* Size Filter */}
          <select
            value={selectedSizeFilter}
            onChange={(e) => setSelectedSizeFilter(e.target.value)}
            className="bg-white border border-stone-200 rounded-xl px-3.5 py-2.5 text-xs text-stone-700 outline-none focus:border-[#E5A922] cursor-pointer"
          >
            <option value="all">All Sizes</option>
            {sizes.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>

          {/* Price Range */}
          <select
            value={priceFilter}
            onChange={(e) => setPriceFilter(e.target.value)}
            className="bg-white border border-stone-200 rounded-xl px-3.5 py-2.5 text-xs text-stone-700 outline-none focus:border-[#E5A922] cursor-pointer"
          >
            <option value="all">All Price Ranges</option>
            <option value="under-3000">Under Rs. 3,000</option>
            <option value="3000-5000">Rs. 3,000 – Rs. 5,000</option>
            <option value="over-5000">Above Rs. 5,000</option>
          </select>

          {/* Sort By */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="bg-white border border-stone-200 rounded-xl px-3.5 py-2.5 text-xs text-stone-700 outline-none focus:border-[#E5A922] cursor-pointer"
          >
            <option value="featured">Featured First</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
            <option value="newest">New Arrivals</option>
          </select>
        </div>
      </div>

      {/* Results Header Count */}
      <div className="flex items-center justify-between py-2 text-xs text-stone-500">
        <span>Showing {filteredProducts.length} premium canvas prints</span>
        {(searchQuery || selectedCategory !== 'all' || selectedSizeFilter !== 'all' || priceFilter !== 'all') && (
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('all');
              setSelectedSizeFilter('all');
              setPriceFilter('all');
            }}
            className="text-[#D4AF37] font-semibold hover:underline"
          >
            Reset all filters
          </button>
        )}
      </div>

      {/* Products Grid */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl border border-stone-200 space-y-4">
          <div className="w-14 h-14 rounded-full bg-amber-50 flex items-center justify-center text-[#E5A922] mx-auto">
            <Search className="w-6 h-6" />
          </div>
          <h3 className="font-serif font-bold text-stone-900 text-lg">No matching canvas prints</h3>
          <p className="text-xs text-stone-500 max-w-sm mx-auto">
            Try adjusting your search terms or filters. You can also upload your own photograph for custom canvas printing.
          </p>
          <button
            onClick={onCustomCanvasClick}
            className="bg-[#121212] text-white text-xs font-bold px-6 py-3 rounded-full shadow"
          >
            Create Custom Canvas
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pt-4">
          {filteredProducts.map((product) => {
            const effectivePrice = product.salePrice || product.basePrice;
            return (
              <div
                key={product.id}
                onClick={() => onSelectProduct(product)}
                className="group bg-white rounded-2xl overflow-hidden border border-stone-200/90 hover:border-amber-300 hover:shadow-xl transition-all duration-300 flex flex-col justify-between cursor-pointer"
              >
                {/* Image Container with 3D Canvas feel */}
                <div className="relative aspect-[4/5] bg-stone-950 overflow-hidden">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />

                  {/* Subtle 400 GSM Canvas texture grain */}
                  <div
                    className="absolute inset-0 pointer-events-none opacity-20 mix-blend-overlay"
                    style={{
                      backgroundImage: `radial-gradient(#000 1px, transparent 1px)`,
                      backgroundSize: '4px 4px',
                    }}
                  />

                  {/* Badges */}
                  <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
                    {product.isBestSeller && (
                      <span className="bg-[#121212]/90 backdrop-blur-md text-[#F5C542] text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-xs">
                        Best Seller
                      </span>
                    )}
                    {product.isNewArrival && (
                      <span className="bg-amber-500 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-xs">
                        New Arrival
                      </span>
                    )}
                  </div>

                  {/* Material Pill */}
                  <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-md text-stone-900 text-[10px] font-semibold px-2.5 py-1 rounded-full shadow-xs border border-stone-200/60">
                    400 GSM Waterproof
                  </div>

                  {/* Quick Action Overlay On Hover */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 p-4">
                    <button
                      onClick={(e) => handleQuickWhatsAppOrder(product, e)}
                      className="bg-[#25D366] hover:bg-[#20bd5a] text-white p-3 rounded-full shadow-lg transition-transform hover:scale-110"
                      title="Quick Order on WhatsApp"
                    >
                      <MessageCircle className="w-5 h-5 fill-current" />
                    </button>
                    <button
                      onClick={(e) => handleQuickAddToCart(product, e)}
                      className="bg-white hover:bg-stone-100 text-stone-900 p-3 rounded-full shadow-lg transition-transform hover:scale-110"
                      title="Quick Add to Cart"
                    >
                      <ShoppingBag className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                {/* Details */}
                <div className="p-4 flex flex-col justify-between flex-1 space-y-3">
                  <div>
                    <span className="text-[11px] font-semibold text-[#B8860B] uppercase tracking-wider block">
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
                      <span className="text-[10px] text-stone-400 block">Starting From</span>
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

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectProduct(product);
                      }}
                      className="text-xs font-bold text-[#121212] group-hover:text-[#B8860B] hover:underline"
                    >
                      View Options →
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
