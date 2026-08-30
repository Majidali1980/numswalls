import React, { useState } from 'react';
import { Layers, Plus, Edit2, Trash2, Image as ImageIcon } from 'lucide-react';
import { useStore } from '../../../context/StoreContext';
import { Category } from '../../../types';

export const CategoriesTab: React.FC = () => {
  const { categories, addCategory, updateCategory, deleteCategory, products, showToast } = useStore();
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [isAddingCategory, setIsAddingCategory] = useState(false);

  const [formState, setFormState] = useState<Partial<Category>>({
    name: '',
    slug: '',
    description: '',
    image: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=800&q=80',
    itemCount: 0,
    icon: 'Layers',
  });

  const handleOpenAdd = () => {
    setFormState({
      name: '',
      slug: '',
      description: '',
      image: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=800&q=80',
      itemCount: 0,
      icon: 'Layers',
    });
    setIsAddingCategory(true);
  };

  const handleOpenEdit = (cat: Category) => {
    setEditingCategory(cat);
    setFormState({ ...cat });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name) {
      showToast('Category name is required', 'error');
      return;
    }

    const slug =
      formState.slug ||
      formState.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');

    if (editingCategory) {
      updateCategory(editingCategory.id, {
        ...formState,
        slug,
      });
      setEditingCategory(null);
    } else {
      addCategory({
        name: formState.name!,
        slug,
        description: formState.description || `${formState.name} wall art canvas prints`,
        image: formState.image || 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=800&q=80',
        itemCount: 0,
        icon: formState.icon || 'Layers',
      });
      setIsAddingCategory(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-xs flex items-center justify-between">
        <div>
          <h3 className="font-serif font-bold text-xl text-stone-900">
            Art Categories & Collections ({categories.length})
          </h3>
          <p className="text-xs text-stone-500">
            Organize artworks on storefront navigation, header menus, and shop filter pills.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="inline-flex items-center justify-center gap-2 bg-[#121212] hover:bg-stone-800 text-white px-5 py-2.5 rounded-xl text-xs font-bold shadow-md transition-all shrink-0"
        >
          <Plus className="w-4 h-4 text-[#F5C542]" />
          + Add Category
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((cat) => {
          const associatedProductsCount = products.filter((p) => p.categoryId === cat.id).length;
          return (
            <div
              key={cat.id}
              className="bg-white rounded-3xl border border-stone-200 overflow-hidden shadow-xs hover:border-[#B8860B] transition-all flex flex-col justify-between"
            >
              <div className="relative aspect-video overflow-hidden bg-stone-100">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex items-end p-4">
                  <div>
                    <h4 className="font-serif font-bold text-lg text-white">{cat.name}</h4>
                    <span className="text-[11px] text-[#F5C542] font-semibold">
                      {associatedProductsCount} active artwork(s)
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-4 space-y-3">
                <p className="text-xs text-stone-500 line-clamp-2">
                  {cat.description || 'Premium curated collection for modern Karachi interiors.'}
                </p>

                <div className="flex items-center justify-between pt-2 border-t border-stone-100">
                  <span className="text-[10px] text-stone-400 font-mono">Slug: /{cat.slug}</span>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => handleOpenEdit(cat)}
                      className="p-1.5 text-amber-700 hover:text-amber-900 bg-amber-50 hover:bg-amber-100 rounded-lg transition-colors"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => {
                        if (window.confirm(`Delete category "${cat.name}"?`)) {
                          deleteCategory(cat.id);
                        }
                      }}
                      className="p-1.5 text-red-600 hover:text-red-800 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal */}
      {(isAddingCategory || editingCategory) && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white max-w-md w-full rounded-3xl p-6 sm:p-8 shadow-2xl space-y-5">
            <div className="flex justify-between items-center pb-3 border-b border-stone-200">
              <h3 className="font-serif font-bold text-xl text-stone-900">
                {editingCategory ? `Edit: ${editingCategory.name}` : 'New Category'}
              </h3>
              <button
                onClick={() => {
                  setIsAddingCategory(false);
                  setEditingCategory(null);
                }}
                className="text-stone-400 hover:text-stone-800 text-lg font-bold p-1"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-stone-700 mb-1">Category Title *</label>
                <input
                  type="text"
                  required
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  placeholder="e.g. Calligraphy, Modern Gold..."
                  className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2.5 outline-none"
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="block font-bold text-stone-700">Cover Image *</label>
                  <span className="text-[10px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                    Recommended: 800 × 1000 px (3:4 or 4:5)
                  </span>
                </div>
                <input
                  type="text"
                  required
                  value={formState.image}
                  onChange={(e) => setFormState({ ...formState, image: e.target.value })}
                  placeholder="https://..."
                  className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2.5 outline-none font-mono"
                />
                <div>
                  <label className="block text-[10px] text-stone-500 font-semibold mb-1">Or upload from device:</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      const reader = new FileReader();
                      reader.onload = (loadEvt) => {
                        setFormState({ ...formState, image: loadEvt.target?.result as string });
                      };
                      reader.readAsDataURL(file);
                    }}
                    className="w-full text-xs file:mr-2 file:py-1 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-[#121212] file:text-white hover:file:bg-stone-800 cursor-pointer"
                  />
                </div>
                {formState.image && (
                  <div className="mt-2 w-20 h-24 rounded-xl overflow-hidden border border-stone-200">
                    <img src={formState.image} alt="Preview" className="w-full h-full object-cover" />
                  </div>
                )}
              </div>

              <div>
                <label className="block font-bold text-stone-700 mb-1">Description</label>
                <textarea
                  rows={2}
                  value={formState.description}
                  onChange={(e) => setFormState({ ...formState, description: e.target.value })}
                  className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2 outline-none"
                />
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t border-stone-200">
                <button
                  type="button"
                  onClick={() => {
                    setIsAddingCategory(false);
                    setEditingCategory(null);
                  }}
                  className="px-4 py-2 text-stone-600 font-bold hover:bg-stone-100 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-[#121212] hover:bg-stone-800 text-white font-bold px-6 py-2 rounded-xl shadow"
                >
                  Save Category
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
