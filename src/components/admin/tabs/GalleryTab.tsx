import React, { useState } from 'react';
import { Image as ImageIcon, Plus, Edit2, Trash2 } from 'lucide-react';
import { useStore } from '../../../context/StoreContext';
import { GalleryItem } from '../../../types';

export const GalleryTab: React.FC = () => {
  const { gallery, addGalleryItem, updateGalleryItem, deleteGalleryItem, showToast } = useStore();
  const [editingItem, setEditingItem] = useState<GalleryItem | null>(null);
  const [isAdding, setIsAdding] = useState(false);

  const [formState, setFormState] = useState<Partial<GalleryItem>>({
    title: '',
    imageUrl: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=80',
    roomType: 'Living Room',
    customerName: 'Karachi Resident',
    canvasSize: '24" x 36"',
  });

  const handleOpenAdd = () => {
    setFormState({
      title: 'Islamic Calligraphy Living Room Wall',
      imageUrl: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=80',
      roomType: 'Living Room',
      customerName: 'DHA Phase 6 Home',
      canvasSize: '24" x 36"',
    });
    setIsAdding(true);
  };

  const handleOpenEdit = (item: GalleryItem) => {
    setEditingItem(item);
    setFormState({ ...item });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.title || !formState.imageUrl) {
      showToast('Title and Image URL are required', 'error');
      return;
    }

    if (editingItem) {
      updateGalleryItem(editingItem.id, {
        ...formState,
      });
      setEditingItem(null);
    } else {
      addGalleryItem({
        title: formState.title!,
        imageUrl: formState.imageUrl!,
        roomType: formState.roomType || 'Living Room',
        customerName: formState.customerName || 'Happy Client',
        canvasSize: formState.canvasSize || '24" x 36"',
      });
      setIsAdding(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-xs flex items-center justify-between">
        <div>
          <h3 className="font-serif font-bold text-xl text-stone-900">
            Real Wall Gallery & Showcase ({gallery.length})
          </h3>
          <p className="text-xs text-stone-500">
            Customer home wall installations, showroom previews, and inspiration photos.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="inline-flex items-center justify-center gap-2 bg-[#121212] hover:bg-stone-800 text-white px-5 py-2.5 rounded-xl text-xs font-bold shadow-md transition-all shrink-0"
        >
          <Plus className="w-4 h-4 text-[#F5C542]" />
          + Add Wall Photo
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {gallery.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-3xl border border-stone-200 overflow-hidden shadow-xs hover:border-[#B8860B] transition-all flex flex-col justify-between"
          >
            <div className="relative aspect-4/3 overflow-hidden bg-stone-100">
              <img
                src={item.imageUrl}
                alt={item.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 left-3 bg-[#121212]/80 text-[#F5C542] text-[10px] font-bold px-2 py-0.5 rounded-md backdrop-blur-xs">
                {item.roomType}
              </div>
            </div>

            <div className="p-4 space-y-3">
              <div>
                <h4 className="font-bold text-sm text-stone-900 line-clamp-1">{item.title}</h4>
                <div className="text-xs text-stone-500 flex items-center justify-between mt-1">
                  <span>{item.customerName}</span>
                  <span className="font-mono text-[11px] font-semibold text-[#B8860B]">
                    {item.canvasSize}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-end gap-1.5 pt-2 border-t border-stone-100">
                <button
                  onClick={() => handleOpenEdit(item)}
                  className="p-1.5 text-amber-700 hover:text-amber-900 bg-amber-50 hover:bg-amber-100 rounded-lg transition-colors"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => {
                    if (window.confirm(`Delete wall photo "${item.title}"?`)) {
                      deleteGalleryItem(item.id);
                    }
                  }}
                  className="p-1.5 text-red-600 hover:text-red-800 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {(isAdding || editingItem) && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white max-w-md w-full rounded-3xl p-6 sm:p-8 shadow-2xl space-y-5">
            <div className="flex justify-between items-center pb-3 border-b border-stone-200">
              <h3 className="font-serif font-bold text-xl text-stone-900">
                {editingItem ? 'Edit Wall Photo' : 'Add Wall Photo'}
              </h3>
              <button
                onClick={() => {
                  setIsAdding(false);
                  setEditingItem(null);
                }}
                className="text-stone-400 hover:text-stone-800 text-lg font-bold p-1"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-stone-700 mb-1">Display Title *</label>
                <input
                  type="text"
                  required
                  value={formState.title}
                  onChange={(e) => setFormState({ ...formState, title: e.target.value })}
                  placeholder="e.g. Modern Calligraphy in DHA Living Room"
                  className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2.5 outline-none"
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="block font-bold text-stone-700">Room Photo *</label>
                  <span className="text-[10px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                    Recommended: 1000 × 1000 px (1:1 Square)
                  </span>
                </div>
                <input
                  type="text"
                  required
                  value={formState.imageUrl}
                  onChange={(e) => setFormState({ ...formState, imageUrl: e.target.value })}
                  placeholder="https://..."
                  className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2.5 outline-none font-mono text-xs"
                />
                <div>
                  <label className="block text-[10px] text-stone-500 font-semibold mb-1">Or upload photo:</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      const reader = new FileReader();
                      reader.onload = (loadEvt) => {
                        setFormState({ ...formState, imageUrl: loadEvt.target?.result as string });
                      };
                      reader.readAsDataURL(file);
                    }}
                    className="w-full text-xs file:mr-2 file:py-1 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-[#121212] file:text-white hover:file:bg-stone-800 cursor-pointer"
                  />
                </div>
                {formState.imageUrl && (
                  <div className="mt-2 w-20 h-20 rounded-xl overflow-hidden border border-stone-200">
                    <img src={formState.imageUrl} alt="Preview" className="w-full h-full object-cover" />
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-stone-700 mb-1">Room Type</label>
                  <input
                    type="text"
                    value={formState.roomType}
                    onChange={(e) => setFormState({ ...formState, roomType: e.target.value })}
                    placeholder="e.g. Living Room, Bedroom"
                    className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2.5 outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-stone-700 mb-1">Canvas Size</label>
                  <input
                    type="text"
                    value={formState.canvasSize}
                    onChange={(e) => setFormState({ ...formState, canvasSize: e.target.value })}
                    placeholder="e.g. 24 x 36"
                    className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2.5 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-stone-700 mb-1">Customer / Location Label</label>
                <input
                  type="text"
                  value={formState.customerName}
                  onChange={(e) => setFormState({ ...formState, customerName: e.target.value })}
                  placeholder="e.g. Verified DHA Karachi Home"
                  className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2.5 outline-none"
                />
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t border-stone-200">
                <button
                  type="button"
                  onClick={() => {
                    setIsAdding(false);
                    setEditingItem(null);
                  }}
                  className="px-4 py-2 text-stone-600 font-bold hover:bg-stone-100 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-[#121212] hover:bg-stone-800 text-white font-bold px-6 py-2 rounded-xl shadow"
                >
                  Save Photo
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
