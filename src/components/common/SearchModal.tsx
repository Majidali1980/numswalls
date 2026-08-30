import React, { useState, useMemo } from 'react';
import { Search, X, ArrowRight, Sparkles } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { Product } from '../../types';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onSelectProduct,
}) => {
  const { products, categories } = useStore();
  const [query, setQuery] = useState('');

  const filteredProducts = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.categoryName?.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q)
    );
  }, [products, query]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-start justify-center p-4 sm:p-6 pt-16 sm:pt-24 animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-stone-200 overflow-hidden flex flex-col max-h-[80vh]">
        {/* Search Bar Input */}
        <div className="p-4 sm:p-5 border-b border-stone-100 flex items-center gap-3">
          <Search className="w-5 h-5 text-stone-400 shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Islamic calligraphy, horses, abstract gold, custom prints..."
            className="flex-1 text-sm sm:text-base outline-none text-stone-800 placeholder:text-stone-400"
            autoFocus
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="text-stone-400 hover:text-stone-600 p-1"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={onClose}
            className="text-xs font-semibold uppercase tracking-wider text-stone-500 hover:text-stone-900 px-2 py-1 rounded-md bg-stone-100"
          >
            Esc
          </button>
        </div>

        {/* Results / Suggestions */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-4">
          {!query.trim() ? (
            <div className="space-y-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-stone-400 mb-2 block">
                  Popular Categories
                </span>
                <div className="flex flex-wrap gap-2">
                  {categories.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => setQuery(c.name)}
                      className="text-xs bg-stone-100 hover:bg-stone-200 text-stone-700 px-3 py-1.5 rounded-full transition-colors"
                    >
                      {c.name}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-stone-400 mb-2 block">
                  Featured Recommendations
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {products.slice(0, 4).map((p) => (
                    <div
                      key={p.id}
                      onClick={() => {
                        onSelectProduct(p);
                        onClose();
                      }}
                      className="flex items-center gap-3 p-2 rounded-xl hover:bg-stone-50 cursor-pointer transition-colors border border-stone-100"
                    >
                      <img
                        src={p.images[0]}
                        alt={p.name}
                        className="w-12 h-12 rounded-lg object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <h5 className="text-xs font-semibold text-stone-800 truncate">
                          {p.name}
                        </h5>
                        <p className="text-[11px] text-[#D4AF37] font-medium">
                          From Rs. {p.salePrice || p.basePrice}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : filteredProducts.length > 0 ? (
            <div className="space-y-2">
              <div className="text-xs font-semibold text-stone-400 uppercase tracking-wider mb-2">
                Found {filteredProducts.length} canvas designs
              </div>
              {filteredProducts.map((prod) => (
                <div
                  key={prod.id}
                  onClick={() => {
                    onSelectProduct(prod);
                    onClose();
                  }}
                  className="flex items-center justify-between p-3 rounded-xl hover:bg-[#FAF8F5] border border-stone-100 cursor-pointer group transition-all"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={prod.images[0]}
                      alt={prod.name}
                      className="w-14 h-14 rounded-lg object-cover shadow-sm group-hover:scale-105 transition-transform"
                    />
                    <div className="min-w-0">
                      <h4 className="text-sm font-semibold text-stone-900 truncate group-hover:text-[#B8860B]">
                        {prod.name}
                      </h4>
                      <p className="text-xs text-stone-500 truncate">
                        {prod.categoryName} • 400 GSM Waterproof Canvas
                      </p>
                      <span className="text-xs font-bold text-[#121212] mt-0.5 inline-block">
                        Rs. {prod.salePrice ? prod.salePrice.toLocaleString() : prod.basePrice.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  <ArrowRight className="w-4 h-4 text-stone-400 group-hover:text-[#D4AF37] group-hover:translate-x-1 transition-all shrink-0 ml-2" />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 space-y-3">
              <div className="w-12 h-12 mx-auto rounded-full bg-amber-50 flex items-center justify-center text-[#E5A922]">
                <Sparkles className="w-6 h-6" />
              </div>
              <h4 className="font-serif font-bold text-stone-800 text-base">
                No matching canvas artworks found
              </h4>
              <p className="text-xs text-stone-500 max-w-xs mx-auto">
                Try searching for Islamic, horses, gold, abstract or upload your own custom photo.
              </p>
              <button
                onClick={() => setQuery('')}
                className="text-xs font-semibold text-[#D4AF37] hover:underline"
              >
                Clear search terms
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
