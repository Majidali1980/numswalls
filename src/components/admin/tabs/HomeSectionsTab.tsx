import React, { useState } from 'react';
import { useStore } from '../../../context/StoreContext';
import { HomeSection, HomeSectionType } from '../../../types';
import {
  Layers,
  ArrowUp,
  ArrowDown,
  CheckCircle2,
  XCircle,
  Edit2,
  Trash2,
  Plus,
  Eye,
  Sliders,
  Info,
} from 'lucide-react';

export const HomeSectionsTab: React.FC = () => {
  const {
    homeSections,
    addHomeSection,
    updateHomeSection,
    deleteHomeSection,
    moveHomeSection,
    toggleHomeSection,
  } = useStore();

  const [showAddModal, setShowAddModal] = useState(false);
  const [isEditing, setIsEditing] = useState<string | null>(null);

  const [formData, setFormData] = useState<Partial<HomeSection>>({
    type: 'custom',
    title: '',
    subtitle: '',
    isActive: true,
  });

  const sortedSections = [...homeSections].sort((a, b) => a.order - b.order);

  const sectionTypeOptions: { type: HomeSectionType; label: string; recommendedDimensions: string }[] = [
    { type: 'hero-carousel', label: 'Full Width Hero Carousel', recommendedDimensions: '1920 × 800 px (Horizontal Banner)' },
    { type: 'new-arrivals', label: 'Auto-Scrolling New Arrivals Carousel', recommendedDimensions: '1200 × 1500 px (Product Artwork)' },
    { type: 'categories', label: 'Curated Categories Grid', recommendedDimensions: '800 × 1000 px (Portrait 4:5)' },
    { type: 'room-spaces', label: 'Perfect for Every Space (Living/Board/Bed)', recommendedDimensions: '1200 × 900 px (Interior Mockup)' },
    { type: 'featured-products', label: 'Trending Best Sellers Canvas Grid', recommendedDimensions: '1200 × 1500 px (300 DPI Canvas)' },
    { type: 'custom-canvas-cta', label: 'Custom Photo Canvas Spotlight Banner', recommendedDimensions: '1200 × 800 px' },
    { type: 'karachi-quality', label: '400 GSM Master Workshop Quality', recommendedDimensions: 'Icons & Vector Badges' },
    { type: 'wall-gallery', label: 'Real Karachi Homes Customer Gallery', recommendedDimensions: '1000 × 1000 px (Square / 4:3)' },
    { type: 'newsletter', label: 'VIP Newsletter & 10% Welcome Offer', recommendedDimensions: 'Full Width Box' },
    { type: 'testimonials', label: 'Verified Karachi Reviews', recommendedDimensions: 'Customer Avatars' },
    { type: 'faq', label: 'FAQ Accordion', recommendedDimensions: 'Text Based' },
    { type: 'flash-offer', label: 'Limited Time Flash Promo Banner', recommendedDimensions: '1920 × 600 px' },
  ];

  const handleOpenAdd = () => {
    setFormData({
      type: 'custom',
      title: '',
      subtitle: '',
      isActive: true,
    });
    setIsEditing(null);
    setShowAddModal(true);
  };

  const handleOpenEdit = (section: HomeSection) => {
    setFormData({ ...section });
    setIsEditing(section.id);
    setShowAddModal(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title) return;

    if (isEditing) {
      updateHomeSection(isEditing, formData);
    } else {
      addHomeSection({
        type: formData.type || 'custom',
        title: formData.title || 'Custom Section',
        subtitle: formData.subtitle || '',
        order: homeSections.length + 1,
        isActive: formData.isActive ?? true,
      });
    }

    setShowAddModal(false);
    setIsEditing(null);
  };

  const handleDelete = (id: string, name: string) => {
    if (window.confirm(`Are you sure you want to remove section "${name}" from homepage layout?`)) {
      deleteHomeSection(id);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-stone-200 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-600 flex items-center justify-center">
              <Layers className="w-4 h-4" />
            </div>
            <h2 className="font-serif font-bold text-xl text-stone-900">
              Homepage Layout Sections & Reordering
            </h2>
          </div>
          <p className="text-xs text-stone-500 mt-1">
            Toggle visibility ON/OFF, move sections UP or DOWN, rename titles, and add new sections to the storefront.
          </p>
        </div>

        <button
          id="btn-add-new-home-section"
          onClick={handleOpenAdd}
          className="inline-flex items-center gap-2 bg-stone-900 hover:bg-amber-600 text-white px-4 py-2.5 rounded-xl font-bold text-xs shadow transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" /> Add Home Section
        </button>
      </div>

      {/* Image Size Reference Guide */}
      <div className="bg-stone-900 text-white rounded-2xl p-5 border border-stone-800 shadow-sm space-y-2">
        <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider">
          <Info className="w-4 h-4" /> Upload Sizing Guide for Entire Site
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs text-stone-300 pt-1">
          <div className="p-2.5 rounded-xl bg-stone-800/80 border border-stone-700">
            <div className="text-amber-300 font-semibold">Hero Carousel</div>
            <div className="text-[11px] text-stone-400">1920 × 800 px (300 DPI)</div>
          </div>
          <div className="p-2.5 rounded-xl bg-stone-800/80 border border-stone-700">
            <div className="text-amber-300 font-semibold">Categories</div>
            <div className="text-[11px] text-stone-400">800 × 1000 px (Portrait)</div>
          </div>
          <div className="p-2.5 rounded-xl bg-stone-800/80 border border-stone-700">
            <div className="text-amber-300 font-semibold">Product Artworks</div>
            <div className="text-[11px] text-stone-400">1200 × 1500 px (400 GSM)</div>
          </div>
          <div className="p-2.5 rounded-xl bg-stone-800/80 border border-stone-700">
            <div className="text-amber-300 font-semibold">Room & Gallery Mockups</div>
            <div className="text-[11px] text-stone-400">1200 × 900 px (4:3 ratio)</div>
          </div>
        </div>
      </div>

      {/* Sections List */}
      <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-xs">
        <div className="divide-y divide-stone-100">
          {sortedSections.map((section, idx) => {
            const isFirst = idx === 0;
            const isLast = idx === sortedSections.length - 1;
            const matchedInfo = sectionTypeOptions.find((o) => o.type === section.type);

            return (
              <div
                key={section.id}
                className="p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:bg-stone-50/60 transition-colors"
              >
                {/* Left Drag/Order & Info */}
                <div className="flex items-center gap-3 sm:gap-4 flex-1">
                  <div className="w-8 h-8 rounded-lg bg-stone-100 border border-stone-200 flex items-center justify-center font-mono font-bold text-stone-700 text-xs shrink-0">
                    {idx + 1}
                  </div>

                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className="font-serif font-bold text-stone-900 text-sm sm:text-base">
                        {section.title}
                      </h4>
                      <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200">
                        {section.type}
                      </span>
                    </div>

                    <p className="text-xs text-stone-500 mt-0.5">
                      {section.subtitle || 'No subtitle configured'}
                    </p>

                    {matchedInfo && (
                      <div className="text-[11px] text-stone-400 mt-1">
                        Recommended Asset: <strong className="text-stone-600">{matchedInfo.recommendedDimensions}</strong>
                      </div>
                    )}
                  </div>
                </div>

                {/* Right Re-ordering & Toggler Controls */}
                <div className="flex items-center gap-2 self-end sm:self-center">
                  {/* Up / Down Controls */}
                  <div className="flex items-center bg-stone-100 rounded-xl p-1 border border-stone-200">
                    <button
                      id={`btn-move-up-${section.id}`}
                      disabled={isFirst}
                      onClick={() => moveHomeSection(section.id, 'up')}
                      className="p-1.5 rounded-lg text-stone-700 hover:text-stone-950 hover:bg-white disabled:opacity-30 disabled:hover:bg-transparent transition-all cursor-pointer"
                      title="Move Section Up"
                    >
                      <ArrowUp className="w-4 h-4" />
                    </button>
                    <button
                      id={`btn-move-down-${section.id}`}
                      disabled={isLast}
                      onClick={() => moveHomeSection(section.id, 'down')}
                      className="p-1.5 rounded-lg text-stone-700 hover:text-stone-950 hover:bg-white disabled:opacity-30 disabled:hover:bg-transparent transition-all cursor-pointer"
                      title="Move Section Down"
                    >
                      <ArrowDown className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Active / Inactive Toggler */}
                  <button
                    id={`btn-toggle-section-${section.id}`}
                    onClick={() => toggleHomeSection(section.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
                      section.isActive
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100'
                        : 'bg-stone-100 text-stone-500 border border-stone-200 hover:bg-stone-200'
                    }`}
                  >
                    {section.isActive ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" /> Visible
                      </>
                    ) : (
                      <>
                        <XCircle className="w-3.5 h-3.5" /> Hidden
                      </>
                    )}
                  </button>

                  {/* Edit Title Button */}
                  <button
                    onClick={() => handleOpenEdit(section)}
                    className="p-2 rounded-xl text-stone-600 hover:text-stone-950 hover:bg-stone-100 border border-stone-200 transition-colors cursor-pointer"
                    title="Edit Title & Details"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>

                  {/* Delete Button */}
                  <button
                    onClick={() => handleDelete(section.id, section.title)}
                    className="p-2 rounded-xl text-red-500 hover:text-red-700 hover:bg-red-50 border border-red-200 transition-colors cursor-pointer"
                    title="Delete Section"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Add / Edit Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-stone-200 max-w-lg w-full p-6 shadow-2xl animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between pb-4 border-b border-stone-100">
              <h3 className="font-serif font-bold text-lg text-stone-900">
                {isEditing ? 'Edit Home Section' : 'Add New Home Section'}
              </h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-stone-400 hover:text-stone-600 p-1"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-4 space-y-4 text-xs">
              <div>
                <label className="block font-medium text-stone-700 mb-1">
                  Section Type *
                </label>
                <select
                  value={formData.type}
                  onChange={(e) =>
                    setFormData({ ...formData, type: e.target.value as HomeSectionType })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-stone-300 text-stone-900 focus:outline-none focus:border-amber-500"
                >
                  {sectionTypeOptions.map((opt) => (
                    <option key={opt.type} value={opt.type}>
                      {opt.label} ({opt.recommendedDimensions})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-medium text-stone-700 mb-1">
                  Section Title *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Perfect for Every Space / New Arrivals"
                  value={formData.title || ''}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-stone-300 text-stone-900 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block font-medium text-stone-700 mb-1">
                  Subtitle / Description
                </label>
                <textarea
                  rows={2}
                  placeholder="e.g. Curated artworks designed to elevate your interior walls."
                  value={formData.subtitle || ''}
                  onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-stone-300 text-stone-900 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="section-is-active"
                  checked={formData.isActive ?? true}
                  onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                  className="rounded text-amber-500 focus:ring-amber-400"
                />
                <label htmlFor="section-is-active" className="text-stone-700 font-medium cursor-pointer">
                  Active (Render on storefront homepage)
                </label>
              </div>

              <div className="flex items-center justify-end gap-2 pt-4 border-t border-stone-100">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl border border-stone-300 text-stone-700 font-bold hover:bg-stone-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-stone-900 hover:bg-amber-600 text-white font-bold transition-colors cursor-pointer shadow"
                >
                  {isEditing ? 'Save Changes' : 'Add Section to Layout'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
