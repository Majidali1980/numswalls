import React from 'react';
import { Sparkles, MapPin, Heart, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

interface AboutViewProps {
  onNavigate: (view: string) => void;
}

export const AboutView: React.FC<AboutViewProps> = ({ onNavigate }) => {
  const { siteSettings, getWhatsAppLink } = useStore();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      {/* Hero */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 space-y-5">
          <span className="text-xs uppercase font-bold tracking-widest text-[#B8860B] bg-amber-50 px-3.5 py-1 rounded-full border border-amber-200/60">
            Our Story
          </span>
          <h1 className="font-serif font-bold text-3xl sm:text-5xl text-stone-900 leading-tight">
            Your Memories Deserve <br />
            <span className="gold-text">a Wall of Their Own</span>
          </h1>
          <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
            NumsWalls was born in Karachi with a single, clear obsession: to liberate photography and sacred art from digital screens and glass glare, transforming them into heavyweight 400 GSM textured canvas masterpieces that command the room.
          </p>
          <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
            Every piece that leaves our Karachi studio is hand-stretched over kiln-dried pinewood mounts, inspected by master framing artisans, and packaged securely to arrive ready to hang in your home or office.
          </p>

          <div className="grid grid-cols-2 gap-4 pt-2 text-xs font-semibold text-stone-800">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#E5A922]" /> Handcrafted in Karachi
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#E5A922]" /> 400 GSM Waterproof
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#E5A922]" /> Borderless Wooden Wrap
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#E5A922]" /> UV Archival Inks
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 relative">
          <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/3]">
            <img
              src="https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1200&q=80"
              alt="NumsWalls Karachi Framing Workshop"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-8 text-white">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-widest text-[#E5A922]">
                  Karachi Studio
                </span>
                <h4 className="font-serif font-bold text-xl">
                  Artisanal Craft Meets Digital Precision
                </h4>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Values */}
      <div className="bg-[#FAF8F5] p-8 sm:p-14 rounded-3xl border border-stone-300/80 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs uppercase font-bold tracking-widest text-[#B8860B]">
            Our Core Values
          </span>
          <h2 className="font-serif font-bold text-2xl sm:text-3xl text-stone-900">
            What Drives NumsWalls
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-stone-200 space-y-3">
            <h4 className="font-serif font-bold text-base text-stone-900">
              1. Uncompromising Quality
            </h4>
            <p className="text-xs text-stone-500 leading-relaxed">
              We never cut corners with cheap 220 GSM synthetic paper or flimsy fiberboard. Only 400 GSM genuine waterproof poly-cotton canvas.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-stone-200 space-y-3">
            <h4 className="font-serif font-bold text-base text-stone-900">
              2. Seamless Personalization
            </h4>
            <p className="text-xs text-stone-500 leading-relaxed">
              Whether it’s a treasured family photograph, your wedding day, or an original digital design, our custom studio makes bespoke printing effortless.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-stone-200 space-y-3">
            <h4 className="font-serif font-bold text-base text-stone-900">
              3. WhatsApp-Speed Service
            </h4>
            <p className="text-xs text-stone-500 leading-relaxed">
              No slow email tickets. We connect you directly with our Karachi team on WhatsApp for live resolution checks, framing advice, and fast delivery updates.
            </p>
          </div>
        </div>
      </div>

      {/* Action */}
      <div className="text-center space-y-4 pt-4">
        <button
          onClick={() => onNavigate('shop')}
          className="bg-[#121212] hover:bg-stone-800 text-white px-8 py-4 rounded-full font-bold text-xs shadow"
        >
          Explore NumsWalls Collection
        </button>
      </div>
    </div>
  );
};
