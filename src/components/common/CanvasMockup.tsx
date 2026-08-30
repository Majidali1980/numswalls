import React, { useState } from 'react';
import { Eye, Layers, Maximize2 } from 'lucide-react';

interface CanvasMockupProps {
  imageUrl: string;
  title?: string;
  sizeName?: string;
  aspectRatio?: 'square' | 'portrait' | 'landscape' | 'panoramic';
  showWallPreview?: boolean;
  className?: string;
  allowZoom?: boolean;
}

export const CanvasMockup: React.FC<CanvasMockupProps> = ({
  imageUrl,
  title = 'Canvas Artwork',
  sizeName,
  aspectRatio = 'portrait',
  showWallPreview = false,
  className = '',
  allowZoom = false,
}) => {
  const [wallTheme, setWallTheme] = useState<'cream' | 'charcoal' | 'brick' | 'gallery'>('cream');
  const [isZoomed, setIsZoomed] = useState(false);

  const aspectClasses = {
    square: 'aspect-square max-w-sm',
    portrait: 'aspect-[3/4] max-w-sm',
    landscape: 'aspect-[4/3] max-w-md',
    panoramic: 'aspect-[16/9] max-w-lg',
  };

  const wallBackgrounds = {
    cream: 'bg-[#F3EFEA] border-stone-200',
    charcoal: 'bg-[#222326] border-stone-800',
    brick: 'bg-[#E5DDCF] border-stone-300',
    gallery: 'bg-[#FAFAFA] border-stone-200',
  };

  return (
    <div className={`relative flex flex-col items-center ${className}`}>
      {/* Optional Wall Environment Container */}
      <div
        className={`w-full relative rounded-2xl overflow-hidden p-8 sm:p-12 flex flex-col items-center justify-center transition-colors duration-500 border ${
          showWallPreview ? wallBackgrounds[wallTheme] : 'bg-transparent border-transparent p-0 sm:p-0'
        }`}
        style={{ minHeight: showWallPreview ? '420px' : 'auto' }}
      >
        {/* Wall Switcher Bar */}
        {showWallPreview && (
          <div className="absolute top-4 right-4 z-20 flex items-center gap-1.5 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full shadow-sm border border-stone-200 text-xs">
            <span className="text-stone-500 flex items-center gap-1 mr-1">
              <Layers className="w-3.5 h-3.5" /> Wall:
            </span>
            <button
              id="wall-cream-btn"
              onClick={() => setWallTheme('cream')}
              className={`px-2 py-0.5 rounded-full transition-all ${
                wallTheme === 'cream' ? 'bg-[#121212] text-white font-medium' : 'text-stone-600 hover:bg-stone-100'
              }`}
            >
              Warm
            </button>
            <button
              id="wall-charcoal-btn"
              onClick={() => setWallTheme('charcoal')}
              className={`px-2 py-0.5 rounded-full transition-all ${
                wallTheme === 'charcoal' ? 'bg-[#121212] text-white font-medium' : 'text-stone-600 hover:bg-stone-100'
              }`}
            >
              Dark
            </button>
            <button
              id="wall-gallery-btn"
              onClick={() => setWallTheme('gallery')}
              className={`px-2 py-0.5 rounded-full transition-all ${
                wallTheme === 'gallery' ? 'bg-[#121212] text-white font-medium' : 'text-stone-600 hover:bg-stone-100'
              }`}
            >
              Gallery
            </button>
          </div>
        )}

        {/* 3D Borderless Wooden Mount Canvas */}
        <div
          className={`relative w-full ${aspectClasses[aspectRatio]} group transition-transform duration-500`}
        >
          {/* Deep Drop Shadow simulating real wall elevation */}
          <div
            className="absolute inset-0 rounded-sm"
            style={{
              boxShadow:
                wallTheme === 'charcoal'
                  ? '0 30px 60px -12px rgba(0, 0, 0, 0.85), 0 18px 36px -18px rgba(0, 0, 0, 0.95)'
                  : '0 28px 50px -10px rgba(0, 0, 0, 0.35), 0 10px 20px -5px rgba(0, 0, 0, 0.2)',
            }}
          />

          {/* 3D Wrapped Edge Illusion (1.5" wooden depth) */}
          <div className="relative w-full h-full rounded-sm overflow-hidden bg-stone-900 border border-black/10">
            {/* Main Canvas Surface */}
            <img
              src={imageUrl}
              alt={title}
              className="w-full h-full object-cover select-none transition-transform duration-700 group-hover:scale-[1.02]"
              loading="lazy"
            />

            {/* Subtle Canvas Fabric Grain Texture Overlay */}
            <div
              className="absolute inset-0 pointer-events-none opacity-30 mix-blend-overlay"
              style={{
                backgroundImage: `radial-gradient(#000 0.75px, transparent 0.75px)`,
                backgroundSize: '4px 4px',
              }}
            />

            {/* Realistic Light Sheen on 400 GSM Canvas Surface */}
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-black/10 via-transparent to-white/15" />

            {/* Inner Border Wrap Bevel */}
            <div className="absolute inset-0 pointer-events-none border border-white/20 shadow-inner" />

            {/* Hover Quick Zoom Trigger */}
            {allowZoom && (
              <button
                onClick={() => setIsZoomed(true)}
                className="absolute bottom-3 right-3 z-10 bg-black/60 hover:bg-black/80 text-white p-2 rounded-full backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity"
                title="View Full Resolution"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Size Tag Badge */}
          {sizeName && (
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-white/95 text-stone-900 text-[11px] font-semibold tracking-wider px-3 py-1 rounded-full shadow-md border border-stone-200/80 uppercase">
              {sizeName}
            </div>
          )}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {isZoomed && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setIsZoomed(false)}
        >
          <div className="relative max-w-4xl max-h-[90vh]">
            <img
              src={imageUrl}
              alt={title}
              className="max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl"
            />
            <button
              onClick={() => setIsZoomed(false)}
              className="absolute top-4 right-4 bg-white/20 text-white hover:bg-white/40 p-2 rounded-full backdrop-blur"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
