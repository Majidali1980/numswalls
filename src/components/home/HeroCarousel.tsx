import React, { useState, useEffect, useRef } from 'react';
import {
  Sparkles,
  ArrowRight,
  UploadCloud,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  CheckCircle2,
  ShieldCheck,
  Star,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { HeroSlide } from '../../types';
import { CanvasMockup } from '../common/CanvasMockup';

interface HeroCarouselProps {
  onNavigate: (view: string, extraData?: any) => void;
}

export const HeroCarousel: React.FC<HeroCarouselProps> = ({ onNavigate }) => {
  const { homepageContent, heroSlides } = useStore();
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const timerRef = useRef<any>(null);

  const rawSlides = (heroSlides && heroSlides.length > 0)
    ? heroSlides
    : (homepageContent.heroSlides && homepageContent.heroSlides.length > 0 ? homepageContent.heroSlides : []);

  const slides: HeroSlide[] = rawSlides.length > 0
    ? rawSlides.filter((s) => s.isActive)
    : [
        {
          id: 'slide-default',
          badge: homepageContent.hero.badge,
          headline: homepageContent.hero.headline,
          subheadline: homepageContent.hero.subheadline,
          supportingText: homepageContent.hero.supportingText,
          primaryCtaText: homepageContent.hero.primaryCtaText,
          primaryCtaLink: 'shop',
          secondaryCtaText: homepageContent.hero.secondaryCtaText,
          secondaryCtaLink: 'custom',
          backgroundImage:
            'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1920&q=80',
          mockupImage:
            'https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?auto=format&fit=crop&w=1200&q=80',
          theme: 'dark',
          isActive: true,
        },
      ];

  const autoScroll = homepageContent.heroAutoScroll !== false;
  const intervalSeconds = (homepageContent.heroInterval || 5) * 1000;

  // Auto scroll timer effect
  useEffect(() => {
    if (!autoScroll || isPaused || slides.length <= 1) return;

    timerRef.current = setInterval(() => {
      setCurrentSlideIndex((prev) => (prev + 1) % slides.length);
    }, intervalSeconds);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [autoScroll, isPaused, slides.length, intervalSeconds, currentSlideIndex]);

  const handlePrev = () => {
    setCurrentSlideIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentSlideIndex((prev) => (prev + 1) % slides.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!touchStart) return;
    const currentTouch = e.targetTouches[0].clientX;
    const diff = touchStart - currentTouch;

    if (diff > 50) {
      handleNext();
      setTouchStart(null);
    } else if (diff < -50) {
      handlePrev();
      setTouchStart(null);
    }
  };

  const currentSlide = slides[currentSlideIndex] || slides[0];

  return (
    <section
      id="hero-width-to-width-carousel"
      className="relative w-full overflow-hidden bg-stone-950 text-white min-h-[580px] sm:min-h-[640px] lg:min-h-[700px] flex items-center justify-center select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
    >
      {/* Background Images with Fade Transitions */}
      {slides.map((slide, idx) => {
        const isCurrent = idx === currentSlideIndex;
        return (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              isCurrent ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
            }`}
          >
            {/* Slide Background Image */}
            <img
              src={slide.backgroundImage}
              alt={slide.headline}
              className="w-full h-full object-cover object-center scale-105 transition-transform duration-[7000ms] ease-out"
              style={{
                transform: isCurrent ? 'scale(1)' : 'scale(1.08)',
              }}
            />

            {/* Dark & Gold Ambient Gradient Overlays for High Contrast Readability */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/40 sm:to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-black/50" />
            <div className="absolute right-0 top-0 w-96 h-96 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />
          </div>
        );
      })}

      {/* Main Slide Content Container */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Text & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-2 bg-black/60 backdrop-blur-md text-[#F5C542] text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full border border-amber-500/40 shadow-lg animate-pulse">
              <Sparkles className="w-3.5 h-3.5 text-[#E5A922]" />
              <span>{currentSlide.badge || 'Karachi Premier Canvas Studio'}</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-serif font-bold text-3xl sm:text-5xl lg:text-6xl text-white leading-[1.12] tracking-tight drop-shadow-md">
              {currentSlide.headline.split(' ').map((word, i) => {
                // Highlight words if wanted or render gold text
                if (i >= currentSlide.headline.split(' ').length - 2) {
                  return (
                    <span key={i} className="text-[#F5C542]">
                      {word}{' '}
                    </span>
                  );
                }
                return word + ' ';
              })}
            </h1>

            {/* Subheadline */}
            <p className="text-base sm:text-xl font-medium text-stone-200 leading-snug drop-shadow-xs max-w-xl mx-auto lg:mx-0">
              {currentSlide.subheadline}
            </p>

            {/* Supporting Text */}
            <p className="text-xs sm:text-sm text-stone-300 max-w-lg mx-auto lg:mx-0 leading-relaxed font-normal">
              {currentSlide.supportingText}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-2">
              <button
                id="hero-carousel-primary-cta"
                onClick={() => onNavigate(currentSlide.primaryCtaLink || 'shop')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#E5A922] hover:bg-[#d49915] text-stone-950 px-8 py-4 rounded-full font-bold text-xs sm:text-sm shadow-xl transition-all hover:scale-105 active:scale-95 cursor-pointer"
              >
                <span>{currentSlide.primaryCtaText || 'Shop Canvas Prints'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                id="hero-carousel-secondary-cta"
                onClick={() => onNavigate(currentSlide.secondaryCtaLink || 'custom')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-black/60 hover:bg-black/80 text-[#F5C542] border border-amber-500/50 backdrop-blur-md px-8 py-4 rounded-full font-bold text-xs sm:text-sm shadow-md transition-all hover:scale-105 cursor-pointer"
              >
                <UploadCloud className="w-4 h-4 text-[#F5C542]" />
                <span>{currentSlide.secondaryCtaText || 'Upload Custom Photo'}</span>
              </button>
            </div>

            {/* Karachi Trust Points Grid */}
            <div className="pt-6 border-t border-white/15 grid grid-cols-2 gap-3 text-left max-w-lg mx-auto lg:mx-0">
              <div className="flex items-center gap-2 text-xs font-semibold text-stone-300">
                <CheckCircle2 className="w-4 h-4 text-[#E5A922] shrink-0" />
                <span>400 GSM Heavy Canvas</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-stone-300">
                <CheckCircle2 className="w-4 h-4 text-[#E5A922] shrink-0" />
                <span>Fade-Proof Pigment Ink</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-stone-300">
                <CheckCircle2 className="w-4 h-4 text-[#E5A922] shrink-0" />
                <span>Borderless Wooden Mount</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-stone-300">
                <CheckCircle2 className="w-4 h-4 text-[#E5A922] shrink-0" />
                <span>Karachi Cash on Delivery</span>
              </div>
            </div>
          </div>

          {/* Right Floating 3D Canvas Mockup Preview */}
          <div className="lg:col-span-5 relative hidden sm:block">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <CanvasMockup
                imageUrl={
                  currentSlide.mockupImage ||
                  currentSlide.backgroundImage ||
                  'https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?auto=format&fit=crop&w=1200&q=80'
                }
                title={currentSlide.headline}
                sizeName="24 × 36 inch"
                aspectRatio="portrait"
                showWallPreview={true}
                allowZoom={false}
              />

              {/* Floating Quality Badge */}
              <div className="absolute -bottom-3 -left-3 bg-[#121212]/95 backdrop-blur-md p-3 rounded-2xl shadow-2xl border border-amber-500/40 flex items-center gap-3 z-30">
                <div className="w-10 h-10 rounded-full bg-[#E5A922] text-stone-950 flex items-center justify-center font-bold text-xs">
                  400
                </div>
                <div>
                  <h5 className="font-bold text-xs text-white leading-tight">
                    GSM Waterproof Canvas
                  </h5>
                  <p className="text-[10px] text-stone-400">Ready to Hang Mount</p>
                </div>
              </div>

              {/* Floating Verified Badge */}
              <div className="absolute -top-3 -right-3 bg-[#121212]/95 backdrop-blur-md p-2.5 rounded-2xl shadow-2xl border border-amber-500/40 flex items-center gap-2 z-30">
                <div className="w-2.5 h-2.5 rounded-full bg-[#25D366] animate-pulse" />
                <span className="font-semibold text-xs text-stone-200">
                  Karachi Handcrafted
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Carousel Navigation Arrows */}
      {slides.length > 1 && (
        <>
          <button
            id="hero-carousel-prev-btn"
            onClick={handlePrev}
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-black/50 hover:bg-black/80 text-white border border-white/20 backdrop-blur-md flex items-center justify-center transition-all hover:scale-110 active:scale-95 cursor-pointer"
            aria-label="Previous Slide"
          >
            <ChevronLeft className="w-6 h-6 text-stone-200" />
          </button>

          <button
            id="hero-carousel-next-btn"
            onClick={handleNext}
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-black/50 hover:bg-black/80 text-white border border-white/20 backdrop-blur-md flex items-center justify-center transition-all hover:scale-110 active:scale-95 cursor-pointer"
            aria-label="Next Slide"
          >
            <ChevronRight className="w-6 h-6 text-stone-200" />
          </button>
        </>
      )}

      {/* Carousel Bottom Control Bar (Pagination Dots, Progress, Play/Pause) */}
      {slides.length > 1 && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex items-center gap-3 bg-black/60 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 shadow-lg">
          {/* Pause / Play Button */}
          <button
            onClick={() => setIsPaused(!isPaused)}
            className="text-stone-300 hover:text-white transition-colors p-1"
            title={isPaused ? 'Resume Auto-Scroll' : 'Pause Auto-Scroll'}
          >
            {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
          </button>

          {/* Slide Dots */}
          <div className="flex items-center gap-2">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlideIndex(idx)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  idx === currentSlideIndex
                    ? 'w-6 bg-[#E5A922]'
                    : 'w-2 bg-white/40 hover:bg-white/70'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          <span className="text-[10px] text-stone-400 font-mono pl-1">
            {currentSlideIndex + 1}/{slides.length}
          </span>
        </div>
      )}
    </section>
  );
};
