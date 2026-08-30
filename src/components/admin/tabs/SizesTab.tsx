import React, { useState } from 'react';
import { Sliders, Plus, Edit2, Trash2 } from 'lucide-react';
import { useStore } from '../../../context/StoreContext';
import { CanvasSize } from '../../../types';

export const SizesTab: React.FC = () => {
  const { sizes, addSize, updateSize, deleteSize, showToast } = useStore();
  const [editingSize, setEditingSize] = useState<CanvasSize | null>(null);
  const [isAddingSize, setIsAddingSize] = useState(false);

  const [formState, setFormState] = useState<Partial<CanvasSize>>({
    name: '',
    dimensions: '24" x 36"',
    aspectRatio: '2:3',
    priceMultiplier: 1.0,
    isPopular: false,
    recommendedFor: 'Living Rooms & Bed Headboards',
  });

  const handleOpenAdd = () => {
    setFormState({
      name: 'Large Gallery Canvas',
      dimensions: '24" x 36"',
      aspectRatio: '2:3',
      priceMultiplier: 1.5,
      isPopular: false,
      recommendedFor: 'Spacious drawing rooms and lobbies',
    });
    setIsAddingSize(true);
  };

  const handleOpenEdit = (sz: CanvasSize) => {
    setEditingSize(sz);
    setFormState({ ...sz });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.dimensions) {
      showToast('Size name and dimensions are required', 'error');
      return;
    }

    if (editingSize) {
      updateSize(editingSize.id, {
        ...formState,
      });
      setEditingSize(null);
    } else {
      addSize({
        name: formState.name!,
        dimensions: formState.dimensions!,
        aspectRatio: formState.aspectRatio || '2:3',
        priceMultiplier: Number(formState.priceMultiplier) || 1.0,
        isPopular: Boolean(formState.isPopular),
        recommendedFor: formState.recommendedFor || 'Living spaces & offices',
      });
      setIsAddingSize(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-xs flex items-center justify-between">
        <div>
          <h3 className="font-serif font-bold text-xl text-stone-900">
            Standard Canvas Sizes & Pricing Multipliers ({sizes.length})
          </h3>
          <p className="text-xs text-stone-500">
            Configure available manufacturing dimensions and price ratios across products and custom visualizer.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="inline-flex items-center justify-center gap-2 bg-[#121212] hover:bg-stone-800 text-white px-5 py-2.5 rounded-xl text-xs font-bold shadow-md transition-all shrink-0"
        >
          <Plus className="w-4 h-4 text-[#F5C542]" />
          + Add Canvas Size
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {sizes.map((sz) => (
          <div
            key={sz.id}
            className="bg-white rounded-3xl border border-stone-200 p-5 shadow-xs hover:border-[#B8860B] transition-all flex flex-col justify-between space-y-4"
          >
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="font-bold text-stone-900 text-base">{sz.name}</h4>
                  {sz.isPopular && (
                    <span className="bg-amber-100 text-amber-900 text-[10px] font-bold px-2 py-0.5 rounded-full">
                      Most Popular
                    </span>
                  )}
                </div>
                <div className="font-mono text-xs font-semibold text-[#B8860B] mt-0.5">
                  {sz.dimensions} ({sz.aspectRatio})
                </div>
              </div>

              <div className="text-right">
                <span className="text-[10px] uppercase font-bold text-stone-400 block">Multiplier</span>
                <span className="font-bold text-stone-900 text-sm">
                  {sz.priceMultiplier}x Base
                </span>
              </div>
            </div>

            <p className="text-xs text-stone-500 bg-[#FAF8F5] p-3 rounded-xl border border-stone-100">
              <span className="font-semibold text-stone-700">Best for: </span>
              {sz.recommendedFor}
            </p>

            <div className="flex items-center justify-between pt-2 border-t border-stone-100">
              <span className="text-[10px] text-stone-400 font-mono">ID: {sz.id}</span>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => handleOpenEdit(sz)}
                  className="p-1.5 text-amber-700 hover:text-amber-900 bg-amber-50 hover:bg-amber-100 rounded-lg transition-colors"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => {
                    if (window.confirm(`Delete size "${sz.name}"?`)) {
                      deleteSize(sz.id);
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
      {(isAddingSize || editingSize) && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white max-w-md w-full rounded-3xl p-6 sm:p-8 shadow-2xl space-y-5">
            <div className="flex justify-between items-center pb-3 border-b border-stone-200">
              <h3 className="font-serif font-bold text-xl text-stone-900">
                {editingSize ? `Edit Size: ${editingSize.name}` : 'Add Canvas Size'}
              </h3>
              <button
                onClick={() => {
                  setIsAddingSize(false);
                  setEditingSize(null);
                }}
                className="text-stone-400 hover:text-stone-800 text-lg font-bold p-1"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-stone-700 mb-1">Size Display Name *</label>
                <input
                  type="text"
                  required
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  placeholder="e.g. Master Gallery Canvas"
                  className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2.5 outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-stone-700 mb-1">Dimensions (e.g. 24" x 36") *</label>
                  <input
                    type="text"
                    required
                    value={formState.dimensions}
                    onChange={(e) => setFormState({ ...formState, dimensions: e.target.value })}
                    className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2.5 outline-none font-mono"
                  />
                </div>
                <div>
                  <label className="block font-bold text-stone-700 mb-1">Price Multiplier *</label>
                  <input
                    type="number"
                    step="0.1"
                    required
                    value={formState.priceMultiplier}
                    onChange={(e) => setFormState({ ...formState, priceMultiplier: Number(e.target.value) })}
                    className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2.5 outline-none font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-stone-700 mb-1">Recommended Interior Location</label>
                <input
                  type="text"
                  value={formState.recommendedFor}
                  onChange={(e) => setFormState({ ...formState, recommendedFor: e.target.value })}
                  placeholder="e.g. Dining Room, Entryway..."
                  className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2.5 outline-none"
                />
              </div>

              <label className="flex items-center gap-2 font-bold text-stone-700 cursor-pointer pt-1">
                <input
                  type="checkbox"
                  checked={Boolean(formState.isPopular)}
                  onChange={(e) => setFormState({ ...formState, isPopular: e.target.checked })}
                  className="rounded text-stone-900"
                />
                Mark as "Popular Choice" Badge
              </label>

              <div className="flex justify-end gap-3 pt-3 border-t border-stone-200">
                <button
                  type="button"
                  onClick={() => {
                    setIsAddingSize(false);
                    setEditingSize(null);
                  }}
                  className="px-4 py-2 text-stone-600 font-bold hover:bg-stone-100 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-[#121212] hover:bg-stone-800 text-white font-bold px-6 py-2 rounded-xl shadow"
                >
                  Save Size
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
