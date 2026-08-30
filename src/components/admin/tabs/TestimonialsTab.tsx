import React, { useState } from 'react';
import { Star, Plus, Edit2, Trash2, CheckCircle2 } from 'lucide-react';
import { useStore } from '../../../context/StoreContext';
import { Testimonial } from '../../../types';

export const TestimonialsTab: React.FC = () => {
  const { testimonials, addTestimonial, updateTestimonial, deleteTestimonial, showToast } = useStore();
  const [editingTestimonial, setEditingTestimonial] = useState<Testimonial | null>(null);
  const [isAdding, setIsAdding] = useState(false);

  const [formState, setFormState] = useState<Partial<Testimonial>>({
    name: '',
    location: 'Karachi (DHA)',
    comment: '',
    rating: 5,
    verifiedBuyer: true,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
  });

  const handleOpenAdd = () => {
    setFormState({
      name: '',
      location: 'Karachi (DHA Phase 5)',
      comment: '',
      rating: 5,
      verifiedBuyer: true,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    });
    setIsAdding(true);
  };

  const handleOpenEdit = (t: Testimonial) => {
    setEditingTestimonial(t);
    setFormState({ ...t });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.comment) {
      showToast('Client name and review comment are required', 'error');
      return;
    }

    if (editingTestimonial) {
      updateTestimonial(editingTestimonial.id, {
        ...formState,
      });
      setEditingTestimonial(null);
    } else {
      addTestimonial({
        name: formState.name!,
        location: formState.location || 'Karachi',
        comment: formState.comment!,
        rating: Number(formState.rating) || 5,
        verifiedBuyer: formState.verifiedBuyer !== false,
        avatar: formState.avatar,
      });
      setIsAdding(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-xs flex items-center justify-between">
        <div>
          <h3 className="font-serif font-bold text-xl text-stone-900">
            Customer Reviews & Social Proof ({testimonials.length})
          </h3>
          <p className="text-xs text-stone-500">
            Manage real customer feedback showcased on the homepage and review sections.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="inline-flex items-center justify-center gap-2 bg-[#121212] hover:bg-stone-800 text-white px-5 py-2.5 rounded-xl text-xs font-bold shadow-md transition-all shrink-0"
        >
          <Plus className="w-4 h-4 text-[#F5C542]" />
          + Add Customer Review
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {testimonials.map((test) => (
          <div
            key={test.id}
            className="bg-white rounded-3xl border border-stone-200 p-6 shadow-xs hover:border-[#B8860B] transition-all flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1 text-amber-500">
                  {Array.from({ length: test.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                {test.verifiedBuyer && (
                  <span className="bg-emerald-50 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 border border-emerald-200">
                    <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Verified
                  </span>
                )}
              </div>

              <p className="text-xs text-stone-700 italic leading-relaxed">
                "{test.comment}"
              </p>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-stone-100">
              <div className="flex items-center gap-2.5">
                {test.avatar && (
                  <img
                    src={test.avatar}
                    alt={test.name}
                    className="w-8 h-8 rounded-full object-cover border border-stone-200"
                  />
                )}
                <div>
                  <h5 className="font-bold text-xs text-stone-900">{test.name}</h5>
                  <span className="text-[10px] text-stone-500">{test.location}</span>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  onClick={() => handleOpenEdit(test)}
                  className="p-1.5 text-amber-700 hover:text-amber-900 bg-amber-50 hover:bg-amber-100 rounded-lg transition-colors"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => {
                    if (window.confirm(`Delete review from "${test.name}"?`)) {
                      deleteTestimonial(test.id);
                    }
                  }}
                  className="p-1.5 text-red-600 hover:text-red-800 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {(isAdding || editingTestimonial) && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white max-w-md w-full rounded-3xl p-6 sm:p-8 shadow-2xl space-y-5">
            <div className="flex justify-between items-center pb-3 border-b border-stone-200">
              <h3 className="font-serif font-bold text-xl text-stone-900">
                {editingTestimonial ? `Edit Review: ${editingTestimonial.name}` : 'New Customer Review'}
              </h3>
              <button
                onClick={() => {
                  setIsAdding(false);
                  setEditingTestimonial(null);
                }}
                className="text-stone-400 hover:text-stone-800 text-lg font-bold p-1"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-stone-700 mb-1">Customer Name *</label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    placeholder="e.g. Mahira Khan"
                    className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2.5 outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-stone-700 mb-1">Location</label>
                  <input
                    type="text"
                    value={formState.location}
                    onChange={(e) => setFormState({ ...formState, location: e.target.value })}
                    placeholder="e.g. Karachi (Gulshan)"
                    className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2.5 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-stone-700 mb-1">Star Rating (1 - 5)</label>
                <select
                  value={formState.rating}
                  onChange={(e) => setFormState({ ...formState, rating: Number(e.target.value) })}
                  className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2.5 outline-none font-bold"
                >
                  <option value={5}>⭐⭐⭐⭐⭐ (5 Stars)</option>
                  <option value={4}>⭐⭐⭐⭐ (4 Stars)</option>
                  <option value={3}>⭐⭐⭐ (3 Stars)</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-stone-700 mb-1">Review Text *</label>
                <textarea
                  rows={3}
                  required
                  value={formState.comment}
                  onChange={(e) => setFormState({ ...formState, comment: e.target.value })}
                  placeholder="Feedback on canvas print quality, wooden frame, packing..."
                  className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2 outline-none"
                />
              </div>

              <label className="flex items-center gap-2 font-bold text-stone-700 cursor-pointer pt-1">
                <input
                  type="checkbox"
                  checked={formState.verifiedBuyer !== false}
                  onChange={(e) => setFormState({ ...formState, verifiedBuyer: e.target.checked })}
                  className="rounded text-stone-900"
                />
                Mark as Verified Karachi Buyer
              </label>

              <div className="flex justify-end gap-3 pt-3 border-t border-stone-200">
                <button
                  type="button"
                  onClick={() => {
                    setIsAdding(false);
                    setEditingTestimonial(null);
                  }}
                  className="px-4 py-2 text-stone-600 font-bold hover:bg-stone-100 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-[#121212] hover:bg-stone-800 text-white font-bold px-6 py-2 rounded-xl shadow"
                >
                  Save Review
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
