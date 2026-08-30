import React from 'react';
import {
  UploadCloud,
  CheckCircle2,
  Layers,
  MessageCircle,
  Truck,
  Sparkles,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';

interface HowItWorksViewProps {
  onNavigate: (view: string) => void;
}

export const HowItWorksView: React.FC<HowItWorksViewProps> = ({ onNavigate }) => {
  const { siteSettings, getWhatsAppLink } = useStore();

  const steps = [
    {
      num: '01',
      title: 'Choose Artwork or Upload Your Photo',
      description: 'Explore our catalog of Islamic Calligraphy, Arabian Horses, Abstract Fluid Gold, and Fine Art — or upload your own wedding, family portrait, or photography via our Custom Canvas studio.',
      icon: UploadCloud,
    },
    {
      num: '02',
      title: 'Select Dimension & Custom Options',
      description: 'Choose from standard sizes (8x12 inch to 36x48 inch) or request a custom size. All prices in PKR are transparent with no hidden framing costs.',
      icon: Layers,
    },
    {
      num: '03',
      title: 'Instant WhatsApp or Online Checkout',
      description: 'Place your order online with Cash on Delivery (COD) or click "Order on WhatsApp" to connect directly with our Karachi workshop manager for rapid confirmation.',
      icon: MessageCircle,
    },
    {
      num: '04',
      title: 'Printing, Wooden Mounting & Fast Delivery',
      description: 'We print on museum-grade 400 GSM waterproof canvas with UV fade-resistant pigment inks, hand-mount over a solid 1.5" wooden frame, and deliver to your doorstep across Karachi ready to hang.',
      icon: Truck,
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs uppercase font-bold tracking-widest text-[#B8860B]">
          Transparent & Seamless
        </span>
        <h1 className="font-serif font-bold text-3xl sm:text-5xl text-stone-900">
          How NumsWalls Works
        </h1>
        <p className="text-xs sm:text-sm text-stone-600">
          From your idea to a museum-quality centerpiece on your wall in 4 simple steps.
        </p>
      </div>

      {/* Steps List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {steps.map((s, idx) => {
          const Icon = s.icon;
          return (
            <div
              key={idx}
              className="bg-white p-8 rounded-3xl border border-stone-200 shadow-xs flex flex-col justify-between space-y-6 relative hover:border-amber-300 hover:shadow-lg transition-all"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-amber-50 text-[#B8860B] flex items-center justify-center font-bold">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="font-display font-bold text-3xl text-stone-200">
                    {s.num}
                  </span>
                </div>

                <h3 className="font-serif font-bold text-lg text-stone-900">
                  {s.title}
                </h3>

                <p className="text-xs text-stone-500 leading-relaxed">
                  {s.description}
                </p>
              </div>

              <div className="pt-4 border-t border-stone-100 flex items-center gap-1.5 text-xs font-semibold text-[#B8860B]">
                <CheckCircle2 className="w-4 h-4 text-[#E5A922]" /> Handled in Karachi
              </div>
            </div>
          );
        })}
      </div>

      {/* Comparison table: NumsWalls vs Cheap Paper Framed Prints */}
      <div className="bg-[#FAF8F5] p-8 sm:p-12 rounded-3xl border border-stone-300/80 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs uppercase font-bold tracking-widest text-[#B8860B]">
            Why NumsWalls is Different
          </span>
          <h2 className="font-serif font-bold text-2xl sm:text-3xl text-stone-900">
            NumsWalls 400 GSM vs Traditional Glass Frames
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left bg-white rounded-2xl overflow-hidden shadow-xs border border-stone-200">
            <thead>
              <tr className="bg-stone-900 text-white font-serif text-sm">
                <th className="p-4 sm:p-5">Feature</th>
                <th className="p-4 sm:p-5 text-[#F5C542]">NumsWalls Premium Canvas</th>
                <th className="p-4 sm:p-5 text-stone-400">Standard Framed Glass Prints</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              <tr>
                <td className="p-4 font-bold text-stone-900">Material Weight</td>
                <td className="p-4 font-bold text-[#B8860B]">400 GSM Waterproof Heavyweight Canvas</td>
                <td className="p-4 text-stone-500">200-250 GSM paper sheets (prone to moisture)</td>
              </tr>
              <tr>
                <td className="p-4 font-bold text-stone-900">Glass Reflection & Glare</td>
                <td className="p-4 font-bold text-[#B8860B]">Zero Glare (Pure matte textured cloth)</td>
                <td className="p-4 text-stone-500">Heavy reflections from lights & windows</td>
              </tr>
              <tr>
                <td className="p-4 font-bold text-stone-900">Mounting & Frame</td>
                <td className="p-4 font-bold text-[#B8860B]">1.5" Borderless Kiln-Dried Solid Wood Wrap</td>
                <td className="p-4 text-stone-500">Fragile plastic / fiber borders prone to breaking</td>
              </tr>
              <tr>
                <td className="p-4 font-bold text-stone-900">Water Resistance</td>
                <td className="p-4 font-bold text-[#B8860B]">100% Waterproof (wipe clean with damp cloth)</td>
                <td className="p-4 text-stone-500">Damaged easily by humidity and water splashes</td>
              </tr>
              <tr>
                <td className="p-4 font-bold text-stone-900">Ink Durability</td>
                <td className="p-4 font-bold text-[#B8860B]">Archival UV Pigment (50+ years fade-proof)</td>
                <td className="p-4 text-stone-500">Dye ink that fades within 1-2 years in sunlight</td>
              </tr>
              <tr>
                <td className="p-4 font-bold text-stone-900">Ready to Hang</td>
                <td className="p-4 font-bold text-[#B8860B]">Pre-installed rear sawtooth bracket</td>
                <td className="p-4 text-stone-500">Requires extra framing hooks</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="text-center space-y-4 pt-4">
        <h3 className="font-serif font-bold text-2xl text-stone-900">
          Ready to Create Your Masterpiece?
        </h3>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={() => onNavigate('custom')}
            className="bg-[#121212] hover:bg-stone-800 text-white px-8 py-4 rounded-full font-bold text-xs shadow"
          >
            Create Custom Canvas
          </button>
          <button
            onClick={() => onNavigate('shop')}
            className="bg-amber-50 hover:bg-amber-100 text-[#B8860B] border border-amber-300 px-8 py-4 rounded-full font-bold text-xs shadow-xs"
          >
            Browse Gallery Catalog
          </button>
        </div>
      </div>
    </div>
  );
};
