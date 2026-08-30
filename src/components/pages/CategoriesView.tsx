import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

interface CategoriesViewProps {
  onSelectCategory: (categoryId: string) => void;
  onCustomCanvasClick: () => void;
}

export const CategoriesView: React.FC<CategoriesViewProps> = ({
  onSelectCategory,
  onCustomCanvasClick,
}) => {
  const { categories } = useStore();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs uppercase font-bold tracking-widest text-[#B8860B]">
          Explore by Theme
        </span>
        <h1 className="font-serif font-bold text-3xl sm:text-5xl text-stone-900">
          Canvas Art Categories
        </h1>
        <p className="text-xs sm:text-sm text-stone-600">
          From sacred Islamic calligraphy and fluid gold marbling to Arabian horses and custom family portraits.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {categories.map((cat) => (
          <div
            key={cat.id}
            onClick={() => onSelectCategory(cat.id)}
            className="group bg-white rounded-3xl overflow-hidden border border-stone-200 hover:border-amber-300 hover:shadow-2xl transition-all duration-300 flex flex-col justify-between cursor-pointer"
          >
            <div className="aspect-[4/3] bg-stone-950 overflow-hidden relative">
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <span className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-md text-stone-900 text-xs font-bold px-3 py-1 rounded-full shadow">
                {cat.itemCount || 6} Curated Artworks
              </span>
            </div>

            <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="font-serif font-bold text-xl text-stone-900 group-hover:text-[#B8860B] transition-colors">
                  {cat.name}
                </h3>
                <p className="text-xs text-stone-500 mt-1 leading-relaxed">
                  {cat.description}
                </p>
              </div>

              <div className="pt-4 border-t border-stone-100 flex items-center justify-between text-xs font-bold text-[#121212] group-hover:text-[#B8860B]">
                <span>Explore Designs</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Custom Banner */}
      <div className="bg-[#FAF8F5] p-8 sm:p-12 rounded-3xl border border-stone-300/80 text-center space-y-4 max-w-3xl mx-auto">
        <Sparkles className="w-8 h-8 text-[#E5A922] mx-auto" />
        <h3 className="font-serif font-bold text-2xl text-stone-900">
          Looking for Something Truly Personal?
        </h3>
        <p className="text-xs sm:text-sm text-stone-600 max-w-lg mx-auto">
          Upload any private photo from your camera or phone to create a bespoke custom canvas with instant 3D room preview.
        </p>
        <button
          onClick={onCustomCanvasClick}
          className="bg-[#121212] hover:bg-stone-800 text-white px-7 py-3.5 rounded-full font-bold text-xs shadow"
        >
          Create Custom Canvas Print
        </button>
      </div>
    </div>
  );
};
