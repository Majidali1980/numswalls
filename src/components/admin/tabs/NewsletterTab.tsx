import React, { useState } from 'react';
import { useStore } from '../../../context/StoreContext';
import { NewsletterSubscriber } from '../../../types';
import {
  Mail,
  Gift,
  Plus,
  Trash2,
  Download,
  Search,
  CheckCircle2,
  Calendar,
  Sparkles,
} from 'lucide-react';

export const NewsletterTab: React.FC = () => {
  const { subscribers, addSubscriber, deleteSubscriber } = useStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newEmail, setNewEmail] = useState('');
  const [newName, setNewName] = useState('');

  const filteredSubscribers = subscribers.filter(
    (s) =>
      s.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (s.name && s.name.toLowerCase().includes(searchTerm.toLowerCase())) ||
      s.couponCode.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleExportCSV = () => {
    const csvContent =
      'data:text/csv;charset=utf-8,' +
      ['Email,Name,Subscribed At,Coupon Code,Source']
        .concat(
          subscribers.map(
            (s) =>
              `"${s.email}","${s.name || ''}","${s.subscribedAt}","${s.couponCode}","${s.source}"`
          )
        )
        .join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `numswalls_subscribers_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEmail.trim()) return;
    addSubscriber(newEmail.trim(), newName.trim(), undefined, 'Admin Manual Add');
    setNewEmail('');
    setNewName('');
    setShowAddModal(false);
  };

  const handleDelete = (id: string, email: string) => {
    if (window.confirm(`Remove subscriber "${email}"?`)) {
      deleteSubscriber(id);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-stone-200 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-600 flex items-center justify-center">
              <Mail className="w-4 h-4" />
            </div>
            <h2 className="font-serif font-bold text-xl text-stone-900">
              VIP Email Subscribers ({subscribers.length})
            </h2>
          </div>
          <p className="text-xs text-stone-500 mt-1">
            Customers registered for inspiration, seasonal offers, and the 10% welcome voucher.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleExportCSV}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-stone-300 text-stone-700 hover:bg-stone-50 font-bold text-xs transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4" /> Export CSV
          </button>
          <button
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center gap-1.5 bg-stone-900 hover:bg-amber-600 text-white px-4 py-2.5 rounded-xl font-bold text-xs shadow transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Add Subscriber
          </button>
        </div>
      </div>

      {/* Search Box */}
      <div className="flex items-center gap-3 bg-white p-3.5 rounded-xl border border-stone-200">
        <Search className="w-4 h-4 text-stone-400" />
        <input
          type="text"
          placeholder="Search subscribers by email, name, or discount code..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full text-xs text-stone-800 focus:outline-none placeholder:text-stone-400"
        />
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-stone-700">
            <thead className="bg-stone-50 text-[11px] uppercase tracking-wider text-stone-500 border-b border-stone-200">
              <tr>
                <th className="py-3.5 px-4 font-semibold">Subscriber</th>
                <th className="py-3.5 px-4 font-semibold">Date Subscribed</th>
                <th className="py-3.5 px-4 font-semibold">Welcome Coupon</th>
                <th className="py-3.5 px-4 font-semibold">Source</th>
                <th className="py-3.5 px-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {filteredSubscribers.map((sub) => (
                <tr key={sub.id} className="hover:bg-stone-50/80 transition-colors">
                  <td className="py-4 px-4">
                    <div className="font-semibold text-stone-900">{sub.email}</div>
                    {sub.name && (
                      <div className="text-[11px] text-stone-500 mt-0.5">{sub.name}</div>
                    )}
                  </td>

                  <td className="py-4 px-4 text-stone-600">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-stone-400" />
                      {new Date(sub.subscribedAt).toLocaleDateString(undefined, {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </div>
                  </td>

                  <td className="py-4 px-4">
                    <span className="font-mono font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200 text-[11px]">
                      {sub.couponCode}
                    </span>
                  </td>

                  <td className="py-4 px-4 text-stone-500 text-[11px]">
                    {sub.source}
                  </td>

                  <td className="py-4 px-4 text-right">
                    <button
                      onClick={() => handleDelete(sub.id, sub.email)}
                      className="p-1.5 rounded-lg text-red-500 hover:text-red-700 hover:bg-red-50 transition-colors cursor-pointer"
                      title="Remove Subscriber"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-stone-200 max-w-md w-full p-6 shadow-2xl animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between pb-4 border-b border-stone-100">
              <h3 className="font-serif font-bold text-lg text-stone-900">
                Add VIP Newsletter Subscriber
              </h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-stone-400 hover:text-stone-600 p-1"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAddSubmit} className="mt-4 space-y-4 text-xs">
              <div>
                <label className="block font-medium text-stone-700 mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  placeholder="subscriber@gmail.com"
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-stone-300 text-stone-900 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block font-medium text-stone-700 mb-1">
                  Customer Name (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Fatima Ali"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-stone-300 text-stone-900 focus:outline-none focus:border-amber-500"
                />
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
                  Save Subscriber
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
