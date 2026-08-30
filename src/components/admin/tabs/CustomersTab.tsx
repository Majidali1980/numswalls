import React, { useState } from 'react';
import { Users, Search, MessageCircle, ShoppingBag, DollarSign } from 'lucide-react';
import { useStore } from '../../../context/StoreContext';

export const CustomersTab: React.FC = () => {
  const { customers, getWhatsAppLink } = useStore();
  const [search, setSearch] = useState('');

  const filteredCustomers = customers.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.phone.includes(search) ||
      c.email.toLowerCase().includes(search.toLowerCase()) ||
      c.area.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-xs flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-serif font-bold text-xl text-stone-900">
            Karachi Customer Directory ({customers.length})
          </h3>
          <p className="text-xs text-stone-500">
            Client profiles compiled automatically from verified orders with lifetime spend metrics.
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search customers..."
            className="w-full pl-10 pr-4 py-2.5 bg-[#FAF8F5] border border-stone-300 rounded-xl text-xs text-stone-900 outline-none focus:border-[#E5A922]"
          />
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-stone-200 overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="bg-stone-50 border-b border-stone-200 text-stone-500 uppercase font-bold text-[10px]">
                <th className="py-3.5 px-4">Customer Name</th>
                <th className="py-3.5 px-4">Phone & WhatsApp</th>
                <th className="py-3.5 px-4">Primary Area</th>
                <th className="py-3.5 px-4">Total Orders</th>
                <th className="py-3.5 px-4">Lifetime Spend</th>
                <th className="py-3.5 px-4 text-right">Direct Outreach</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {filteredCustomers.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-stone-400">
                    No customers found.
                  </td>
                </tr>
              ) : (
                filteredCustomers.map((cust) => (
                  <tr key={cust.id} className="hover:bg-stone-50/80 transition-colors">
                    <td className="py-4 px-4">
                      <div className="font-bold text-stone-900">{cust.name}</div>
                      <div className="text-[11px] text-stone-400">{cust.email}</div>
                    </td>
                    <td className="py-4 px-4 font-mono font-semibold text-stone-800">
                      {cust.phone}
                    </td>
                    <td className="py-4 px-4 text-stone-600">
                      <span className="font-medium text-stone-800">{cust.area}</span>
                      <span className="block text-[11px] text-stone-400 truncate max-w-xs">
                        {cust.address}
                      </span>
                    </td>
                    <td className="py-4 px-4 font-bold text-stone-900">
                      {cust.totalOrders} order(s)
                    </td>
                    <td className="py-4 px-4 font-bold text-emerald-700">
                      Rs. {cust.totalSpent.toLocaleString()}
                    </td>
                    <td className="py-4 px-4 text-right">
                      <a
                        href={getWhatsAppLink(`Salam ${cust.name}! NumsWalls Karachi here. We have special new wall art arrivals that match your home aesthetic.`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 bg-[#25D366] hover:bg-[#20bd5a] text-white px-3.5 py-1.5 rounded-xl font-bold text-[11px] shadow-xs"
                      >
                        <MessageCircle className="w-3.5 h-3.5 fill-current" /> WhatsApp VIP
                      </a>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
