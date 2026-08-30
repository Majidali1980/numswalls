import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import {
  Mail,
  Gift,
  CheckCircle2,
  Copy,
  Sparkles,
  Send,
  ShieldCheck,
  Percent,
} from 'lucide-react';

export const NewsletterSection: React.FC = () => {
  const { addSubscriber } = useStore();
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [couponCode, setCouponCode] = useState('WELCOME10');
  const [isCopied, setIsCopied] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setLoading(true);
    setTimeout(() => {
      const res = addSubscriber(email, name, undefined, 'Homepage VIP Banner');
      if (res.success) {
        setIsSubmitted(true);
        if (res.couponCode) {
          setCouponCode(res.couponCode);
        }
      }
      setLoading(false);
    }, 400);
  };

  const handleCopyCoupon = () => {
    navigator.clipboard.writeText(couponCode);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <section id="vip-newsletter-section" className="py-16 md:py-24 bg-gradient-to-br from-stone-900 via-amber-950/40 to-stone-950 text-white relative overflow-hidden border-y border-amber-500/20">
      {/* Background glow & accents */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-stone-900/90 border border-amber-500/30 rounded-3xl p-6 sm:p-10 md:p-12 shadow-2xl backdrop-blur-md">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Info (7 cols) */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-wider mb-4">
                <Gift className="w-3.5 h-3.5 text-amber-400" />
                Exclusive 10% Welcome Discount
              </div>

              <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-white tracking-tight leading-snug">
                Get inspiration, seasonal offers & new canvas designs delivered to your inbox
              </h2>

              <p className="mt-4 text-stone-300 text-sm md:text-base leading-relaxed">
                Join 12,000+ Karachi homeowners, interior stylists, and art enthusiasts. Receive our weekly curation of Islamic calligraphy, horse paintings, abstract series, and VIP-only discount codes.
              </p>

              {/* VIP Benefits List */}
              <div className="mt-6 grid grid-cols-2 gap-3 text-xs text-stone-300">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Early access to limited editions</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Exclusive Ramadan & Eid sales</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Karachi interior wall styling guides</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Zero spam, unsubscribe anytime</span>
                </div>
              </div>
            </div>

            {/* Right Form or Success State (5 cols) */}
            <div className="lg:col-span-5 bg-stone-950/80 rounded-2xl border border-stone-800 p-6 shadow-inner">
              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="text-center pb-2 border-b border-stone-800/80">
                    <div className="text-amber-400 font-bold text-sm flex items-center justify-center gap-1.5">
                      <Sparkles className="w-4 h-4" /> Claim Your 10% Off Voucher
                    </div>
                    <p className="text-stone-400 text-xs mt-0.5">Instant coupon revealed upon submission</p>
                  </div>

                  <div>
                    <label htmlFor="vip-subscriber-name" className="block text-xs font-medium text-stone-300 mb-1">
                      Your Name (Optional)
                    </label>
                    <input
                      id="vip-subscriber-name"
                      type="text"
                      placeholder="e.g. Ayesha Khan"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-stone-900 border border-stone-700 text-white text-sm focus:outline-none focus:border-amber-500 transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="vip-subscriber-email" className="block text-xs font-medium text-stone-300 mb-1">
                      Email Address <span className="text-amber-400">*</span>
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-stone-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        id="vip-subscriber-email"
                        type="email"
                        required
                        placeholder="you@gmail.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-stone-900 border border-stone-700 text-white text-sm focus:outline-none focus:border-amber-500 transition-colors"
                      />
                    </div>
                  </div>

                  <button
                    id="btn-submit-newsletter"
                    type="submit"
                    disabled={loading}
                    className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-sm shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {loading ? (
                      <span>Unlocking Coupon...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" /> Subscribe & Get 10% Off
                      </>
                    )}
                  </button>

                  <div className="flex items-center justify-center gap-1.5 text-[11px] text-stone-400 pt-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Your information is strictly confidential.</span>
                  </div>
                </form>
              ) : (
                <div className="text-center py-4 space-y-4 animate-in fade-in zoom-in-95 duration-300">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-500 text-emerald-400 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>

                  <div>
                    <h4 className="text-lg font-serif font-bold text-white">
                      Welcome to NumsWalls VIP!
                    </h4>
                    <p className="text-xs text-stone-300 mt-1">
                      Here is your exclusive 10% off discount voucher for your first canvas order:
                    </p>
                  </div>

                  {/* Coupon Box */}
                  <div className="p-3.5 rounded-xl bg-amber-500/10 border border-dashed border-amber-500/50 flex items-center justify-between gap-3">
                    <div className="text-left">
                      <div className="text-[10px] text-amber-400 uppercase font-semibold">10% OFF DISCOUNT CODE</div>
                      <div className="text-lg font-mono font-bold text-white tracking-widest">{couponCode}</div>
                    </div>
                    <button
                      id="btn-copy-newsletter-coupon"
                      onClick={handleCopyCoupon}
                      className="px-3.5 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-stone-950 text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer shadow"
                    >
                      {isCopied ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5" /> Copied!
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" /> Copy Code
                        </>
                      )}
                    </button>
                  </div>

                  <p className="text-[11px] text-stone-400">
                    Apply <span className="text-amber-300 font-mono font-bold">{couponCode}</span> at checkout or mention it when confirming on WhatsApp!
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
