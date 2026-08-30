import React from 'react';
import { useStore } from '../../context/StoreContext';

interface LogoProps {
  variant?: 'light' | 'dark' | 'full';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showTagline?: boolean;
  className?: string;
  onClick?: () => void;
}

export const Logo: React.FC<LogoProps> = ({
  variant = 'dark',
  size = 'md',
  showTagline = true,
  className = '',
  onClick,
}) => {
  const { siteSettings } = useStore();

  const sizeMap = {
    sm: { circle: 32, text: 'text-lg', sub: 'text-[9px]', imgH: 'h-7' },
    md: { circle: 42, text: 'text-xl', sub: 'text-[10px]', imgH: 'h-9' },
    lg: { circle: 54, text: 'text-2xl', sub: 'text-xs', imgH: 'h-12' },
    xl: { circle: 72, text: 'text-3xl', sub: 'text-sm', imgH: 'h-16' },
  };

  const currentSize = sizeMap[size];
  const brand = siteSettings?.brandName || 'NumsWalls';
  const tag = siteSettings?.tagline || 'Premium Canvas Prints';
  const logoUrl = siteSettings?.logoUrl;
  const logoType = siteSettings?.logoType || 'both';

  // If user uploaded a full image logo and wants image-only
  if (logoUrl && logoType === 'image') {
    return (
      <div
        id="brand-image-logo"
        onClick={onClick}
        className={`inline-flex items-center cursor-pointer select-none group ${className}`}
      >
        <img
          src={logoUrl}
          alt={brand}
          className={`${currentSize.imgH} w-auto object-contain transition-transform duration-300 group-hover:scale-105`}
        />
      </div>
    );
  }

  return (
    <div
      id="numswalls-brand-logo"
      onClick={onClick}
      className={`inline-flex items-center gap-3 cursor-pointer select-none group ${className}`}
    >
      {/* Custom Uploaded Logo Image OR Exact NumsWalls Monogram Icon */}
      {logoUrl && (logoType === 'both' || logoType === 'image') ? (
        <div className="shrink-0 overflow-hidden rounded-xl">
          <img
            src={logoUrl}
            alt={brand}
            className={`${currentSize.imgH} w-auto object-contain rounded-lg shadow-xs transition-transform duration-300 group-hover:scale-105`}
          />
        </div>
      ) : (
        <div
          className="relative rounded-full flex items-center justify-center shrink-0 shadow-md transition-transform duration-300 group-hover:scale-105"
          style={{
            width: `${currentSize.circle}px`,
            height: `${currentSize.circle}px`,
            background: 'radial-gradient(circle at 35% 35%, #F5C542 0%, #E5A922 60%, #B8860B 100%)',
            boxShadow: '0 4px 12px rgba(229, 169, 34, 0.35)',
          }}
        >
          <svg
            viewBox="0 0 100 100"
            className="w-[82%] h-[82%] drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* White 'n' serif calligraphic letter */}
            <path
              d="M 18 42 C 18 26, 32 20, 48 27 C 56 31, 56 42, 56 65 L 56 78 C 56 80, 52 82, 48 78 C 44 74, 44 58, 44 46 C 44 38, 36 34, 28 40 C 22 45, 22 58, 22 75 L 22 78 C 22 81, 16 80, 16 75 L 16 44 C 16 41, 18 42, 18 42 Z"
              fill="#FFFFFF"
            />
            {/* Black 'w' interlocking calligraphic letter */}
            <path
              d="M 50 32 L 56 68 C 56 72, 60 74, 63 68 L 71 42 L 78 68 C 80 74, 84 72, 85 68 L 92 34 C 93 30, 88 28, 86 32 L 81 58 L 74 34 C 73 30, 68 30, 67 34 L 60 58 L 54 32 C 53 28, 48 29, 50 32 Z"
              fill="#121212"
            />
            <circle cx="28" cy="28" r="4" fill="#FFFFFF" fillOpacity="0.8" />
          </svg>
        </div>
      )}

      {/* Brand Typography */}
      <div className="flex flex-col leading-none">
        <span
          className={`font-display font-bold tracking-wider transition-colors duration-200 ${
            variant === 'light' ? 'text-white' : 'text-[#121212]'
          } ${currentSize.text}`}
        >
          {brand.toUpperCase()}
        </span>

        {showTagline && (
          <span
            className={`font-sans tracking-[0.2em] uppercase font-semibold mt-1 transition-colors duration-200 ${
              variant === 'light' ? 'text-stone-300' : 'text-stone-500'
            } ${currentSize.sub}`}
          >
            {tag}
          </span>
        )}
      </div>
    </div>
  );
};

