import React, { useState } from 'react';
import {
  Save,
  Settings,
  KeyRound,
  Phone,
  MapPin,
  CreditCard,
  Volume2,
  VolumeX,
  Music,
  Play,
  Pause,
  Bell,
  Sparkles,
  Upload,
  Image as ImageIcon,
  CheckCircle2,
} from 'lucide-react';
import { useStore } from '../../../context/StoreContext';
import { Logo } from '../../common/Logo';
import { playNotificationSound } from '../../../utils/audioNotification';

export const SettingsTab: React.FC = () => {
  const {
    siteSettings,
    updateSiteSettings,
    isMusicPlaying,
    toggleMusic,
    showToast,
  } = useStore();

  const [settingsForm, setSettingsForm] = useState(siteSettings);
  const [isPlayingTestSound, setIsPlayingTestSound] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSiteSettings(settingsForm);
    showToast('All branding, audio, and store settings saved successfully', 'success');
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>, target: 'logo' | 'favicon') => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (loadEvt) => {
      const dataUrl = loadEvt.target?.result as string;
      if (target === 'logo') {
        setSettingsForm({
          ...settingsForm,
          logoUrl: dataUrl,
          logoType: settingsForm.logoType === 'text' ? 'both' : settingsForm.logoType,
        });
      } else {
        setSettingsForm({ ...settingsForm, faviconUrl: dataUrl });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleTestChime = () => {
    setIsPlayingTestSound(true);
    playNotificationSound(
      (settingsForm.notificationChimeStyle as any) || 'chime',
      settingsForm.soundVolume !== undefined ? settingsForm.soundVolume : 0.8
    );
    showToast('Audible notification chime played', 'info');
    setTimeout(() => setIsPlayingTestSound(false), 800);
  };

  return (
    <div className="space-y-8">
      {/* Top Header & Save Button */}
      <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-serif font-bold text-xl text-stone-900 flex items-center gap-2">
            <Settings className="w-5 h-5 text-[#E5A922]" />
            Branding, Audio Notifications & Store Configuration
          </h3>
          <p className="text-xs text-stone-500 mt-0.5">
            Configure site logo, favicon, audio notifications, master PIN (1980), Karachi delivery, and bank accounts.
          </p>
        </div>

        <button
          onClick={handleSave}
          className="inline-flex items-center gap-2 bg-[#121212] hover:bg-stone-800 text-white px-6 py-2.5 rounded-xl text-xs font-bold shadow transition-all shrink-0"
        >
          <Save className="w-4 h-4 text-[#F5C542]" /> Save All Settings
        </button>
      </div>

      <form onSubmit={handleSave} className="space-y-8">
        {/* 1. BRANDING & LOGO SUITE */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-stone-200 shadow-xs space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-stone-200">
            <h4 className="font-serif font-bold text-base text-stone-900 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#E5A922]" />
              Brand Identity, Logo & Favicon
            </h4>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#B8860B] bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200">
              Header & Footer Branding
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Form Inputs */}
            <div className="md:col-span-2 space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-stone-700 mb-1">Brand / Studio Name</label>
                  <input
                    type="text"
                    value={settingsForm.brandName || 'NumsWalls'}
                    onChange={(e) => setSettingsForm({ ...settingsForm, brandName: e.target.value })}
                    className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2.5 outline-none font-bold text-stone-900"
                  />
                </div>

                <div>
                  <label className="block font-bold text-stone-700 mb-1">Tagline</label>
                  <input
                    type="text"
                    value={settingsForm.brandTagline || "Karachi's Premier Canvas Studio"}
                    onChange={(e) => setSettingsForm({ ...settingsForm, brandTagline: e.target.value })}
                    className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2.5 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-stone-700 mb-1">Logo Display Style</label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { id: 'both', label: 'Vector Mark + Text' },
                    { id: 'image', label: 'Uploaded Logo Image Only' },
                    { id: 'text', label: 'Minimal Text Logo' },
                  ].map((style) => (
                    <button
                      type="button"
                      key={style.id}
                      onClick={() => setSettingsForm({ ...settingsForm, logoType: style.id as any })}
                      className={`p-2.5 rounded-xl border text-xs font-semibold transition-all ${
                        settingsForm.logoType === style.id
                          ? 'bg-[#121212] text-amber-400 border-[#121212] shadow-xs'
                          : 'bg-[#FAF8F5] text-stone-700 border-stone-300 hover:bg-stone-100'
                      }`}
                    >
                      {style.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Logo Image Upload & URL */}
              <div className="bg-amber-50/50 p-4 rounded-2xl border border-amber-200/80 space-y-3">
                <div className="flex items-center justify-between">
                  <label className="block font-bold text-stone-800">
                    Custom Logo Image <span className="font-normal text-stone-500">(Recommended: 500 × 150 px PNG/SVG)</span>
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <input
                      type="text"
                      placeholder="Logo Image URL (https://...)"
                      value={settingsForm.logoUrl || ''}
                      onChange={(e) => setSettingsForm({ ...settingsForm, logoUrl: e.target.value })}
                      className="w-full bg-white border border-stone-300 rounded-xl px-3 py-2 outline-none font-mono"
                    />
                  </div>

                  <div>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleLogoUpload(e, 'logo')}
                      className="w-full text-xs file:mr-2 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-[#121212] file:text-white hover:file:bg-stone-800 cursor-pointer"
                    />
                  </div>
                </div>
              </div>

              {/* Favicon .ico / PNG Upload & URL */}
              <div className="bg-stone-50 p-4 rounded-2xl border border-stone-200 space-y-3">
                <div className="flex items-center justify-between">
                  <label className="block font-bold text-stone-800">
                    Website Favicon (.ico / PNG) <span className="font-normal text-stone-500">(Recommended: 64 × 64 px or 32 × 32 px)</span>
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <input
                      type="text"
                      placeholder="Favicon URL (https://...)"
                      value={settingsForm.faviconUrl || ''}
                      onChange={(e) => setSettingsForm({ ...settingsForm, faviconUrl: e.target.value })}
                      className="w-full bg-white border border-stone-300 rounded-xl px-3 py-2 outline-none font-mono"
                    />
                  </div>

                  <div>
                    <input
                      type="file"
                      accept="image/*,.ico"
                      onChange={(e) => handleLogoUpload(e, 'favicon')}
                      className="w-full text-xs file:mr-2 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-[#121212] file:text-white hover:file:bg-stone-800 cursor-pointer"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Live Preview Box */}
            <div className="bg-[#FAF8F5] p-5 rounded-2xl border border-stone-300/80 flex flex-col justify-between space-y-4">
              <div>
                <span className="text-[10px] uppercase font-bold text-stone-500 tracking-wider block mb-3">
                  Live Navbar Branding Preview
                </span>

                <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-xs flex items-center justify-center">
                  <Logo />
                </div>

                <div className="mt-4 bg-[#121212] p-4 rounded-xl shadow-xs flex items-center justify-center">
                  <Logo isLight={true} />
                </div>
              </div>

              {settingsForm.faviconUrl && (
                <div className="pt-2 border-t border-stone-200 flex items-center gap-3">
                  <img
                    src={settingsForm.faviconUrl}
                    alt="Favicon preview"
                    className="w-6 h-6 rounded-md object-contain border border-stone-300 bg-white"
                  />
                  <span className="text-[11px] text-stone-600 font-medium">Favicon active</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 2. AUDIO NOTIFICATIONS & WORKSHOP AMBIENCE */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-stone-200 shadow-xs space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-stone-200">
            <h4 className="font-serif font-bold text-base text-stone-900 flex items-center gap-2">
              <Volume2 className="w-4 h-4 text-amber-600" />
              Audible Order Notifications & Background Music
            </h4>
            <span className="text-[11px] font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200">
              Admin Audio Studio
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
            {/* Notification Chime Controls */}
            <div className="bg-[#FAF8F5] p-5 rounded-2xl border border-stone-200 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Bell className="w-4 h-4 text-[#B8860B]" />
                  <span className="font-bold text-stone-900">Audible New Order Alert</span>
                </div>

                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settingsForm.soundNotificationsEnabled !== false}
                    onChange={(e) =>
                      setSettingsForm({
                        ...settingsForm,
                        soundNotificationsEnabled: e.target.checked,
                      })
                    }
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-stone-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-stone-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600" />
                </label>
              </div>

              <div>
                <label className="block font-semibold text-stone-700 mb-1">Chime Tone Style</label>
                <select
                  value={settingsForm.notificationChimeStyle || 'chime'}
                  onChange={(e) =>
                    setSettingsForm({
                      ...settingsForm,
                      notificationChimeStyle: e.target.value as any,
                    })
                  }
                  className="w-full bg-white border border-stone-300 rounded-xl px-3 py-2 outline-none font-medium"
                >
                  <option value="chime">Luxury Studio Chime (Melodic)</option>
                  <option value="ding">Subtle Notification Ding</option>
                  <option value="gong">Warm Studio Gong</option>
                </select>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="font-semibold text-stone-700">Chime Volume</label>
                  <span className="font-mono text-stone-500">
                    {Math.round((settingsForm.soundVolume !== undefined ? settingsForm.soundVolume : 0.8) * 100)}%
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={settingsForm.soundVolume !== undefined ? settingsForm.soundVolume : 0.8}
                  onChange={(e) =>
                    setSettingsForm({
                      ...settingsForm,
                      soundVolume: parseFloat(e.target.value),
                    })
                  }
                  className="w-full accent-[#121212] cursor-pointer"
                />
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleTestChime}
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#121212] hover:bg-stone-800 text-amber-400 py-2.5 rounded-xl font-bold transition-all shadow-xs"
                >
                  <Volume2 className={`w-4 h-4 ${isPlayingTestSound ? 'animate-bounce' : ''}`} />
                  <span>Test New Order Audio Alert</span>
                </button>
              </div>
            </div>

            {/* Background Ambient Music Controls */}
            <div className="bg-[#FAF8F5] p-5 rounded-2xl border border-stone-200 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Music className="w-4 h-4 text-purple-600" />
                  <span className="font-bold text-stone-900">Artisan Studio Ambience</span>
                </div>

                <button
                  type="button"
                  onClick={toggleMusic}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                    isMusicPlaying
                      ? 'bg-purple-600 text-white shadow'
                      : 'bg-stone-200 text-stone-700 hover:bg-stone-300'
                  }`}
                >
                  {isMusicPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  <span>{isMusicPlaying ? 'Playing' : 'Muted'}</span>
                </button>
              </div>

              <p className="text-xs text-stone-500 leading-relaxed">
                Plays a soothing, subtle synthesizer melody simulating the calm atmosphere of an art framing studio while managing orders.
              </p>

              <div className="p-3 bg-white rounded-xl border border-stone-200 flex items-center justify-between">
                <span className="font-medium text-stone-700">Synthesizer Status:</span>
                <span className={`font-bold ${isMusicPlaying ? 'text-purple-600' : 'text-stone-400'}`}>
                  {isMusicPlaying ? '♪ Active Ambient Loop' : 'Muted'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 3. TOP NOTIFICATION TICKER / MARQUEE BAR */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-stone-200 shadow-xs space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-stone-200">
            <h4 className="font-serif font-bold text-base text-stone-900 flex items-center gap-2">
              <Bell className="w-4 h-4 text-[#E5A922]" />
              Top Notification Bar & Marquee Ticker
            </h4>
            <label className="flex items-center gap-2 text-xs font-bold text-stone-800 cursor-pointer">
              <input
                type="checkbox"
                checked={settingsForm.marqueeEnabled !== false}
                onChange={(e) => setSettingsForm({ ...settingsForm, marqueeEnabled: e.target.checked })}
                className="w-4 h-4 rounded text-stone-900"
              />
              Enable Marquee Banner
            </label>
          </div>

          <div className="space-y-4 text-xs">
            <div>
              <label className="block font-bold text-stone-700 mb-1">
                Marquee Announcement Text (Continuous Scroll)
              </label>
              <textarea
                rows={2}
                value={
                  settingsForm.marqueeText ||
                  '✨ FREE DELIVERY ACROSS KARACHI ON ORDERS OVER RS. 5,000  •  GENUINE 400 GSM WATERPROOF COTTON CANVAS  •  READY TO HANG WITH SOLID PINEWOOD STRETCHERS  •  WHATSAPP CONSULTATION AVAILABLE 7 DAYS A WEEK'
                }
                onChange={(e) => setSettingsForm({ ...settingsForm, marqueeText: e.target.value })}
                className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2.5 outline-none font-semibold text-stone-800"
              />
            </div>
          </div>
        </div>

        {/* 4. SECURITY PIN */}
        <div className="bg-amber-50/70 p-6 sm:p-8 rounded-3xl border border-amber-200 shadow-xs space-y-4">
          <div className="flex items-center gap-2.5 text-stone-900">
            <div className="w-9 h-9 rounded-xl bg-[#121212] text-[#F5C542] flex items-center justify-center">
              <KeyRound className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-stone-900">Admin Security PIN</h4>
              <p className="text-xs text-stone-600">
                The PIN required to log in to this admin portal. Default system PIN is <strong className="font-mono text-stone-900">1980</strong>.
              </p>
            </div>
          </div>

          <div className="max-w-xs">
            <label className="block text-xs font-bold text-stone-800 mb-1">Master Admin PIN</label>
            <input
              type="text"
              maxLength={8}
              value={settingsForm.adminPin || '1980'}
              onChange={(e) => setSettingsForm({ ...settingsForm, adminPin: e.target.value })}
              className="w-full bg-white border-2 border-stone-300 focus:border-[#121212] rounded-xl px-4 py-2.5 font-mono text-lg font-bold text-stone-900 outline-none"
            />
          </div>
        </div>

        {/* 5. WHATSAPP & CONTACTS */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-stone-200 shadow-xs space-y-6">
          <h4 className="font-serif font-bold text-base text-stone-900 flex items-center gap-2">
            <Phone className="w-4 h-4 text-[#25D366]" />
            WhatsApp & Contact Channels
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 text-xs">
            <div>
              <label className="block font-bold text-stone-700 mb-1">
                WhatsApp API Number (e.g. 923212810030)
              </label>
              <input
                type="text"
                value={settingsForm.whatsappNumber}
                onChange={(e) => setSettingsForm({ ...settingsForm, whatsappNumber: e.target.value })}
                className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2.5 outline-none font-mono"
              />
            </div>

            <div>
              <label className="block font-bold text-stone-700 mb-1">
                Formatted Public Phone (e.g. +92 321 2810030)
              </label>
              <input
                type="text"
                value={settingsForm.formattedPhone}
                onChange={(e) => setSettingsForm({ ...settingsForm, formattedPhone: e.target.value })}
                className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2.5 outline-none"
              />
            </div>

            <div>
              <label className="block font-bold text-stone-700 mb-1">Support Email</label>
              <input
                type="email"
                value={settingsForm.email}
                onChange={(e) => setSettingsForm({ ...settingsForm, email: e.target.value })}
                className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2.5 outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs">
            <div>
              <label className="block font-bold text-stone-700 mb-1">Workshop Address (Karachi)</label>
              <input
                type="text"
                value={settingsForm.address}
                onChange={(e) => setSettingsForm({ ...settingsForm, address: e.target.value })}
                className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2.5 outline-none"
              />
            </div>

            <div>
              <label className="block font-bold text-stone-700 mb-1">Operating Hours</label>
              <input
                type="text"
                value={settingsForm.openingHours}
                onChange={(e) => setSettingsForm({ ...settingsForm, openingHours: e.target.value })}
                className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2.5 outline-none"
              />
            </div>
          </div>
        </div>

        {/* 6. KARACHI DELIVERY RATES */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-stone-200 shadow-xs space-y-6">
          <h4 className="font-serif font-bold text-base text-stone-900 flex items-center gap-2">
            <MapPin className="w-4 h-4 text-red-500" />
            Karachi City Delivery Rates & COD Rules
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 text-xs">
            <div>
              <label className="block font-bold text-stone-700 mb-1">Standard Delivery Fee (Rs.)</label>
              <input
                type="number"
                value={settingsForm.deliveryKarachi}
                onChange={(e) => setSettingsForm({ ...settingsForm, deliveryKarachi: Number(e.target.value) })}
                className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2.5 outline-none font-bold"
              />
            </div>

            <div>
              <label className="block font-bold text-stone-700 mb-1">Free Delivery Minimum Order (Rs.)</label>
              <input
                type="number"
                value={settingsForm.freeDeliveryThreshold}
                onChange={(e) => setSettingsForm({ ...settingsForm, freeDeliveryThreshold: Number(e.target.value) })}
                className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2.5 outline-none font-bold"
              />
            </div>

            <div>
              <label className="block font-bold text-stone-700 mb-1">Delivery Time Estimate</label>
              <input
                type="text"
                value={settingsForm.deliveryTimeline}
                onChange={(e) => setSettingsForm({ ...settingsForm, deliveryTimeline: e.target.value })}
                className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2.5 outline-none"
              />
            </div>
          </div>
        </div>

        {/* 7. BANK & MOBILE WALLETS */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-stone-200 shadow-xs space-y-6">
          <h4 className="font-serif font-bold text-base text-stone-900 flex items-center gap-2">
            <CreditCard className="w-4 h-4 text-emerald-600" />
            Direct Bank Transfer & Mobile Wallet Information
          </h4>
          <p className="text-xs text-stone-500">
            These accounts are displayed on the checkout receipt for customers choosing direct bank or mobile wallet transfer.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 text-xs">
            <div className="bg-[#FAF8F5] p-4 rounded-2xl border border-stone-200 space-y-3">
              <span className="font-bold text-stone-900 block">Bank Account Transfer</span>
              <div>
                <label className="block text-[10px] uppercase font-bold text-stone-500 mb-1">Bank Name</label>
                <input
                  type="text"
                  value={settingsForm.bankDetails.bankName}
                  onChange={(e) =>
                    setSettingsForm({
                      ...settingsForm,
                      bankDetails: { ...settingsForm.bankDetails, bankName: e.target.value },
                    })
                  }
                  className="w-full bg-white border border-stone-300 rounded-xl px-3 py-2 outline-none"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase font-bold text-stone-500 mb-1">Account Title</label>
                <input
                  type="text"
                  value={settingsForm.bankDetails.accountTitle}
                  onChange={(e) =>
                    setSettingsForm({
                      ...settingsForm,
                      bankDetails: { ...settingsForm.bankDetails, accountTitle: e.target.value },
                    })
                  }
                  className="w-full bg-white border border-stone-300 rounded-xl px-3 py-2 outline-none"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase font-bold text-stone-500 mb-1">Account Number / IBAN</label>
                <input
                  type="text"
                  value={settingsForm.bankDetails.accountNumber}
                  onChange={(e) =>
                    setSettingsForm({
                      ...settingsForm,
                      bankDetails: { ...settingsForm.bankDetails, accountNumber: e.target.value },
                    })
                  }
                  className="w-full bg-white border border-stone-300 rounded-xl px-3 py-2 outline-none font-mono"
                />
              </div>
            </div>

            <div className="bg-[#FAF8F5] p-4 rounded-2xl border border-stone-200 space-y-3">
              <span className="font-bold text-stone-900 block">JazzCash</span>
              <div>
                <label className="block text-[10px] uppercase font-bold text-stone-500 mb-1">Mobile Number</label>
                <input
                  type="text"
                  value={settingsForm.jazzCashDetails.mobileNumber}
                  onChange={(e) =>
                    setSettingsForm({
                      ...settingsForm,
                      jazzCashDetails: { ...settingsForm.jazzCashDetails, mobileNumber: e.target.value },
                    })
                  }
                  className="w-full bg-white border border-stone-300 rounded-xl px-3 py-2 outline-none font-mono"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase font-bold text-stone-500 mb-1">Account Title</label>
                <input
                  type="text"
                  value={settingsForm.jazzCashDetails.accountTitle}
                  onChange={(e) =>
                    setSettingsForm({
                      ...settingsForm,
                      jazzCashDetails: { ...settingsForm.jazzCashDetails, accountTitle: e.target.value },
                    })
                  }
                  className="w-full bg-white border border-stone-300 rounded-xl px-3 py-2 outline-none"
                />
              </div>
            </div>

            <div className="bg-[#FAF8F5] p-4 rounded-2xl border border-stone-200 space-y-3">
              <span className="font-bold text-stone-900 block">EasyPaisa</span>
              <div>
                <label className="block text-[10px] uppercase font-bold text-stone-500 mb-1">Mobile Number</label>
                <input
                  type="text"
                  value={settingsForm.easyPaisaDetails.mobileNumber}
                  onChange={(e) =>
                    setSettingsForm({
                      ...settingsForm,
                      easyPaisaDetails: { ...settingsForm.easyPaisaDetails, mobileNumber: e.target.value },
                    })
                  }
                  className="w-full bg-white border border-stone-300 rounded-xl px-3 py-2 outline-none font-mono"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase font-bold text-stone-500 mb-1">Account Title</label>
                <input
                  type="text"
                  value={settingsForm.easyPaisaDetails.accountTitle}
                  onChange={(e) =>
                    setSettingsForm({
                      ...settingsForm,
                      easyPaisaDetails: { ...settingsForm.easyPaisaDetails, accountTitle: e.target.value },
                    })
                  }
                  className="w-full bg-white border border-stone-300 rounded-xl px-3 py-2 outline-none"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="bg-[#121212] hover:bg-stone-800 text-white px-8 py-3 rounded-xl text-xs font-bold shadow-lg transition-all"
          >
            Save All Configurations
          </button>
        </div>
      </form>
    </div>
  );
};
