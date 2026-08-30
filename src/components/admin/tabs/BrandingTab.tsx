import React, { useState } from 'react';
import { useStore } from '../../../context/StoreContext';
import {
  Sparkles,
  Volume2,
  VolumeX,
  Play,
  CheckCircle2,
  Sliders,
  Image as ImageIcon,
  Save,
  Globe,
  Bell,
  Music,
  Radio,
  Type,
} from 'lucide-react';

export const BrandingTab: React.FC = () => {
  const { siteSettings, updateSiteSettings, playNotificationSound, showToast } = useStore();

  const [formData, setFormData] = useState({
    brandName: siteSettings.brandName || 'NumsWalls',
    brandTagline: siteSettings.brandTagline || 'Premium Canvas Wall Art Karachi',
    logoUrl: siteSettings.logoUrl || '',
    faviconUrl: siteSettings.faviconUrl || '',
    soundEnabled: siteSettings.soundEnabled ?? true,
    notificationSound: siteSettings.notificationSound || 'chime',
    soundVolume: siteSettings.soundVolume ?? 0.8,
    marqueeEnabled: siteSettings.marqueeEnabled ?? true,
    marqueeSpeed: siteSettings.marqueeSpeed || 28,
    marqueeMessages: siteSettings.marqueeMessages || [
      '✨ 100% Waterproof 400 GSM Canvas & Borderless Wooden Mount',
      '🚚 Free Delivery in Karachi on Orders Over Rs. 5,000',
      '⚡ Cash on Delivery (COD) Available Karachi-Wide',
      '🎨 Custom Photo Canvas Printing with 300 DPI Pre-Flight Check',
      '📞 WhatsApp Direct Orders & Proofing: +92 321 2810030',
      '🏷️ Use Code KARACHI10 for 10% Off Your Gallery Wall Set',
      '⭐ 4.9/5 Rating from 2,400+ Satisfied Karachi Homes & Offices',
    ],
  });

  const [newMessage, setNewMessage] = useState('');

  const soundOptions = [
    { id: 'chime', label: 'Golden Chime (Gentle E-Maj Harmonic)', desc: 'Soft dual-tone chime perfect for order alerts' },
    { id: 'ding', label: 'Crystal Bell (880 Hz Clarity)', desc: 'Crisp bell sound for instant message arrival' },
    { id: 'success', label: 'Grand Fanfare (3-Tone Victory Arpeggio)', desc: 'Uplifting celebratory melody for completed orders' },
    { id: 'alert', label: 'Urgent Dispatch Ping (High Alert Pulse)', desc: 'Attention-grabbing ping for time-sensitive tasks' },
  ];

  const handleTestSound = (soundType: 'chime' | 'ding' | 'success' | 'alert') => {
    playNotificationSound(soundType);
  };

  const handleAddMarqueeMessage = () => {
    if (!newMessage.trim()) return;
    setFormData((prev) => ({
      ...prev,
      marqueeMessages: [...prev.marqueeMessages, newMessage.trim()],
    }));
    setNewMessage('');
  };

  const handleRemoveMarqueeMessage = (indexToRemove: number) => {
    setFormData((prev) => ({
      ...prev,
      marqueeMessages: prev.marqueeMessages.filter((_, idx) => idx !== indexToRemove),
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateSiteSettings(formData);
    showToast('Branding, logo, and audio settings updated successfully!', 'success');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* 1. Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-stone-200 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-600 flex items-center justify-center">
              <Globe className="w-4 h-4" />
            </div>
            <h2 className="font-serif font-bold text-xl text-stone-900">
              Site Branding, Logo & Audio Notifications
            </h2>
          </div>
          <p className="text-xs text-stone-500 mt-1">
            Customize your storefront identity, logo image, favicon ico, notification melodies, and top marquee ticker.
          </p>
        </div>

        <button
          id="btn-save-branding-settings"
          type="submit"
          className="inline-flex items-center gap-2 bg-stone-900 hover:bg-amber-600 text-white px-5 py-2.5 rounded-xl font-bold text-xs shadow transition-all cursor-pointer"
        >
          <Save className="w-4 h-4" /> Save Branding Settings
        </button>
      </div>

      {/* 2. Brand Identity & Logo Section */}
      <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-xs space-y-5">
        <div className="flex items-center gap-2 pb-3 border-b border-stone-100">
          <Type className="w-4 h-4 text-amber-600" />
          <h3 className="font-serif font-bold text-base text-stone-900">
            Brand Name & Visual Assets
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div>
            <label className="block font-medium text-stone-700 mb-1">
              Store / Site Name *
            </label>
            <input
              type="text"
              required
              value={formData.brandName}
              onChange={(e) => setFormData({ ...formData, brandName: e.target.value })}
              placeholder="e.g. NumsWalls"
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-stone-900 focus:outline-none focus:border-amber-500 font-semibold"
            />
            <span className="text-[11px] text-stone-400 mt-1 block">
              Displayed on navbar, browser tab, invoices, and footer.
            </span>
          </div>

          <div>
            <label className="block font-medium text-stone-700 mb-1">
              Brand Tagline
            </label>
            <input
              type="text"
              value={formData.brandTagline}
              onChange={(e) => setFormData({ ...formData, brandTagline: e.target.value })}
              placeholder="e.g. Premium Canvas Wall Art Karachi"
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-stone-900 focus:outline-none focus:border-amber-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs pt-2">
          {/* Logo URL */}
          <div className="space-y-2">
            <label className="block font-medium text-stone-700">
              Custom Logo Image URL (Optional)
            </label>
            <input
              type="url"
              value={formData.logoUrl}
              onChange={(e) => setFormData({ ...formData, logoUrl: e.target.value })}
              placeholder="https://.../logo.png"
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-stone-900 focus:outline-none focus:border-amber-500"
            />
            <span className="text-[11px] text-stone-400 block">
              Recommended: Transparent PNG or SVG (height 48px). If empty, the elegant golden typography logo is rendered automatically.
            </span>

            {formData.logoUrl && (
              <div className="p-3 bg-stone-900 rounded-xl inline-block border border-stone-800">
                <img src={formData.logoUrl} alt="Logo Preview" className="h-8 object-contain" />
              </div>
            )}
          </div>

          {/* Favicon URL */}
          <div className="space-y-2">
            <label className="block font-medium text-stone-700">
              Favicon (.ico or .png) URL
            </label>
            <input
              type="url"
              value={formData.faviconUrl}
              onChange={(e) => setFormData({ ...formData, faviconUrl: e.target.value })}
              placeholder="https://.../favicon.ico"
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-stone-900 focus:outline-none focus:border-amber-500"
            />
            <span className="text-[11px] text-stone-400 block">
              Recommended: 32 × 32 px or 64 × 64 px favicon icon.
            </span>

            {formData.faviconUrl && (
              <div className="p-2 bg-stone-100 rounded-xl inline-flex items-center gap-2 border border-stone-200">
                <img src={formData.faviconUrl} alt="Favicon Preview" className="w-5 h-5 object-contain" />
                <span className="text-[10px] text-stone-500">Favicon preview</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 3. Audio & Music Notification System */}
      <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-xs space-y-5">
        <div className="flex items-center justify-between pb-3 border-b border-stone-100">
          <div className="flex items-center gap-2">
            <Music className="w-4 h-4 text-amber-600" />
            <h3 className="font-serif font-bold text-base text-stone-900">
              Audio Chimes & Order Sound Notifications
            </h3>
          </div>

          <button
            type="button"
            onClick={() => setFormData({ ...formData, soundEnabled: !formData.soundEnabled })}
            className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 cursor-pointer ${
              formData.soundEnabled
                ? 'bg-emerald-100 text-emerald-800'
                : 'bg-stone-100 text-stone-600'
            }`}
          >
            {formData.soundEnabled ? (
              <>
                <Volume2 className="w-3.5 h-3.5" /> Audio ON
              </>
            ) : (
              <>
                <VolumeX className="w-3.5 h-3.5" /> Audio Muted
              </>
            )}
          </button>
        </div>

        <p className="text-xs text-stone-500">
          When an order is created or when admin updates orders, a synthesizer sound chime plays. Select your preferred chime melody and test it below:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {soundOptions.map((opt) => (
            <div
              key={opt.id}
              onClick={() => setFormData({ ...formData, notificationSound: opt.id as any })}
              className={`p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                formData.notificationSound === opt.id
                  ? 'border-amber-500 bg-amber-50/50 shadow-xs'
                  : 'border-stone-200 hover:border-stone-300 bg-white'
              }`}
            >
              <div>
                <div className="flex items-center gap-2 font-bold text-xs text-stone-900">
                  <span
                    className={`w-2 h-2 rounded-full ${
                      formData.notificationSound === opt.id ? 'bg-amber-500' : 'bg-stone-300'
                    }`}
                  />
                  {opt.label}
                </div>
                <p className="text-[11px] text-stone-500 mt-0.5">{opt.desc}</p>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleTestSound(opt.id as any);
                }}
                className="p-2 rounded-lg bg-stone-900 hover:bg-amber-600 text-white text-xs font-bold transition-colors shrink-0 flex items-center gap-1 cursor-pointer"
                title="Click to Test Sound"
              >
                <Play className="w-3.5 h-3.5 fill-current" /> Test
              </button>
            </div>
          ))}
        </div>

        {/* Volume Slider */}
        <div className="p-4 bg-stone-50 rounded-xl border border-stone-200 flex items-center gap-4 text-xs">
          <span className="font-semibold text-stone-700">Chime Volume:</span>
          <input
            type="range"
            min="0.1"
            max="1.0"
            step="0.05"
            value={formData.soundVolume}
            onChange={(e) => setFormData({ ...formData, soundVolume: parseFloat(e.target.value) })}
            className="flex-1 accent-amber-600"
          />
          <span className="font-mono font-bold text-stone-900 w-12 text-right">
            {Math.round(formData.soundVolume * 100)}%
          </span>
        </div>
      </div>

      {/* 4. Top Notification Bar Marquee Settings */}
      <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-xs space-y-5">
        <div className="flex items-center justify-between pb-3 border-b border-stone-100">
          <div className="flex items-center gap-2">
            <Radio className="w-4 h-4 text-amber-600" />
            <h3 className="font-serif font-bold text-base text-stone-900">
              Top Notification Bar Marquee Ticker
            </h3>
          </div>

          <button
            type="button"
            onClick={() => setFormData({ ...formData, marqueeEnabled: !formData.marqueeEnabled })}
            className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 cursor-pointer ${
              formData.marqueeEnabled
                ? 'bg-emerald-100 text-emerald-800'
                : 'bg-stone-100 text-stone-600'
            }`}
          >
            {formData.marqueeEnabled ? 'Ticker Visible' : 'Ticker Hidden'}
          </button>
        </div>

        {/* Marquee Speed */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div>
            <label className="block font-medium text-stone-700 mb-1">
              Scroll Speed (Seconds per cycle)
            </label>
            <input
              type="number"
              min="10"
              max="60"
              value={formData.marqueeSpeed}
              onChange={(e) => setFormData({ ...formData, marqueeSpeed: Number(e.target.value) })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-stone-900 focus:outline-none focus:border-amber-500"
            />
            <span className="text-[11px] text-stone-400 mt-1 block">
              Default: 28s. Lower is faster, higher is slower.
            </span>
          </div>
        </div>

        {/* Marquee Messages List */}
        <div className="space-y-3 pt-2">
          <label className="block font-semibold text-stone-800 text-xs">
            Ticker Announcement Messages ({formData.marqueeMessages.length})
          </label>

          <div className="flex gap-2 text-xs">
            <input
              type="text"
              placeholder="e.g. 🎨 Flash Offer: 15% Off All Living Room Sets This Weekend!"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              className="flex-1 px-3.5 py-2 rounded-xl border border-stone-300 text-stone-900 focus:outline-none focus:border-amber-500"
            />
            <button
              type="button"
              onClick={handleAddMarqueeMessage}
              className="px-4 py-2 bg-stone-900 hover:bg-amber-600 text-white font-bold rounded-xl cursor-pointer"
            >
              Add Message
            </button>
          </div>

          <div className="space-y-2">
            {formData.marqueeMessages.map((msg, idx) => (
              <div
                key={idx}
                className="p-3 bg-stone-50 border border-stone-200 rounded-xl flex items-center justify-between gap-3 text-xs"
              >
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
                  <span className="text-stone-800 font-medium">{msg}</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleRemoveMarqueeMessage(idx)}
                  className="text-red-500 hover:text-red-700 font-bold p-1 cursor-pointer"
                  title="Remove message"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="submit"
          className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-stone-950 px-6 py-3 rounded-xl font-bold text-sm shadow-lg transition-all cursor-pointer"
        >
          <Save className="w-4 h-4" /> Save All Branding Settings
        </button>
      </div>
    </form>
  );
};
