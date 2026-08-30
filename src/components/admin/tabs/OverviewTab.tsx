import React from 'react';
import {
  TrendingUp,
  DollarSign,
  Clock,
  Image as ImageIcon,
  ShoppingBag,
  CheckCircle2,
  Package,
  Layers,
  Tag,
  Users,
  Settings,
  Plus,
} from 'lucide-react';
import { useStore } from '../../../context/StoreContext';
import { OrderStatus } from '../../../types';

interface OverviewTabProps {
  setActiveTab: (tab: any) => void;
  onSelectOrder: (order: any) => void;
}

export const OverviewTab: React.FC<OverviewTabProps> = ({ setActiveTab, onSelectOrder }) => {
  const { orders, products, categories, customers, updateOrderStatus, siteSettings } = useStore();

  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const activeOrdersCount = orders.filter(
    (o) => !['Delivered', 'Cancelled'].includes(o.status)
  ).length;
  const customOrdersCount = orders.filter((o) => o.isCustomOrder).length;

  const statuses: OrderStatus[] = [
    'New',
    'WhatsApp Contacted',
    'Confirmed',
    'Printing',
    'Mounted',
    'Ready',
    'Out for Delivery',
    'Delivered',
    'Cancelled',
  ];

  const getStatusBadge = (status: OrderStatus) => {
    switch (status) {
      case 'New':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'WhatsApp Contacted':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'Confirmed':
        return 'bg-indigo-100 text-indigo-800 border-indigo-200';
      case 'Printing':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'Mounted':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'Ready':
        return 'bg-teal-100 text-teal-800 border-teal-200';
      case 'Out for Delivery':
        return 'bg-cyan-100 text-cyan-800 border-cyan-200';
      case 'Delivered':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'Cancelled':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-stone-100 text-stone-800 border-stone-200';
    }
  };

  return (
    <div className="space-y-8">
      {/* 4 Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-stone-500 text-xs font-bold uppercase tracking-wider">
            <span>Total Sales</span>
            <DollarSign className="w-4 h-4 text-[#E5A922]" />
          </div>
          <div className="font-serif font-bold text-2xl sm:text-3xl text-stone-900">
            Rs. {totalRevenue.toLocaleString()}
          </div>
          <div className="text-[11px] text-emerald-600 font-semibold flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" /> From {orders.length} total orders
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-stone-500 text-xs font-bold uppercase tracking-wider">
            <span>Active Pipeline</span>
            <Clock className="w-4 h-4 text-amber-500" />
          </div>
          <div className="font-serif font-bold text-2xl sm:text-3xl text-stone-900">
            {activeOrdersCount}
          </div>
          <div className="text-[11px] text-amber-700 font-medium">
            In printing / wooden mounting
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-stone-500 text-xs font-bold uppercase tracking-wider">
            <span>Custom Photos</span>
            <ImageIcon className="w-4 h-4 text-purple-500" />
          </div>
          <div className="font-serif font-bold text-2xl sm:text-3xl text-stone-900">
            {customOrdersCount}
          </div>
          <div className="text-[11px] text-purple-700 font-medium">
            Customer uploaded images
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-stone-500 text-xs font-bold uppercase tracking-wider">
            <span>Catalog Items</span>
            <ShoppingBag className="w-4 h-4 text-blue-500" />
          </div>
          <div className="font-serif font-bold text-2xl sm:text-3xl text-stone-900">
            {products.length}
          </div>
          <div className="text-[11px] text-stone-500 font-medium">
            Across {categories.length} categories
          </div>
        </div>
      </div>

      {/* Quick Website Management Hub */}
      <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-xs space-y-4">
        <h3 className="font-serif font-bold text-lg text-stone-900">
          Complete Website Content Management Hub
        </h3>
        <p className="text-xs text-stone-500">
          Every part of the NumsWalls website can be updated directly with instant preview and live persistence:
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-2">
          {[
            { id: 'products', label: 'Manage Artworks', icon: ShoppingBag, desc: `${products.length} Items` },
            { id: 'categories', label: 'Art Categories', icon: Layers, desc: `${categories.length} Categories` },
            { id: 'coupons', label: 'Promo Coupons', icon: Tag, desc: 'Discount Codes' },
            { id: 'customers', label: 'Customer CRM', icon: Users, desc: `${customers.length} Buyers` },
            { id: 'homepage', label: 'Homepage Banners', icon: TrendingUp, desc: 'Hero & Offers' },
            { id: 'settings', label: 'Store & PIN', icon: Settings, desc: 'PIN: 1980 / WhatsApp' },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className="p-4 rounded-2xl bg-stone-50 hover:bg-stone-100 border border-stone-200 text-left transition-all hover:border-[#B8860B] group"
              >
                <div className="w-9 h-9 rounded-xl bg-white border border-stone-200 flex items-center justify-center text-stone-800 group-hover:bg-[#121212] group-hover:text-[#F5C542] transition-colors mb-2">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="font-bold text-xs text-stone-900">{item.label}</div>
                <div className="text-[11px] text-stone-500">{item.desc}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Recent Karachi Orders Overview */}
      <div className="bg-white rounded-3xl border border-stone-200 overflow-hidden shadow-xs space-y-4 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-serif font-bold text-lg text-stone-900">
              Latest Orders Pipeline
            </h3>
            <p className="text-xs text-stone-500">
              Click order to view workshop docket, client details, or WhatsApp message
            </p>
          </div>

          <button
            onClick={() => setActiveTab('orders')}
            className="text-xs font-bold text-[#B8860B] hover:underline"
          >
            View all {orders.length} orders →
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b border-stone-200 text-stone-400 uppercase font-bold text-[10px]">
                <th className="pb-3">Order ID</th>
                <th className="pb-3">Customer</th>
                <th className="pb-3">Items</th>
                <th className="pb-3">Karachi Area</th>
                <th className="pb-3">Total</th>
                <th className="pb-3">Status</th>
                <th className="pb-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {orders.slice(0, 6).map((ord) => (
                <tr key={ord.id} className="hover:bg-stone-50/80 transition-colors">
                  <td className="py-3.5 font-bold font-mono text-stone-900">
                    #{ord.id}
                    {ord.isCustomOrder && (
                      <span className="ml-1.5 bg-purple-100 text-purple-800 text-[9px] font-bold px-1.5 py-0.5 rounded">
                        Custom
                      </span>
                    )}
                  </td>
                  <td className="py-3.5 font-semibold text-stone-800">
                    {ord.customerName}
                    <span className="block text-[10px] text-stone-400 font-normal">
                      {ord.phone}
                    </span>
                  </td>
                  <td className="py-3.5 text-stone-600">
                    {ord.items.length} canvas(es)
                  </td>
                  <td className="py-3.5 text-stone-600">{ord.area || 'Karachi'}</td>
                  <td className="py-3.5 font-bold text-stone-900">
                    Rs. {ord.total.toLocaleString()}
                  </td>
                  <td className="py-3.5">
                    <select
                      value={ord.status}
                      onChange={(e) => updateOrderStatus(ord.id, e.target.value as OrderStatus)}
                      className={`text-[11px] font-bold px-2.5 py-1 rounded-full border cursor-pointer outline-none ${getStatusBadge(
                        ord.status
                      )}`}
                    >
                      {statuses.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="py-3.5 text-right">
                    <button
                      onClick={() => onSelectOrder(ord)}
                      className="bg-stone-100 hover:bg-stone-200 text-stone-800 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors"
                    >
                      View Docket
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
