import React, { useState } from 'react';
import { useStore } from '../../../context/StoreContext';
import { DeliveryZone } from '../../../types';
import {
  Truck,
  Plus,
  Edit2,
  Trash2,
  CheckCircle2,
  XCircle,
  MapPin,
  Clock,
  DollarSign,
  ShieldCheck,
  Search,
} from 'lucide-react';

export const DeliveryTab: React.FC = () => {
  const { deliveryZones, addDeliveryZone, updateDeliveryZone, deleteDeliveryZone } = useStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [isEditing, setIsEditing] = useState<string | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);

  const [formData, setFormData] = useState<Partial<DeliveryZone>>({
    name: '',
    description: '',
    rate: 250,
    estimatedDays: '1-2 Days',
    freeDeliveryThreshold: 5000,
    isActive: true,
  });

  const filteredZones = deliveryZones.filter(
    (z) =>
      z.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      z.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleOpenAdd = () => {
    setFormData({
      name: '',
      description: '',
      rate: 250,
      estimatedDays: '1-2 Days',
      freeDeliveryThreshold: 5000,
      isActive: true,
    });
    setIsEditing(null);
    setShowAddModal(true);
  };

  const handleOpenEdit = (zone: DeliveryZone) => {
    setFormData({ ...zone });
    setIsEditing(zone.id);
    setShowAddModal(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name) return;

    if (isEditing) {
      updateDeliveryZone(isEditing, formData);
    } else {
      addDeliveryZone({
        name: formData.name || '',
        description: formData.description || '',
        rate: Number(formData.rate) || 0,
        estimatedDays: formData.estimatedDays || '1-2 Days',
        freeDeliveryThreshold: formData.freeDeliveryThreshold ? Number(formData.freeDeliveryThreshold) : undefined,
        isActive: formData.isActive ?? true,
      });
    }

    setShowAddModal(false);
    setIsEditing(null);
  };

  const handleDelete = (id: string, name: string) => {
    if (window.confirm(`Are you sure you want to delete delivery zone "${name}"?`)) {
      deleteDeliveryZone(id);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header & Stats */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-stone-200 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-600 flex items-center justify-center">
              <Truck className="w-4 h-4" />
            </div>
            <h2 className="font-serif font-bold text-xl text-stone-900">
              Delivery Charges & Shipping Zones
            </h2>
          </div>
          <p className="text-xs text-stone-500 mt-1">
            Manage dispatch rates, Karachi local courier charges, estimated timelines, and free shipping thresholds.
          </p>
        </div>

        <button
          id="btn-add-delivery-zone"
          onClick={handleOpenAdd}
          className="inline-flex items-center gap-2 bg-stone-900 hover:bg-amber-600 text-white px-4 py-2.5 rounded-xl font-bold text-xs shadow transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" /> Add Delivery Zone
        </button>
      </div>

      {/* Search Bar */}
      <div className="flex items-center gap-3 bg-white p-3.5 rounded-xl border border-stone-200">
        <Search className="w-4 h-4 text-stone-400" />
        <input
          type="text"
          placeholder="Search by zone name (e.g., Karachi Standard, Clifton Express, Interior Sindh)..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full text-xs text-stone-800 focus:outline-none placeholder:text-stone-400"
        />
      </div>

      {/* Delivery Zones Table */}
      <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-stone-700">
            <thead className="bg-stone-50 text-[11px] uppercase tracking-wider text-stone-500 border-b border-stone-200">
              <tr>
                <th className="py-3.5 px-4 font-semibold">Zone / Region</th>
                <th className="py-3.5 px-4 font-semibold">Standard Rate</th>
                <th className="py-3.5 px-4 font-semibold">Estimated Delivery</th>
                <th className="py-3.5 px-4 font-semibold">Free Shipping Above</th>
                <th className="py-3.5 px-4 font-semibold">Status</th>
                <th className="py-3.5 px-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {filteredZones.map((zone) => (
                <tr key={zone.id} className="hover:bg-stone-50/80 transition-colors">
                  <td className="py-4 px-4">
                    <div className="font-serif font-bold text-stone-900 text-sm flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-amber-500" />
                      {zone.name}
                    </div>
                    <p className="text-[11px] text-stone-500 mt-0.5 max-w-sm">
                      {zone.description}
                    </p>
                  </td>

                  <td className="py-4 px-4 font-semibold text-stone-900">
                    {zone.rate === 0 ? (
                      <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 font-bold text-[11px]">
                        FREE
                      </span>
                    ) : (
                      <span>Rs. {zone.rate.toLocaleString()}</span>
                    )}
                  </td>

                  <td className="py-4 px-4">
                    <div className="flex items-center gap-1 text-stone-600 font-medium">
                      <Clock className="w-3.5 h-3.5 text-stone-400" />
                      {zone.estimatedDays}
                    </div>
                  </td>

                  <td className="py-4 px-4 text-stone-600">
                    {zone.freeDeliveryThreshold ? (
                      <span className="text-amber-700 font-semibold">
                        Rs. {zone.freeDeliveryThreshold.toLocaleString()}
                      </span>
                    ) : (
                      <span className="text-stone-400">N/A</span>
                    )}
                  </td>

                  <td className="py-4 px-4">
                    <button
                      onClick={() =>
                        updateDeliveryZone(zone.id, { isActive: !zone.isActive })
                      }
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold transition-colors cursor-pointer ${
                        zone.isActive
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : 'bg-stone-100 text-stone-500 border border-stone-200'
                      }`}
                    >
                      {zone.isActive ? (
                        <>
                          <CheckCircle2 className="w-3 h-3" /> Active
                        </>
                      ) : (
                        <>
                          <XCircle className="w-3 h-3" /> Inactive
                        </>
                      )}
                    </button>
                  </td>

                  <td className="py-4 px-4 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        onClick={() => handleOpenEdit(zone)}
                        className="p-1.5 rounded-lg text-stone-600 hover:text-stone-900 hover:bg-stone-100 transition-colors cursor-pointer"
                        title="Edit Zone"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDelete(zone.id, zone.name)}
                        className="p-1.5 rounded-lg text-red-500 hover:text-red-700 hover:bg-red-50 transition-colors cursor-pointer"
                        title="Delete Zone"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-stone-200 max-w-lg w-full p-6 shadow-2xl animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between pb-4 border-b border-stone-100">
              <h3 className="font-serif font-bold text-lg text-stone-900">
                {isEditing ? 'Edit Delivery Zone' : 'Add New Delivery Zone'}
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
                  Zone Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Karachi Standard Delivery (DHA / Clifton / PECHS / Gulshan)"
                  value={formData.name || ''}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-stone-300 text-stone-900 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block font-medium text-stone-700 mb-1">
                  Description / Covered Areas
                </label>
                <textarea
                  rows={2}
                  placeholder="e.g. Applicable to all Karachi residential and commercial addresses."
                  value={formData.description || ''}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-stone-300 text-stone-900 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium text-stone-700 mb-1">
                    Delivery Charge (PKR) *
                  </label>
                  <input
                    type="number"
                    min="0"
                    required
                    value={formData.rate ?? 250}
                    onChange={(e) => setFormData({ ...formData, rate: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 text-stone-900 focus:outline-none focus:border-amber-500"
                  />
                  <span className="text-[10px] text-stone-400 mt-0.5 block">Set 0 for free delivery</span>
                </div>

                <div>
                  <label className="block font-medium text-stone-700 mb-1">
                    Estimated Transit Time *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 1-2 Days"
                    value={formData.estimatedDays || ''}
                    onChange={(e) => setFormData({ ...formData, estimatedDays: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 text-stone-900 focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div>
                <label className="block font-medium text-stone-700 mb-1">
                  Free Shipping Threshold (PKR)
                </label>
                <input
                  type="number"
                  min="0"
                  placeholder="e.g. 5000 (leave blank if not applicable)"
                  value={formData.freeDeliveryThreshold ?? ''}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      freeDeliveryThreshold: e.target.value ? Number(e.target.value) : undefined,
                    })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-stone-300 text-stone-900 focus:outline-none focus:border-amber-500"
                />
                <span className="text-[10px] text-stone-400 mt-0.5 block">
                  Orders equal or above this cart value receive Rs. 0 delivery charge automatically.
                </span>
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="zone-is-active"
                  checked={formData.isActive ?? true}
                  onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                  className="rounded text-amber-500 focus:ring-amber-400"
                />
                <label htmlFor="zone-is-active" className="text-stone-700 font-medium cursor-pointer">
                  Active (Show as selectable delivery option at checkout)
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
                  {isEditing ? 'Save Changes' : 'Create Delivery Zone'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
