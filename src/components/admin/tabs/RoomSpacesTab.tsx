import React, { useState } from 'react';
import { useStore } from '../../../context/StoreContext';
import { RoomSpace } from '../../../types';
import {
  LayoutGrid,
  Plus,
  Edit2,
  Trash2,
  Image as ImageIcon,
  CheckCircle2,
  XCircle,
  Eye,
  UploadCloud,
  Layers,
  Sparkles,
  Info,
} from 'lucide-react';

export const RoomSpacesTab: React.FC = () => {
  const { roomSpaces, addRoomSpace, updateRoomSpace, deleteRoomSpace } = useStore();
  const [showAddModal, setShowAddModal] = useState(false);
  const [isEditing, setIsEditing] = useState<string | null>(null);
  const [previewSpace, setPreviewSpace] = useState<RoomSpace | null>(null);

  const [formData, setFormData] = useState<Partial<RoomSpace>>({
    roomType: '',
    title: '',
    subtitle: '',
    recommendedSize: '24 × 36 inch',
    image: '',
    galleryImages: [],
    matchedCategory: 'Islamic Calligraphy',
    accentColor: '#B8860B',
    order: 1,
    isActive: true,
  });

  const [newGalleryUrl, setNewGalleryUrl] = useState('');

  const handleOpenAdd = () => {
    setFormData({
      roomType: '',
      title: '',
      subtitle: '',
      recommendedSize: '24 × 36 inch',
      image: '',
      galleryImages: [],
      matchedCategory: 'Islamic Calligraphy',
      accentColor: '#B8860B',
      order: roomSpaces.length + 1,
      isActive: true,
    });
    setNewGalleryUrl('');
    setIsEditing(null);
    setShowAddModal(true);
  };

  const handleOpenEdit = (space: RoomSpace) => {
    setFormData({ ...space, galleryImages: [...(space.galleryImages || [])] });
    setNewGalleryUrl('');
    setIsEditing(space.id);
    setShowAddModal(true);
  };

  const handleAddGalleryImage = () => {
    if (!newGalleryUrl.trim()) return;
    setFormData((prev) => ({
      ...prev,
      galleryImages: [...(prev.galleryImages || []), newGalleryUrl.trim()],
    }));
    setNewGalleryUrl('');
  };

  const handleRemoveGalleryImage = (idxToRemove: number) => {
    setFormData((prev) => ({
      ...prev,
      galleryImages: prev.galleryImages?.filter((_, idx) => idx !== idxToRemove) || [],
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.roomType || !formData.title || !formData.image) return;

    if (isEditing) {
      updateRoomSpace(isEditing, formData);
    } else {
      addRoomSpace({
        roomType: formData.roomType || 'Living Room',
        title: formData.title || '',
        subtitle: formData.subtitle || '',
        recommendedSize: formData.recommendedSize || '24 × 36 inch',
        image: formData.image || '',
        galleryImages: formData.galleryImages || [formData.image || ''],
        matchedCategory: formData.matchedCategory || 'Islamic Calligraphy',
        accentColor: formData.accentColor || '#B8860B',
        order: formData.order || roomSpaces.length + 1,
        isActive: formData.isActive ?? true,
      });
    }

    setShowAddModal(false);
    setIsEditing(null);
  };

  const handleDelete = (id: string, name: string) => {
    if (window.confirm(`Delete room space "${name}"?`)) {
      deleteRoomSpace(id);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-stone-200 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-600 flex items-center justify-center">
              <LayoutGrid className="w-4 h-4" />
            </div>
            <h2 className="font-serif font-bold text-xl text-stone-900">
              "Perfect for Every Space" Rooms & Wall Mockups
            </h2>
          </div>
          <p className="text-xs text-stone-500 mt-1">
            Configure living room, board room, bedroom, and hotel mockups. Add multiple preview images per room space.
          </p>
        </div>

        <button
          id="btn-add-room-space"
          onClick={handleOpenAdd}
          className="inline-flex items-center gap-2 bg-stone-900 hover:bg-amber-600 text-white px-4 py-2.5 rounded-xl font-bold text-xs shadow transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" /> Add Room Space
        </button>
      </div>

      {/* Recommended Image Sizing Guide Callout */}
      <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-4 flex items-start gap-3 text-xs text-amber-950">
        <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
        <div>
          <span className="font-bold">Recommended Image Sizing for Room Spaces:</span>
          <p className="text-[11px] text-amber-900 mt-0.5">
            Use high-resolution horizontal or square interior mockups (recommended: <strong>1200 × 900 px</strong> or <strong>1000 × 1000 px</strong>, JPG/PNG/WebP format, aspect ratio 4:3).
          </p>
        </div>
      </div>

      {/* Grid of Room Spaces */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {roomSpaces.map((space) => (
          <div
            key={space.id}
            className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-xs hover:border-amber-400 hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div>
              {/* Thumbnail */}
              <div className="relative aspect-[4/3] bg-stone-950 overflow-hidden group">
                <img
                  src={space.image}
                  alt={space.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 bg-stone-900/80 backdrop-blur-md text-amber-400 font-bold text-[10px] uppercase px-2.5 py-0.5 rounded-full border border-stone-700">
                  {space.roomType}
                </div>
                <div className="absolute bottom-3 right-3 bg-stone-900/80 backdrop-blur-md text-white text-[10px] px-2 py-0.5 rounded-full flex items-center gap-1">
                  <ImageIcon className="w-3 h-3 text-amber-400" />
                  <span>{space.galleryImages?.length || 1} Images</span>
                </div>
              </div>

              {/* Info */}
              <div className="p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif font-bold text-stone-900 text-base">
                    {space.title}
                  </h3>
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                      space.isActive
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-stone-100 text-stone-500'
                    }`}
                  >
                    {space.isActive ? 'Active' : 'Hidden'}
                  </span>
                </div>

                <p className="text-xs text-stone-500 line-clamp-2">
                  {space.subtitle}
                </p>

                <div className="pt-2 border-t border-stone-100 flex flex-wrap gap-2 text-[11px] text-stone-600">
                  <span className="bg-stone-100 px-2 py-0.5 rounded">
                    Size: <strong>{space.recommendedSize}</strong>
                  </span>
                  <span className="bg-stone-100 px-2 py-0.5 rounded">
                    Theme: <strong>{space.matchedCategory}</strong>
                  </span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="p-4 pt-2 border-t border-stone-100 flex items-center justify-between">
              <button
                onClick={() => setPreviewSpace(space)}
                className="text-xs font-semibold text-amber-600 hover:text-amber-700 inline-flex items-center gap-1 cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5" /> View Gallery ({space.galleryImages?.length || 1})
              </button>

              <div className="flex items-center gap-1">
                <button
                  onClick={() => handleOpenEdit(space)}
                  className="p-1.5 rounded-lg text-stone-600 hover:text-stone-900 hover:bg-stone-100 transition-colors cursor-pointer"
                  title="Edit Room"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => handleDelete(space.id, space.title)}
                  className="p-1.5 rounded-lg text-red-500 hover:text-red-700 hover:bg-red-50 transition-colors cursor-pointer"
                  title="Delete Room"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Preview Modal */}
      {previewSpace && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-stone-900 border border-stone-800 rounded-3xl max-w-3xl w-full p-6 text-white max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-stone-800">
              <div>
                <span className="text-[10px] text-amber-400 font-bold uppercase tracking-wider">
                  {previewSpace.roomType}
                </span>
                <h3 className="font-serif font-bold text-xl">{previewSpace.title}</h3>
              </div>
              <button
                onClick={() => setPreviewSpace(null)}
                className="text-stone-400 hover:text-white p-1"
              >
                ✕
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
              {previewSpace.galleryImages?.map((imgUrl, i) => (
                <div key={i} className="rounded-xl overflow-hidden aspect-[4/3] bg-stone-950 border border-stone-800">
                  <img src={imgUrl} alt={`Room image ${i + 1}`} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Add / Edit Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-stone-200 max-w-2xl w-full p-6 shadow-2xl animate-in fade-in zoom-in-95 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-stone-100">
              <h3 className="font-serif font-bold text-lg text-stone-900">
                {isEditing ? 'Edit Room Space' : 'Add New Room Space'}
              </h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-stone-400 hover:text-stone-600 p-1"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-4 space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium text-stone-700 mb-1">
                    Room Type Name * (e.g. Living Room, Board Room, Bedroom)
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Executive Board Room"
                    value={formData.roomType || ''}
                    onChange={(e) => setFormData({ ...formData, roomType: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 text-stone-900 focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="block font-medium text-stone-700 mb-1">
                    Display Headline *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Board Rooms & Corporate Suites"
                    value={formData.title || ''}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 text-stone-900 focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div>
                <label className="block font-medium text-stone-700 mb-1">
                  Description & Styling Guide
                </label>
                <textarea
                  rows={2}
                  placeholder="e.g. Make a commanding leadership impression with bold 30x45 inch panoramic canvas..."
                  value={formData.subtitle || ''}
                  onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-stone-300 text-stone-900 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium text-stone-700 mb-1">
                    Recommended Canvas Size
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 24 × 36 inch or 30 × 45 inch"
                    value={formData.recommendedSize || ''}
                    onChange={(e) => setFormData({ ...formData, recommendedSize: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 text-stone-900 focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="block font-medium text-stone-700 mb-1">
                    Matched Art Category
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Islamic Calligraphy or Abstract"
                    value={formData.matchedCategory || ''}
                    onChange={(e) => setFormData({ ...formData, matchedCategory: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 text-stone-900 focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              {/* Main Cover Image URL */}
              <div>
                <label className="block font-medium text-stone-700 mb-1">
                  Main Cover Image URL * (Recommended Size: 1200 × 900 px)
                </label>
                <input
                  type="url"
                  required
                  placeholder="https://images.unsplash.com/..."
                  value={formData.image || ''}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-stone-300 text-stone-900 focus:outline-none focus:border-amber-500"
                />
                {formData.image && (
                  <div className="mt-2 w-32 h-20 rounded-lg overflow-hidden border border-stone-200">
                    <img src={formData.image} alt="Preview" className="w-full h-full object-cover" />
                  </div>
                )}
              </div>

              {/* Additional Gallery Images */}
              <div className="p-4 bg-stone-50 rounded-xl border border-stone-200 space-y-3">
                <label className="block font-semibold text-stone-800">
                  Additional Room Gallery Images (Click to View More Images)
                </label>
                <p className="text-[11px] text-stone-500">
                  Add more room photos for this room type so customers can click and view multiple wall setups.
                </p>

                <div className="flex gap-2">
                  <input
                    type="url"
                    placeholder="Paste additional image URL (1200 × 900 px)..."
                    value={newGalleryUrl}
                    onChange={(e) => setNewGalleryUrl(e.target.value)}
                    className="flex-1 px-3 py-2 rounded-xl border border-stone-300 text-stone-900 focus:outline-none focus:border-amber-500"
                  />
                  <button
                    type="button"
                    onClick={handleAddGalleryImage}
                    className="px-4 py-2 bg-stone-900 hover:bg-amber-600 text-white font-bold rounded-xl cursor-pointer"
                  >
                    Add Image
                  </button>
                </div>

                <div className="grid grid-cols-4 gap-2 pt-2">
                  {formData.galleryImages?.map((url, idx) => (
                    <div key={idx} className="relative group rounded-lg overflow-hidden aspect-video border border-stone-300 bg-stone-200">
                      <img src={url} alt={`Gallery ${idx}`} className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => handleRemoveGalleryImage(idx)}
                        className="absolute top-1 right-1 bg-red-600 text-white rounded-full p-1 opacity-80 hover:opacity-100 cursor-pointer"
                        title="Remove image"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="room-is-active"
                  checked={formData.isActive ?? true}
                  onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                  className="rounded text-amber-500 focus:ring-amber-400"
                />
                <label htmlFor="room-is-active" className="text-stone-700 font-medium cursor-pointer">
                  Display on Homepage "Perfect for Every Space" section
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
                  {isEditing ? 'Save Changes' : 'Create Room Space'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
