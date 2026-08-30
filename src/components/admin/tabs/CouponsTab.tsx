import React, { useState } from 'react';
import { Tag, Plus, Edit2, Trash2, CheckCircle2, XCircle } from 'lucide-react';
import { useStore } from '../../../context/StoreContext';
import { Coupon } from '../../../types';

export const CouponsTab: React.FC = () => {
  const { coupons, addCoupon, updateCoupon, deleteCoupon, showToast } = useStore();
  const [editingCoupon, setEditingCoupon] = useState<Coupon | null>(null);
  const [isAddingCoupon, setIsAddingCoupon] = useState(false);

  const [formState, setFormState] = useState<Partial<Coupon>>({
    code: '',
    discountType: 'percentage',
    discountValue: 10,
    minSpend: 2500,
    maxDiscount: 1000,
    description: '',
    isActive: true,
    expiresAt: '2026-12-31',
  });

  const handleOpenAdd = () => {
    setFormState({
      code: 'PROMO15',
      discountType: 'percentage',
      discountValue: 15,
      minSpend: 3000,
      maxDiscount: 1500,
      description: 'Special 15% discount on all Karachi wall art orders',
      isActive: true,
      expiresAt: '2026-12-31',
    });
    setIsAddingCoupon(true);
  };

  const handleOpenEdit = (c: Coupon) => {
    setEditingCoupon(c);
    setFormState({ ...c });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.code || !formState.discountValue) {
      showToast('Coupon code and discount amount are required', 'error');
      return;
    }

    const cleanCode = formState.code.trim().toUpperCase();

    if (editingCoupon) {
      updateCoupon(editingCoupon.id, {
        ...formState,
        code: cleanCode,
      });
      setEditingCoupon(null);
    } else {
      addCoupon({
        code: cleanCode,
        discountType: formState.discountType || 'percentage',
        discountValue: Number(formState.discountValue),
        minSpend: Number(formState.minSpend) || 0,
        maxDiscount: formState.maxDiscount ? Number(formState.maxDiscount) : undefined,
        description: formState.description || `${cleanCode} discount voucher`,
        isActive: formState.isActive !== false,
        expiresAt: formState.expiresAt,
      });
      setIsAddingCoupon(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-xs flex items-center justify-between">
        <div>
          <h3 className="font-serif font-bold text-xl text-stone-900">
            Discount Coupons & Promo Codes ({coupons.length})
          </h3>
          <p className="text-xs text-stone-500">
            Create promotional coupon codes for cart checkout, campaigns, and flash sales.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="inline-flex items-center justify-center gap-2 bg-[#121212] hover:bg-stone-800 text-white px-5 py-2.5 rounded-xl text-xs font-bold shadow-md transition-all shrink-0"
        >
          <Plus className="w-4 h-4 text-[#F5C542]" />
          + Create New Coupon
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {coupons.map((coup) => (
          <div
            key={coup.id}
            className="bg-white rounded-3xl border border-stone-200 p-6 shadow-xs hover:border-[#B8860B] transition-all flex flex-col justify-between space-y-4"
          >
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold text-base text-stone-900 bg-stone-100 px-2.5 py-1 rounded-lg border border-stone-300">
                    {coup.code}
                  </span>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 ${
                      coup.isActive
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-stone-100 text-stone-500'
                    }`}
                  >
                    {coup.isActive ? (
                      <>
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Active
                      </>
                    ) : (
                      <>
                        <XCircle className="w-3 h-3 text-stone-400" /> Inactive
                      </>
                    )}
                  </span>
                </div>
                <p className="text-xs text-stone-500 mt-2">{coup.description}</p>
              </div>

              <div className="text-right">
                <span className="text-sm font-bold text-amber-700 block">
                  {coup.discountType === 'percentage' ? `${coup.discountValue}% OFF` : `Rs. ${coup.discountValue} OFF`}
                </span>
                {coup.minSpend ? (
                  <span className="text-[10px] text-stone-400 block">
                    Min spend: Rs. {coup.minSpend}
                  </span>
                ) : null}
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-stone-100 text-xs">
              <span className="text-[11px] text-stone-400">
                Expires: {coup.expiresAt || 'No Expiry'}
              </span>

              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => updateCoupon(coup.id, { isActive: !coup.isActive })}
                  className={`text-[10px] font-bold px-2 py-1 rounded-lg border ${
                    coup.isActive
                      ? 'bg-stone-50 hover:bg-stone-100 text-stone-700 border-stone-200'
                      : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border-emerald-200'
                  }`}
                >
                  {coup.isActive ? 'Deactivate' : 'Activate'}
                </button>
                <button
                  onClick={() => handleOpenEdit(coup)}
                  className="p-1.5 text-amber-700 hover:text-amber-900 bg-amber-50 hover:bg-amber-100 rounded-lg transition-colors"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => {
                    if (window.confirm(`Delete coupon "${coup.code}"?`)) {
                      deleteCoupon(coup.id);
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
      {(isAddingCoupon || editingCoupon) && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white max-w-md w-full rounded-3xl p-6 sm:p-8 shadow-2xl space-y-5">
            <div className="flex justify-between items-center pb-3 border-b border-stone-200">
              <h3 className="font-serif font-bold text-xl text-stone-900">
                {editingCoupon ? `Edit Coupon: ${editingCoupon.code}` : 'Create Discount Voucher'}
              </h3>
              <button
                onClick={() => {
                  setIsAddingCoupon(false);
                  setEditingCoupon(null);
                }}
                className="text-stone-400 hover:text-stone-800 text-lg font-bold p-1"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-stone-700 mb-1">Coupon Code *</label>
                <input
                  type="text"
                  required
                  value={formState.code}
                  onChange={(e) => setFormState({ ...formState, code: e.target.value.toUpperCase() })}
                  placeholder="e.g. KARACHI10, WELCOME20"
                  className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2.5 outline-none font-mono font-bold"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-stone-700 mb-1">Discount Type</label>
                  <select
                    value={formState.discountType}
                    onChange={(e) => setFormState({ ...formState, discountType: e.target.value as any })}
                    className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2.5 outline-none font-medium"
                  >
                    <option value="percentage">Percentage (%)</option>
                    <option value="fixed">Fixed PKR (Rs.)</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-stone-700 mb-1">Discount Value *</label>
                  <input
                    type="number"
                    required
                    value={formState.discountValue}
                    onChange={(e) => setFormState({ ...formState, discountValue: Number(e.target.value) })}
                    className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2.5 outline-none font-bold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-stone-700 mb-1">Minimum Order (Rs.)</label>
                  <input
                    type="number"
                    value={formState.minSpend}
                    onChange={(e) => setFormState({ ...formState, minSpend: Number(e.target.value) })}
                    className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2.5 outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-stone-700 mb-1">Expiry Date</label>
                  <input
                    type="date"
                    value={formState.expiresAt}
                    onChange={(e) => setFormState({ ...formState, expiresAt: e.target.value })}
                    className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2.5 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-stone-700 mb-1">Description / Campaign Notes</label>
                <input
                  type="text"
                  value={formState.description}
                  onChange={(e) => setFormState({ ...formState, description: e.target.value })}
                  placeholder="e.g. Ramadan Special Discount..."
                  className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2.5 outline-none"
                />
              </div>

              <label className="flex items-center gap-2 font-bold text-stone-700 cursor-pointer pt-1">
                <input
                  type="checkbox"
                  checked={formState.isActive !== false}
                  onChange={(e) => setFormState({ ...formState, isActive: e.target.checked })}
                  className="rounded text-stone-900"
                />
                Active (Users can apply at checkout)
              </label>

              <div className="flex justify-end gap-3 pt-3 border-t border-stone-200">
                <button
                  type="button"
                  onClick={() => {
                    setIsAddingCoupon(false);
                    setEditingCoupon(null);
                  }}
                  className="px-4 py-2 text-stone-600 font-bold hover:bg-stone-100 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-[#121212] hover:bg-stone-800 text-white font-bold px-6 py-2 rounded-xl shadow"
                >
                  Save Coupon
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
