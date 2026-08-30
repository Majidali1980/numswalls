import React, { useState } from 'react';
import { HelpCircle, Plus, Edit2, Trash2 } from 'lucide-react';
import { useStore } from '../../../context/StoreContext';
import { FAQItem } from '../../../types';

export const FaqsTab: React.FC = () => {
  const { faqs, addFaq, updateFaq, deleteFaq, showToast } = useStore();
  const [editingFaq, setEditingFaq] = useState<FAQItem | null>(null);
  const [isAdding, setIsAdding] = useState(false);

  const [formState, setFormState] = useState<Partial<FAQItem>>({
    question: '',
    answer: '',
    category: 'Ordering & Delivery',
  });

  const handleOpenAdd = () => {
    setFormState({
      question: '',
      answer: '',
      category: 'Ordering & Delivery',
    });
    setIsAdding(true);
  };

  const handleOpenEdit = (faq: FAQItem) => {
    setEditingFaq(faq);
    setFormState({ ...faq });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.question || !formState.answer) {
      showToast('Question and answer are required', 'error');
      return;
    }

    if (editingFaq) {
      updateFaq(editingFaq.id, {
        ...formState,
      });
      setEditingFaq(null);
    } else {
      addFaq({
        question: formState.question!,
        answer: formState.answer!,
        category: formState.category || 'General',
      });
      setIsAdding(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-xs flex items-center justify-between">
        <div>
          <h3 className="font-serif font-bold text-xl text-stone-900">
            Frequently Asked Questions ({faqs.length})
          </h3>
          <p className="text-xs text-stone-500">
            Manage FAQs regarding canvas materials, Karachi delivery timelines, custom prints, and COD payments.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="inline-flex items-center justify-center gap-2 bg-[#121212] hover:bg-stone-800 text-white px-5 py-2.5 rounded-xl text-xs font-bold shadow-md transition-all shrink-0"
        >
          <Plus className="w-4 h-4 text-[#F5C542]" />
          + Add FAQ Item
        </button>
      </div>

      <div className="space-y-4">
        {faqs.map((f) => (
          <div
            key={f.id}
            className="bg-white rounded-2xl border border-stone-200 p-5 shadow-xs hover:border-[#B8860B] transition-all flex items-start justify-between gap-4"
          >
            <div className="space-y-1.5 flex-1">
              <div className="flex items-center gap-2">
                <span className="bg-stone-100 text-stone-700 text-[10px] font-bold px-2 py-0.5 rounded-md">
                  {f.category}
                </span>
                <h4 className="font-bold text-sm text-stone-900">{f.question}</h4>
              </div>
              <p className="text-xs text-stone-600 leading-relaxed pl-2 border-l-2 border-[#E5A922]">
                {f.answer}
              </p>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                onClick={() => handleOpenEdit(f)}
                className="p-1.5 text-amber-700 hover:text-amber-900 bg-amber-50 hover:bg-amber-100 rounded-lg transition-colors"
              >
                <Edit2 className="w-4 h-4" />
              </button>
              <button
                onClick={() => {
                  if (window.confirm(`Delete question "${f.question}"?`)) {
                    deleteFaq(f.id);
                  }
                }}
                className="p-1.5 text-red-600 hover:text-red-800 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {(isAdding || editingFaq) && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white max-w-lg w-full rounded-3xl p-6 sm:p-8 shadow-2xl space-y-5">
            <div className="flex justify-between items-center pb-3 border-b border-stone-200">
              <h3 className="font-serif font-bold text-xl text-stone-900">
                {editingFaq ? 'Edit FAQ Item' : 'New FAQ Item'}
              </h3>
              <button
                onClick={() => {
                  setIsAdding(false);
                  setEditingFaq(null);
                }}
                className="text-stone-400 hover:text-stone-800 text-lg font-bold p-1"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-stone-700 mb-1">Category</label>
                <select
                  value={formState.category}
                  onChange={(e) => setFormState({ ...formState, category: e.target.value })}
                  className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2.5 outline-none font-medium"
                >
                  <option value="Ordering & Delivery">Ordering & Delivery</option>
                  <option value="Canvas Quality & Materials">Canvas Quality & Materials</option>
                  <option value="Custom Printing">Custom Printing</option>
                  <option value="Payments & Returns">Payments & Returns</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-stone-700 mb-1">Question *</label>
                <input
                  type="text"
                  required
                  value={formState.question}
                  onChange={(e) => setFormState({ ...formState, question: e.target.value })}
                  placeholder="e.g. How long does Karachi delivery take?"
                  className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2.5 outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-stone-700 mb-1">Answer *</label>
                <textarea
                  rows={4}
                  required
                  value={formState.answer}
                  onChange={(e) => setFormState({ ...formState, answer: e.target.value })}
                  placeholder="Detailed answer for customers..."
                  className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2 outline-none"
                />
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t border-stone-200">
                <button
                  type="button"
                  onClick={() => {
                    setIsAdding(false);
                    setEditingFaq(null);
                  }}
                  className="px-4 py-2 text-stone-600 font-bold hover:bg-stone-100 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-[#121212] hover:bg-stone-800 text-white font-bold px-6 py-2 rounded-xl shadow"
                >
                  Save FAQ
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
