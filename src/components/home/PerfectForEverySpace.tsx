import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { RoomSpace } from '../../types';
import {
  Sparkles,
  Maximize2,
  ChevronRight,
  ArrowRight,
  Eye,
  X,
  Compass,
  CheckCircle2,
  Layers,
  ShoppingBag,
} from 'lucide-react';

export const PerfectForEverySpace: React.FC = () => {
  const { roomSpaces, setCurrentView, products } = useStore();
  const activeSpaces = (roomSpaces || []).filter((s) => s.isActive);
  const [selectedSpaceId, setSelectedSpaceId] = useState<string>(
    activeSpaces[0]?.id || ''
  );
  const [activeGalleryModal, setActiveGalleryModal] = useState<RoomSpace | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);

  if (activeSpaces.length === 0) return null;

  const currentSpace =
    activeSpaces.find((s) => s.id === selectedSpaceId) || activeSpaces[0];

  // Find some matching products for this space
  const matchingProducts = products.filter((p) => {
    if (currentSpace.featuredCategorySlug) {
      return p.categorySlug === currentSpace.featuredCategorySlug;
    }
    return p.isFeatured || p.isBestSeller;
  }).slice(0, 3);

  const openGalleryModal = (space: RoomSpace, initialIndex: number = 0) => {
    setActiveGalleryModal(space);
    setActiveImageIndex(initialIndex);
  };

  return (
    <section id="perfect-for-every-space" className="py-16 md:py-24 bg-gradient-to-b from-stone-900 via-stone-950 to-stone-900 text-stone-100 relative overflow-hidden">
      {/* Subtle architectural background accents */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#d97706_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-amber-500/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            Tailored Interior Visualizer
          </div>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-white tracking-tight leading-tight">
            Perfect for Every Space
          </h2>
          <p className="mt-4 text-base md:text-lg text-stone-300">
            From majestic living room feature walls to executive boardrooms and serene bedrooms—discover how our 400 GSM luxury canvases transform Karachi homes and workspaces.
          </p>
        </div>

        {/* Room Category Tabs */}
        <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar">
          {activeSpaces.map((space) => {
            const isSelected = space.id === (currentSpace?.id || '');
            return (
              <button
                key={space.id}
                id={`room-tab-${space.slug}`}
                onClick={() => setSelectedSpaceId(space.id)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-all flex items-center gap-2 cursor-pointer ${
                  isSelected
                    ? 'bg-amber-500 text-stone-950 font-bold shadow-lg shadow-amber-500/25 scale-105'
                    : 'bg-stone-800/80 text-stone-300 hover:bg-stone-700/80 hover:text-white border border-stone-700/60'
                }`}
              >
                <span>{space.name}</span>
                {space.badge && (
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded-full font-semibold uppercase tracking-wider ${
                      isSelected
                        ? 'bg-stone-950/30 text-stone-950'
                        : 'bg-amber-500/20 text-amber-300'
                    }`}
                  >
                    {space.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Main Display Grid */}
        {currentSpace && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left/Main Showcase Card (7 cols) */}
            <div className="lg:col-span-7 bg-stone-900/90 rounded-2xl border border-stone-800 p-5 md:p-7 shadow-2xl flex flex-col justify-between backdrop-blur-sm">
              <div>
                {/* Image Container with Hover Zoom & Click to View More */}
                <div className="relative aspect-[16/10] rounded-xl overflow-hidden group bg-stone-950 border border-stone-800 mb-6 cursor-pointer shadow-inner"
                  onClick={() => openGalleryModal(currentSpace, 0)}
                >
                  <img
                    src={currentSpace.coverImage}
                    alt={currentSpace.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-black/20 group-hover:opacity-90 transition-opacity" />

                  {/* Top Badge */}
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="px-3 py-1 bg-black/70 backdrop-blur-md border border-stone-700/80 text-amber-300 text-xs font-semibold rounded-md flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5 text-amber-400" />
                      {currentSpace.name}
                    </span>
                  </div>

                  {/* Click to View More Overlay Button */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <button
                      id={`btn-view-gallery-${currentSpace.slug}`}
                      className="px-5 py-2.5 rounded-full bg-amber-500 text-stone-950 font-bold text-sm shadow-xl flex items-center gap-2 transform translate-y-2 group-hover:translate-y-0 transition-transform"
                    >
                      <Eye className="w-4 h-4" />
                      Click to View All {currentSpace.galleryImages?.length || 1} Room Angles
                    </button>
                  </div>

                  {/* Bottom Image Subtitle */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-stone-300">
                    <span>Dimension Guide: {currentSpace.recommendedSize || '24 × 36 inch'}</span>
                    <span className="text-amber-400 flex items-center gap-1">
                      <Maximize2 className="w-3.5 h-3.5" /> Fullscreen Gallery
                    </span>
                  </div>
                </div>

                {/* Space Description */}
                <h3 className="text-2xl font-serif font-bold text-white mb-2 flex items-center gap-3">
                  <span>{currentSpace.name}</span>
                </h3>
                <p className="text-stone-300 text-sm leading-relaxed mb-6">
                  {currentSpace.description}
                </p>

                {/* Wall Guide & Curated Tips */}
                <div className="p-4 rounded-xl bg-amber-950/20 border border-amber-500/20 text-amber-200 text-xs leading-relaxed space-y-2">
                  <div className="flex items-center gap-2 font-semibold text-amber-400">
                    <Compass className="w-4 h-4" />
                    Karachi Interior Designer Wall Tip:
                  </div>
                  <p className="text-stone-300">
                    {currentSpace.wallGuideTip ||
                      'Mount canvas at eye-level (58–60 inches from the floor to center of canvas). Ensure balanced side clearance.'}
                  </p>
                </div>
              </div>

              {/* Gallery Thumbnails row */}
              {currentSpace.galleryImages && currentSpace.galleryImages.length > 1 && (
                <div className="mt-6 pt-4 border-t border-stone-800">
                  <div className="text-xs font-semibold text-stone-400 uppercase tracking-wider mb-2 flex items-center justify-between">
                    <span>Explore More Mockups & Angles ({currentSpace.galleryImages.length})</span>
                    <span className="text-amber-400 text-[11px] cursor-pointer hover:underline" onClick={() => openGalleryModal(currentSpace, 0)}>
                      View All
                    </span>
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    {currentSpace.galleryImages.map((img, idx) => (
                      <div
                        key={idx}
                        onClick={() => openGalleryModal(currentSpace, idx)}
                        className="aspect-[4/3] rounded-lg overflow-hidden border border-stone-800 hover:border-amber-500 cursor-pointer relative group transition-colors"
                      >
                        <img src={img} alt={`Angle ${idx + 1}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                        <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors" />
                        <span className="absolute bottom-1 right-1 bg-black/80 text-[9px] px-1.5 py-0.5 rounded text-white">
                          #{idx + 1}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right Curated Artworks for this Room (5 cols) */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-4">
              <div className="bg-stone-900/90 rounded-2xl border border-stone-800 p-5 md:p-6 shadow-2xl backdrop-blur-sm">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <span className="text-amber-400 text-xs font-semibold uppercase tracking-wider">
                      Recommended For This Space
                    </span>
                    <h4 className="text-lg font-serif font-bold text-white mt-0.5">
                      Curated Artworks
                    </h4>
                  </div>
                  <button
                    id={`btn-shop-space-${currentSpace.slug}`}
                    onClick={() => setCurrentView('shop')}
                    className="text-xs text-amber-400 hover:text-amber-300 font-semibold flex items-center gap-1 cursor-pointer transition-colors"
                  >
                    View All <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="space-y-3">
                  {matchingProducts.map((prod) => (
                    <div
                      key={prod.id}
                      onClick={() => setCurrentView('shop')}
                      className="flex items-center gap-3 p-2.5 rounded-xl bg-stone-950/60 border border-stone-800/80 hover:border-amber-500/50 hover:bg-stone-800/40 transition-all cursor-pointer group"
                    >
                      <div className="w-16 h-16 rounded-lg overflow-hidden shrink-0 bg-stone-900 border border-stone-800">
                        <img
                          src={prod.images[0]}
                          alt={prod.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h5 className="text-sm font-semibold text-stone-200 group-hover:text-amber-300 truncate">
                          {prod.name}
                        </h5>
                        <p className="text-xs text-stone-400 truncate">
                          {prod.category} • 400 GSM Canvas
                        </p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-amber-400 font-bold text-xs">
                            Rs. {prod.salePrice ? prod.salePrice.toLocaleString() : prod.basePrice.toLocaleString()}
                          </span>
                          {prod.salePrice && (
                            <span className="text-stone-500 line-through text-[11px]">
                              Rs. {prod.basePrice.toLocaleString()}
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="shrink-0 text-stone-500 group-hover:text-amber-400 transition-colors pr-1">
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Specs Highlight Box */}
              <div className="bg-gradient-to-br from-stone-900 to-stone-950 rounded-2xl border border-amber-500/30 p-5 shadow-xl">
                <h4 className="text-sm font-serif font-bold text-amber-300 mb-3 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400" />
                  NumsWalls Karachi Quality Guarantee
                </h4>
                <ul className="text-xs text-stone-300 space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="text-amber-400 font-bold">•</span>
                    <span><strong>100% Anti-Glare & Waterproof:</strong> Ideal for Karachi coastal climate & high-humidity conditions.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-amber-400 font-bold">•</span>
                    <span><strong>Ready to Hang:</strong> Solid pine inner stretcher bars with pre-installed heavy-duty hanging hardware.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-amber-400 font-bold">•</span>
                    <span><strong>Free Doorstep COD:</strong> Inspect your canvas upon delivery anywhere in Karachi before paying.</span>
                  </li>
                </ul>

                <div className="mt-4 pt-3 border-t border-stone-800/80 flex items-center justify-between">
                  <button
                    id="btn-custom-space-order"
                    onClick={() => setCurrentView('custom')}
                    className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs shadow-lg transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    Upload Custom Photo for {currentSpace.name}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Fullscreen Multi-Image Modal */}
      {activeGalleryModal && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
          <div className="relative w-full max-w-5xl bg-stone-900 rounded-2xl border border-stone-700 overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-stone-800 bg-stone-950/80">
              <div>
                <h3 className="text-lg font-serif font-bold text-white">
                  {activeGalleryModal.name} — Room Mockup Gallery
                </h3>
                <p className="text-xs text-stone-400">
                  Image {activeImageIndex + 1} of {activeGalleryModal.galleryImages?.length || 1} • {activeGalleryModal.recommendedSize}
                </p>
              </div>
              <button
                id="btn-close-room-modal"
                onClick={() => setActiveGalleryModal(null)}
                className="p-2 rounded-full bg-stone-800 text-stone-300 hover:text-white hover:bg-stone-700 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Active Image */}
            <div className="relative flex-1 bg-stone-950 flex items-center justify-center p-2 sm:p-6 overflow-hidden min-h-[300px]">
              <img
                src={activeGalleryModal.galleryImages?.[activeImageIndex] || activeGalleryModal.coverImage}
                alt={`${activeGalleryModal.name} view ${activeImageIndex + 1}`}
                className="max-h-[60vh] max-w-full object-contain rounded-lg shadow-2xl"
              />
            </div>

            {/* Thumbnails & Wall Advice Footer */}
            <div className="p-4 bg-stone-950 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between gap-4">
              {/* Thumbnail Strip */}
              <div className="flex items-center gap-2 overflow-x-auto max-w-full pb-1">
                {activeGalleryModal.galleryImages?.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`w-16 h-12 rounded-md overflow-hidden border-2 transition-all shrink-0 cursor-pointer ${
                      activeImageIndex === idx
                        ? 'border-amber-400 scale-105 shadow-md'
                        : 'border-stone-800 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt={`Thumb ${idx}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <button
                  onClick={() => {
                    setActiveGalleryModal(null);
                    setCurrentView('shop');
                  }}
                  className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
                >
                  Shop Art for this Room
                </button>
                <button
                  onClick={() => setActiveGalleryModal(null)}
                  className="px-4 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-300 text-xs font-medium transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
