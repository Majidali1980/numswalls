import React from 'react';
import {
  Award,
  CheckCircle2,
  Droplet,
  Sun,
  Shield,
  Layers,
  Sparkles,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';

interface QualityViewProps {
  onNavigate: (view: string) => void;
}

export const QualityView: React.FC<QualityViewProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs uppercase font-bold tracking-widest text-[#B8860B]">
          Artisanal Engineering
        </span>
        <h1 className="font-serif font-bold text-3xl sm:text-5xl text-stone-900">
          The 400 GSM Difference
        </h1>
        <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
          Why NumsWalls refuses to compromise on materials, pigments, or framing construction.
        </p>
      </div>

      {/* Main Feature Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-white p-8 rounded-3xl border border-stone-200 shadow-xs space-y-4 hover:border-amber-300 transition-all">
          <div className="w-12 h-12 rounded-2xl bg-amber-50 text-[#B8860B] flex items-center justify-center font-bold">
            <Droplet className="w-6 h-6" />
          </div>
          <h3 className="font-serif font-bold text-xl text-stone-900">
            100% Waterproof Fabric
          </h3>
          <p className="text-xs text-stone-500 leading-relaxed">
            Our 400 GSM poly-cotton canvas incorporates a micro-porous waterproof coating. Humidity, kitchen steam, or accidental spills will never warp or bleed your canvas print. Simply wipe dust away with a damp microfiber cloth.
          </p>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-stone-200 shadow-xs space-y-4 hover:border-amber-300 transition-all">
          <div className="w-12 h-12 rounded-2xl bg-amber-50 text-[#B8860B] flex items-center justify-center font-bold">
            <Sun className="w-6 h-6" />
          </div>
          <h3 className="font-serif font-bold text-xl text-stone-900">
            UV Fade-Resistant Pigments
          </h3>
          <p className="text-xs text-stone-500 leading-relaxed">
            We use high-density 12-color archival pigment inks. Unlike budget dye inks that fade to yellow or cyan under Pakistani ambient sunlight, our prints maintain 100% saturation and razor-sharp contrast for decades.
          </p>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-stone-200 shadow-xs space-y-4 hover:border-amber-300 transition-all">
          <div className="w-12 h-12 rounded-2xl bg-amber-50 text-[#B8860B] flex items-center justify-center font-bold">
            <Layers className="w-6 h-6" />
          </div>
          <h3 className="font-serif font-bold text-xl text-stone-900">
            Kiln-Dried Solid Pinewood
          </h3>
          <p className="text-xs text-stone-500 leading-relaxed">
            Every frame is hand-built from seasoned kiln-dried wood, precision beveled on the outer edge to prevent impression lines on the canvas front. Stretched taut by hand to sound like a drum when tapped.
          </p>
        </div>
      </div>

      {/* Anatomy Breakdown */}
      <div className="bg-[#FAF8F5] p-8 sm:p-14 rounded-3xl border border-stone-300/80 space-y-8">
        <div className="max-w-2xl space-y-2">
          <span className="text-xs uppercase font-bold tracking-widest text-[#B8860B]">
            Structural Anatomy
          </span>
          <h2 className="font-serif font-bold text-2xl sm:text-3xl text-stone-900">
            Inside a NumsWalls Canvas
          </h2>
          <p className="text-xs sm:text-sm text-stone-600">
            Engineered layer by layer for modern luxury walls.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="space-y-4">
            <div className="flex items-start gap-3 bg-white p-4 rounded-2xl border border-stone-200">
              <span className="w-7 h-7 rounded-full bg-[#121212] text-[#F5C542] flex items-center justify-center text-xs font-bold shrink-0">
                1
              </span>
              <div>
                <strong className="text-xs font-bold text-stone-900 block">
                  Protective Archival Satin Gesso
                </strong>
                <span className="text-[11px] text-stone-500">
                  Provides a clean, uniform optical white foundation for high color gamut accuracy.
                </span>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white p-4 rounded-2xl border border-stone-200">
              <span className="w-7 h-7 rounded-full bg-[#121212] text-[#F5C542] flex items-center justify-center text-xs font-bold shrink-0">
                2
              </span>
              <div>
                <strong className="text-xs font-bold text-stone-900 block">
                  400 GSM Heavyweight Poly-Cotton Weave
                </strong>
                <span className="text-[11px] text-stone-500">
                  Natural canvas texture with superior tensile strength — zero sagging over years.
                </span>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white p-4 rounded-2xl border border-stone-200">
              <span className="w-7 h-7 rounded-full bg-[#121212] text-[#F5C542] flex items-center justify-center text-xs font-bold shrink-0">
                3
              </span>
              <div>
                <strong className="text-xs font-bold text-stone-900 block">
                  1.5" Gallery Borderless Wrap
                </strong>
                <span className="text-[11px] text-stone-500">
                  Artwork extends seamlessly around the edges for full 3D visual presence on any wall.
                </span>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white p-4 rounded-2xl border border-stone-200">
              <span className="w-7 h-7 rounded-full bg-[#121212] text-[#F5C542] flex items-center justify-center text-xs font-bold shrink-0">
                4
              </span>
              <div>
                <strong className="text-xs font-bold text-stone-900 block">
                  Integrated Sawtooth Hanging Hardware
                </strong>
                <span className="text-[11px] text-stone-500">
                  Ready to mount with a single nail immediately upon unboxing.
                </span>
              </div>
            </div>
          </div>

          <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
            <img
              src="https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=1000&q=80"
              alt="400 GSM Canvas Texture Detail"
              className="w-full h-96 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-6 text-white">
              <div>
                <span className="text-xs uppercase font-bold text-[#E5A922] tracking-wider">
                  Macro Inspection
                </span>
                <h4 className="font-serif font-bold text-lg">Rich Impasto Canvas Texture</h4>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="text-center pt-4">
        <button
          onClick={() => onNavigate('shop')}
          className="bg-[#121212] hover:bg-stone-800 text-white px-8 py-4 rounded-full font-bold text-xs shadow"
        >
          Explore NumsWalls Canvas Prints
        </button>
      </div>
    </div>
  );
};
