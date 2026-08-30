import React, { useState } from 'react';
import {
  Save,
  Tag,
  Image as ImageIcon,
  Sparkles,
  CheckCircle2,
  Plus,
  Trash2,
  MoveUp,
  MoveDown,
  Eye,
  EyeOff,
  Layers,
  Edit2,
  Upload,
  ArrowRight,
} from 'lucide-react';
import { useStore } from '../../../context/StoreContext';
import { HeroSlide, HomeSection } from '../../../types';

export const HomepageTab: React.FC = () => {
  const {
    heroSlides,
    addHeroSlide,
    updateHeroSlide,
    deleteHeroSlide,
    reorderHeroSlides,
    homeSections,
    updateHomeSection,
    toggleHomeSection,
    reorderHomeSections,
    addHomeSection,
    deleteHomeSection,
    homepageContent,
    updateHomepageContent,
    showToast,
  } = useStore();

  const [flashOfferForm, setFlashOfferForm] = useState(homepageContent.flashOffer);

  // Modal / Form state for Hero Slide
  const [editingSlide, setEditingSlide] = useState<HeroSlide | null>(null);
  const [isSlideModalOpen, setIsSlideModalOpen] = useState(false);

  // Modal / Form state for Custom Home Section
  const [editingSection, setEditingSection] = useState<HomeSection | null>(null);
  const [isSectionModalOpen, setIsSectionModalOpen] = useState(false);

  const handleSaveFlash = (e: React.FormEvent) => {
    e.preventDefault();
    updateHomepageContent({
      ...homepageContent,
      flashOffer: flashOfferForm,
    });
    showToast('Flash announcement bar updated successfully', 'success');
  };

  const handleOpenNewSlide = () => {
    setEditingSlide({
      id: '',
      badge: 'Karachi Master Artisan Collection',
      headline: 'Transform Your Space With Luxury Canvas Art',
      subheadline: 'Museum-grade 400 GSM artist canvas with pinewood stretchers.',
      supportingText: 'Delivered ready to hang across Karachi with cash on delivery.',
      imageUrl: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=1920&q=85',
      primaryCtaText: 'Explore Canvas Gallery',
      primaryCtaLink: 'shop',
      secondaryCtaText: 'Upload Custom Photo',
      secondaryCtaLink: 'custom',
      trustPoints: ['400 GSM Heavy Canvas', 'Karachi Doorstep Delivery', 'Cash on Delivery Available', 'Fade Resistant 50+ Yrs'],
      isActive: true,
      order: heroSlides.length + 1,
      alignment: 'left',
    });
    setIsSlideModalOpen(true);
  };

  const handleSaveSlideModal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSlide) return;
    if (!editingSlide.headline.trim() || !editingSlide.imageUrl.trim()) {
      showToast('Please provide a headline and image URL for the slide', 'error');
      return;
    }

    if (editingSlide.id) {
      updateHeroSlide(editingSlide.id, editingSlide);
      showToast('Hero slide updated successfully', 'success');
    } else {
      addHeroSlide(editingSlide);
      showToast('New hero slide created successfully', 'success');
    }
    setIsSlideModalOpen(false);
    setEditingSlide(null);
  };

  const handleImageFileUpload = (e: React.ChangeEvent<HTMLInputElement>, target: 'slide' | 'section') => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (loadEvt) => {
      const dataUrl = loadEvt.target?.result as string;
      if (target === 'slide' && editingSlide) {
        setEditingSlide({ ...editingSlide, imageUrl: dataUrl });
      } else if (target === 'section' && editingSection) {
        setEditingSection({ ...editingSection, image: dataUrl });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleOpenNewSection = () => {
    setEditingSection({
      id: '',
      type: 'customBanner',
      title: 'Special Ramadan & Wedding Season Collection',
      subtitle: 'Exclusive Handcrafted Editions',
      content: 'Upgrade your living room wall with our hand-finished gold leaf Islamic calligraphy collection.',
      buttonText: 'Shop Special Edition',
      buttonLink: 'shop',
      isActive: true,
      order: homeSections.length + 1,
    });
    setIsSectionModalOpen(true);
  };

  const handleSaveSectionModal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSection) return;
    if (!editingSection.title.trim()) {
      showToast('Please enter a section title', 'error');
      return;
    }

    if (editingSection.id && !editingSection.id.startsWith('new-')) {
      updateHomeSection(editingSection.id, editingSection);
      showToast('Homepage section updated successfully', 'success');
    } else {
      addHomeSection(editingSection);
      showToast('New homepage section added successfully', 'success');
    }
    setIsSectionModalOpen(false);
    setEditingSection(null);
  };

  return (
    <div className="space-y-10">
      {/* 1. FULL WIDTH-TO-WIDTH HERO CAROUSEL CRUD MANAGER */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-stone-200 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-stone-200">
          <div>
            <h3 className="font-serif font-bold text-xl text-stone-900 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#E5A922]" />
              Full Width-to-Width Hero Carousel Slides
            </h3>
            <p className="text-xs text-stone-500 mt-0.5">
              Manage the auto-scrolling hero slides on the homepage. Recommended image size:{' '}
              <strong className="text-stone-800">1920 × 800 px (Landscape 21:9 or 16:9)</strong>
            </p>
          </div>

          <button
            onClick={handleOpenNewSlide}
            className="inline-flex items-center gap-2 bg-[#121212] hover:bg-stone-800 text-white px-5 py-2.5 rounded-xl text-xs font-bold shadow transition-all shrink-0"
          >
            <Plus className="w-4 h-4 text-[#F5C542]" /> Add New Hero Slide
          </button>
        </div>

        {/* Slides List */}
        <div className="space-y-4">
          {heroSlides.map((slide, index) => (
            <div
              key={slide.id}
              className={`p-4 sm:p-5 rounded-2xl border transition-all ${
                slide.isActive
                  ? 'bg-white border-stone-200 shadow-xs'
                  : 'bg-stone-50/80 border-stone-200/50 opacity-60'
              }`}
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  {/* Slide Thumbnail */}
                  <div className="relative w-28 sm:w-36 h-16 sm:h-20 rounded-xl overflow-hidden bg-stone-900 shrink-0 border border-stone-200">
                    <img
                      src={slide.imageUrl}
                      alt={slide.headline}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-1 left-1 bg-black/70 text-[10px] font-bold text-white px-1.5 py-0.5 rounded">
                      #{index + 1}
                    </div>
                  </div>

                  <div>
                    <span className="text-[10px] uppercase font-bold text-[#B8860B] tracking-wider block">
                      {slide.badge || 'Hero Slide'}
                    </span>
                    <h4 className="font-serif font-bold text-sm sm:text-base text-stone-900 line-clamp-1">
                      {slide.headline}
                    </h4>
                    <p className="text-xs text-stone-500 line-clamp-1 mt-0.5 max-w-lg">
                      {slide.subheadline || slide.supportingText}
                    </p>
                    <div className="flex items-center gap-3 mt-1.5 text-[11px] text-stone-400">
                      <span>Primary CTA: <strong className="text-stone-700">{slide.primaryCtaText}</strong></span>
                      <span>•</span>
                      <span>Align: <strong className="text-stone-700 uppercase">{slide.alignment || 'left'}</strong></span>
                    </div>
                  </div>
                </div>

                {/* Actions: Reorder Up/Down, Edit, Toggle, Delete */}
                <div className="flex items-center gap-1.5 self-end md:self-center shrink-0">
                  <button
                    onClick={() => reorderHeroSlides(slide.id, 'up')}
                    disabled={index === 0}
                    title="Move Slide Earlier"
                    className="p-2 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 disabled:opacity-30 disabled:pointer-events-none transition-colors"
                  >
                    <MoveUp className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => reorderHeroSlides(slide.id, 'down')}
                    disabled={index === heroSlides.length - 1}
                    title="Move Slide Later"
                    className="p-2 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 disabled:opacity-30 disabled:pointer-events-none transition-colors"
                  >
                    <MoveDown className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => {
                      updateHeroSlide(slide.id, { isActive: !slide.isActive });
                      showToast(`Slide ${slide.isActive ? 'disabled' : 'activated'}`, 'info');
                    }}
                    title={slide.isActive ? 'Disable Slide' : 'Enable Slide'}
                    className={`p-2 rounded-lg transition-colors ${
                      slide.isActive
                        ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                        : 'bg-stone-200 text-stone-600 hover:bg-stone-300'
                    }`}
                  >
                    {slide.isActive ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                  </button>

                  <button
                    onClick={() => {
                      setEditingSlide(slide);
                      setIsSlideModalOpen(true);
                    }}
                    title="Edit Slide Content"
                    className="p-2 rounded-lg bg-amber-50 text-amber-800 hover:bg-amber-100 transition-colors"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => {
                      if (confirm('Are you sure you want to delete this hero slide?')) {
                        deleteHeroSlide(slide.id);
                        showToast('Hero slide deleted', 'info');
                      }
                    }}
                    title="Delete Slide"
                    className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 2. HOMEPAGE SECTIONS TOGGLER & REORDERER (CRUD) */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-stone-200 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-stone-200">
          <div>
            <h3 className="font-serif font-bold text-xl text-stone-900 flex items-center gap-2">
              <Layers className="w-5 h-5 text-[#E5A922]" />
              Homepage Layout & Sections Manager
            </h3>
            <p className="text-xs text-stone-500 mt-0.5">
              Toggle sections on/off, reorder up or down, or add custom promotional announcement sections.
            </p>
          </div>

          <button
            onClick={handleOpenNewSection}
            className="inline-flex items-center gap-2 bg-[#121212] hover:bg-stone-800 text-white px-5 py-2.5 rounded-xl text-xs font-bold shadow transition-all shrink-0"
          >
            <Plus className="w-4 h-4 text-[#F5C542]" /> Add Custom Section
          </button>
        </div>

        <div className="space-y-3">
          {homeSections.map((section, index) => (
            <div
              key={section.id}
              className={`p-4 rounded-2xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                section.isActive
                  ? 'bg-white border-stone-200 shadow-xs'
                  : 'bg-stone-50 border-stone-200/50 opacity-50'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-lg bg-[#FAF8F5] text-stone-600 border border-stone-300 flex items-center justify-center font-bold text-xs shrink-0">
                  {index + 1}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-bold text-sm text-stone-900">{section.title}</h4>
                    <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 bg-stone-100 text-stone-600 rounded">
                      {section.type}
                    </span>
                  </div>
                  {section.subtitle && (
                    <p className="text-xs text-stone-500">{section.subtitle}</p>
                  )}
                </div>
              </div>

              {/* Toggler & Reorder Buttons */}
              <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                <button
                  onClick={() => reorderHomeSections(section.id, 'up')}
                  disabled={index === 0}
                  title="Move Section Up"
                  className="p-2 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 disabled:opacity-30 disabled:pointer-events-none transition-colors"
                >
                  <MoveUp className="w-4 h-4" />
                </button>

                <button
                  onClick={() => reorderHomeSections(section.id, 'down')}
                  disabled={index === homeSections.length - 1}
                  title="Move Section Down"
                  className="p-2 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 disabled:opacity-30 disabled:pointer-events-none transition-colors"
                >
                  <MoveDown className="w-4 h-4" />
                </button>

                <button
                  onClick={() => {
                    toggleHomeSection(section.id);
                    showToast(`Section ${section.isActive ? 'hidden' : 'visible'} on storefront`, 'info');
                  }}
                  title={section.isActive ? 'Hide Section' : 'Show Section'}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    section.isActive
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : 'bg-stone-200 text-stone-600 border border-stone-300'
                  }`}
                >
                  {section.isActive ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                  <span>{section.isActive ? 'Active' : 'Hidden'}</span>
                </button>

                {section.type === 'customBanner' && (
                  <>
                    <button
                      onClick={() => {
                        setEditingSection(section);
                        setIsSectionModalOpen(true);
                      }}
                      title="Edit Custom Section"
                      className="p-2 rounded-lg bg-amber-50 text-amber-800 hover:bg-amber-100 transition-colors"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() => {
                        if (confirm(`Delete section "${section.title}"?`)) {
                          deleteHomeSection(section.id);
                          showToast('Custom section deleted', 'info');
                        }
                      }}
                      title="Delete Custom Section"
                      className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. STOREWIDE FLASH ANNOUNCEMENT CMS */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-stone-200 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-stone-200">
          <div>
            <h3 className="font-serif font-bold text-xl text-stone-900 flex items-center gap-2">
              <Tag className="w-5 h-5 text-amber-600" />
              Flash Promotion Banner & Offer
            </h3>
            <p className="text-xs text-stone-500">
              Manage the high-conversion promo banner on the homepage.
            </p>
          </div>

          <button
            onClick={handleSaveFlash}
            className="inline-flex items-center gap-2 bg-[#121212] hover:bg-stone-800 text-white px-5 py-2.5 rounded-xl text-xs font-bold shadow transition-all shrink-0"
          >
            <Save className="w-4 h-4 text-[#F5C542]" /> Save Flash Promo
          </button>
        </div>

        <form onSubmit={handleSaveFlash} className="space-y-4 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block font-bold text-stone-700 mb-1">Tag Pill</label>
              <input
                type="text"
                value={flashOfferForm.tag || 'Limited Time Flash Offer'}
                onChange={(e) => setFlashOfferForm({ ...flashOfferForm, tag: e.target.value })}
                className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2.5 outline-none font-bold"
              />
            </div>

            <div>
              <label className="block font-bold text-stone-700 mb-1">Headline</label>
              <input
                type="text"
                value={flashOfferForm.headline}
                onChange={(e) => setFlashOfferForm({ ...flashOfferForm, headline: e.target.value })}
                className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2.5 outline-none font-bold"
              />
            </div>

            <div>
              <label className="block font-bold text-stone-700 mb-1">Discount Text</label>
              <input
                type="text"
                value={flashOfferForm.discountText}
                onChange={(e) => setFlashOfferForm({ ...flashOfferForm, discountText: e.target.value })}
                className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2.5 outline-none font-bold text-amber-700"
              />
            </div>
          </div>

          <div>
            <label className="block font-bold text-stone-700 mb-1">Description</label>
            <textarea
              rows={2}
              value={flashOfferForm.description}
              onChange={(e) => setFlashOfferForm({ ...flashOfferForm, description: e.target.value })}
              className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2 outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-bold text-stone-700 mb-1">Button Text</label>
              <input
                type="text"
                value={flashOfferForm.buttonText}
                onChange={(e) => setFlashOfferForm({ ...flashOfferForm, buttonText: e.target.value })}
                className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2.5 outline-none font-semibold"
              />
            </div>

            <div className="flex items-center pt-5">
              <label className="flex items-center gap-2 font-bold text-stone-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={flashOfferForm.enabled}
                  onChange={(e) => setFlashOfferForm({ ...flashOfferForm, enabled: e.target.checked })}
                  className="w-4 h-4 rounded text-stone-900"
                />
                Show Flash Promotion Banner on Homepage
              </label>
            </div>
          </div>
        </form>
      </div>

      {/* MODAL: HERO SLIDE EDITOR */}
      {isSlideModalOpen && editingSlide && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-3xl w-full p-6 sm:p-8 shadow-2xl border border-stone-200 my-8 space-y-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-stone-200">
              <h3 className="font-serif font-bold text-xl text-stone-900">
                {editingSlide.id ? 'Edit Hero Carousel Slide' : 'Create New Hero Carousel Slide'}
              </h3>
              <button
                onClick={() => setIsSlideModalOpen(false)}
                className="text-stone-400 hover:text-stone-700 text-lg font-bold p-1"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveSlideModal} className="space-y-4 text-xs">
              {/* Image URL & File Upload with Recommended Size Mention */}
              <div className="bg-amber-50/60 p-4 rounded-2xl border border-amber-200 space-y-3">
                <div className="flex items-center justify-between">
                  <label className="block font-bold text-stone-900">
                    Hero Slide Image <span className="text-amber-800 font-normal">(Recommended Size: 1920 × 800 px)</span>
                  </label>
                  <span className="text-[10px] font-bold uppercase text-[#B8860B] bg-white px-2 py-0.5 rounded border border-amber-200">
                    Landscape 21:9 or 16:9
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-stone-600 mb-1">Image URL</label>
                    <input
                      type="text"
                      placeholder="https://..."
                      value={editingSlide.imageUrl}
                      onChange={(e) => setEditingSlide({ ...editingSlide, imageUrl: e.target.value })}
                      className="w-full bg-white border border-stone-300 rounded-xl px-3 py-2 outline-none font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-stone-600 mb-1">Or Upload from Device</label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageFileUpload(e, 'slide')}
                      className="w-full text-xs file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-[#121212] file:text-white hover:file:bg-stone-800 cursor-pointer"
                    />
                  </div>
                </div>

                {editingSlide.imageUrl && (
                  <div className="mt-2 w-full h-32 rounded-xl overflow-hidden bg-stone-900 border border-stone-300">
                    <img
                      src={editingSlide.imageUrl}
                      alt="Preview"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-stone-700 mb-1">Pill Badge Text</label>
                  <input
                    type="text"
                    value={editingSlide.badge}
                    onChange={(e) => setEditingSlide({ ...editingSlide, badge: e.target.value })}
                    className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2.5 outline-none font-semibold"
                  />
                </div>

                <div>
                  <label className="block font-bold text-stone-700 mb-1">Content Alignment</label>
                  <select
                    value={editingSlide.alignment || 'left'}
                    onChange={(e) => setEditingSlide({ ...editingSlide, alignment: e.target.value as any })}
                    className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2.5 outline-none"
                  >
                    <option value="left">Left Aligned</option>
                    <option value="center">Center Aligned</option>
                    <option value="right">Right Aligned</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-stone-700 mb-1">Headline</label>
                <input
                  type="text"
                  value={editingSlide.headline}
                  onChange={(e) => setEditingSlide({ ...editingSlide, headline: e.target.value })}
                  className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2.5 outline-none font-serif font-bold text-sm"
                  required
                />
              </div>

              <div>
                <label className="block font-bold text-stone-700 mb-1">Subheadline</label>
                <input
                  type="text"
                  value={editingSlide.subheadline}
                  onChange={(e) => setEditingSlide({ ...editingSlide, subheadline: e.target.value })}
                  className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2.5 outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-stone-700 mb-1">Supporting Paragraph</label>
                <textarea
                  rows={2}
                  value={editingSlide.supportingText}
                  onChange={(e) => setEditingSlide({ ...editingSlide, supportingText: e.target.value })}
                  className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2 outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-stone-700 mb-1">Primary CTA Button</label>
                  <input
                    type="text"
                    value={editingSlide.primaryCtaText}
                    onChange={(e) => setEditingSlide({ ...editingSlide, primaryCtaText: e.target.value })}
                    className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2.5 outline-none font-semibold"
                  />
                </div>

                <div>
                  <label className="block font-bold text-stone-700 mb-1">Secondary CTA Button</label>
                  <input
                    type="text"
                    value={editingSlide.secondaryCtaText}
                    onChange={(e) => setEditingSlide({ ...editingSlide, secondaryCtaText: e.target.value })}
                    className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2.5 outline-none font-semibold"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-stone-200">
                <button
                  type="button"
                  onClick={() => setIsSlideModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl border border-stone-300 text-stone-700 hover:bg-stone-100 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-[#121212] hover:bg-stone-800 text-white px-7 py-2.5 rounded-xl font-bold shadow-lg"
                >
                  Save Hero Slide
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: CUSTOM HOMEPAGE SECTION EDITOR */}
      {isSectionModalOpen && editingSection && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-stone-200 space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-stone-200">
              <h3 className="font-serif font-bold text-xl text-stone-900">
                {editingSection.id ? 'Edit Custom Homepage Section' : 'Add New Custom Homepage Section'}
              </h3>
              <button
                onClick={() => setIsSectionModalOpen(false)}
                className="text-stone-400 hover:text-stone-700 text-lg font-bold p-1"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveSectionModal} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-stone-700 mb-1">Section Title</label>
                <input
                  type="text"
                  value={editingSection.title}
                  onChange={(e) => setEditingSection({ ...editingSection, title: e.target.value })}
                  className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2.5 outline-none font-bold"
                  required
                />
              </div>

              <div>
                <label className="block font-bold text-stone-700 mb-1">Subtitle / Badge</label>
                <input
                  type="text"
                  value={editingSection.subtitle || ''}
                  onChange={(e) => setEditingSection({ ...editingSection, subtitle: e.target.value })}
                  className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2.5 outline-none font-semibold text-amber-700"
                />
              </div>

              <div>
                <label className="block font-bold text-stone-700 mb-1">Content / Message</label>
                <textarea
                  rows={3}
                  value={editingSection.content || ''}
                  onChange={(e) => setEditingSection({ ...editingSection, content: e.target.value })}
                  className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2 outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-stone-700 mb-1">Button Text</label>
                  <input
                    type="text"
                    value={editingSection.buttonText || ''}
                    onChange={(e) => setEditingSection({ ...editingSection, buttonText: e.target.value })}
                    className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2.5 outline-none font-semibold"
                  />
                </div>

                <div>
                  <label className="block font-bold text-stone-700 mb-1">Button Link View (e.g. shop, custom, quality)</label>
                  <input
                    type="text"
                    value={editingSection.buttonLink || ''}
                    onChange={(e) => setEditingSection({ ...editingSection, buttonLink: e.target.value })}
                    className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2.5 outline-none"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-stone-200">
                <button
                  type="button"
                  onClick={() => setIsSectionModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl border border-stone-300 text-stone-700 hover:bg-stone-100 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-[#121212] hover:bg-stone-800 text-white px-7 py-2.5 rounded-xl font-bold shadow-lg"
                >
                  Save Section
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
