import React, { useState } from 'react';
import {
  Package,
  Search,
  Plus,
  Trash2,
  Edit2,
  MessageCircle,
  Eye,
  DollarSign,
  Printer,
  CheckCircle2,
} from 'lucide-react';
import { useStore } from '../../../context/StoreContext';
import { Order, OrderStatus } from '../../../types';

interface OrdersTabProps {
  onSelectOrder: (order: Order) => void;
}

export const OrdersTab: React.FC<OrdersTabProps> = ({ onSelectOrder }) => {
  const {
    orders,
    updateOrderStatus,
    deleteOrder,
    addManualOrder,
    updateOrderDetails,
    products,
    sizes,
    getWhatsAppLink,
    showToast,
  } = useStore();

  const [orderSearch, setOrderSearch] = useState('');
  const [orderStatusFilter, setOrderStatusFilter] = useState<string>('all');
  const [isAddingOrder, setIsAddingOrder] = useState(false);
  const [editingOrder, setEditingOrder] = useState<Order | null>(null);

  // Manual Order Form State
  const [newOrderForm, setNewOrderForm] = useState({
    customerName: '',
    phone: '',
    whatsapp: '',
    email: '',
    address: '',
    area: 'DHA Phase 6',
    city: 'Karachi',
    paymentMethod: 'Cash on Delivery (COD)' as any,
    status: 'New' as OrderStatus,
    productId: products[0]?.id || '',
    sizeId: sizes[0]?.id || '',
    quantity: 1,
    deliveryCharge: 250,
    specialInstructions: 'Manual order created by Admin',
  });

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

  const filteredOrders = orders.filter((ord) => {
    if (orderStatusFilter !== 'all' && ord.status !== orderStatusFilter) return false;
    if (orderSearch.trim()) {
      const q = orderSearch.toLowerCase();
      return (
        ord.id.toLowerCase().includes(q) ||
        ord.customerName.toLowerCase().includes(q) ||
        ord.phone.includes(q) ||
        ord.address.toLowerCase().includes(q) ||
        ord.area.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const handleCreateManualOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newOrderForm.customerName || !newOrderForm.phone) {
      showToast('Please enter customer name and phone', 'error');
      return;
    }

    const prod = products.find((p) => p.id === newOrderForm.productId) || products[0];
    const size = sizes.find((s) => s.id === newOrderForm.sizeId) || sizes[0];
    const itemPrice = Math.round(prod.salePrice * (size ? size.priceMultiplier : 1));
    const subtotal = itemPrice * newOrderForm.quantity;
    const total = subtotal + newOrderForm.deliveryCharge;

    addManualOrder({
      customerName: newOrderForm.customerName,
      phone: newOrderForm.phone,
      whatsapp: newOrderForm.whatsapp || newOrderForm.phone,
      email: newOrderForm.email || 'customer@example.com',
      address: newOrderForm.address || 'Karachi Walk-in / Phone Order',
      area: newOrderForm.area,
      city: newOrderForm.city,
      items: [
        {
          id: `item-${Date.now()}`,
          productId: prod.id,
          productName: prod.name,
          productSlug: prod.slug,
          productImage: prod.images[0],
          sizeId: size.id,
          sizeName: size.name,
          dimensions: size.dimensions,
          quantity: newOrderForm.quantity,
          price: itemPrice,
          isCustom: false,
          specialInstructions: newOrderForm.specialInstructions,
        },
      ],
      subtotal,
      deliveryCharge: newOrderForm.deliveryCharge,
      discount: 0,
      total,
      paymentMethod: newOrderForm.paymentMethod,
      isCustomOrder: false,
      status: newOrderForm.status,
      adminNotes: 'Phone / Walk-in order entered via Admin Panel',
    });

    setIsAddingOrder(false);
  };

  const handleSaveEditOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingOrder) return;

    updateOrderDetails(editingOrder.id, {
      customerName: editingOrder.customerName,
      phone: editingOrder.phone,
      whatsapp: editingOrder.whatsapp,
      email: editingOrder.email,
      address: editingOrder.address,
      area: editingOrder.area,
      city: editingOrder.city,
      status: editingOrder.status,
      total: editingOrder.total,
      adminNotes: editingOrder.adminNotes,
    });

    setEditingOrder(null);
  };

  return (
    <div className="space-y-6">
      {/* Top action bar */}
      <div className="bg-white p-5 rounded-3xl border border-stone-200 shadow-xs flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        <div className="flex-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={orderSearch}
              onChange={(e) => setOrderSearch(e.target.value)}
              placeholder="Search by Order #, Customer, Phone, or Karachi Area..."
              className="w-full pl-10 pr-4 py-2.5 bg-[#FAF8F5] border border-stone-300 rounded-xl text-xs text-stone-900 outline-none focus:border-[#E5A922]"
            />
          </div>

          <select
            value={orderStatusFilter}
            onChange={(e) => setOrderStatusFilter(e.target.value)}
            className="bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2.5 text-xs text-stone-800 font-bold outline-none cursor-pointer"
          >
            <option value="all">All Statuses ({orders.length})</option>
            {statuses.map((s) => (
              <option key={s} value={s}>
                {s} ({orders.filter((o) => o.status === s).length})
              </option>
            ))}
          </select>
        </div>

        <button
          onClick={() => setIsAddingOrder(true)}
          className="inline-flex items-center justify-center gap-2 bg-[#121212] hover:bg-stone-800 text-white px-5 py-2.5 rounded-xl text-xs font-bold shadow-md transition-all shrink-0"
        >
          <Plus className="w-4 h-4 text-[#F5C542]" />
          + Create Manual Order
        </button>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-3xl border border-stone-200 overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="bg-stone-50 border-b border-stone-200 text-stone-500 uppercase font-bold text-[10px]">
                <th className="py-3.5 px-4">Order ID</th>
                <th className="py-3.5 px-4">Customer & Contact</th>
                <th className="py-3.5 px-4">Artwork & Size</th>
                <th className="py-3.5 px-4">Karachi Address</th>
                <th className="py-3.5 px-4">Total Amount</th>
                <th className="py-3.5 px-4">Production Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-stone-400">
                    No orders found matching your search.
                  </td>
                </tr>
              ) : (
                filteredOrders.map((ord) => (
                  <tr key={ord.id} className="hover:bg-stone-50/80 transition-colors">
                    <td className="py-4 px-4 font-mono font-bold text-stone-900 whitespace-nowrap">
                      #{ord.id}
                      {ord.isCustomOrder && (
                        <span className="ml-1.5 bg-purple-100 text-purple-800 text-[9px] font-bold px-1.5 py-0.5 rounded">
                          Custom
                        </span>
                      )}
                      <div className="text-[10px] text-stone-400 font-normal">
                        {new Date(ord.createdAt).toLocaleDateString('en-PK', {
                          month: 'short',
                          day: 'numeric',
                        })}
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className="font-bold text-stone-900 block">{ord.customerName}</span>
                      <span className="text-[11px] text-stone-600 block">{ord.phone}</span>
                      <a
                        href={getWhatsAppLink(
                          `Salam ${ord.customerName}, regarding your NumsWalls order #${ord.id}...`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[10px] text-emerald-700 font-bold hover:underline mt-0.5"
                      >
                        <MessageCircle className="w-3 h-3 fill-current" /> WhatsApp
                      </a>
                    </td>
                    <td className="py-4 px-4">
                      <div className="space-y-0.5 max-w-[200px]">
                        {ord.items.map((it, idx) => (
                          <div key={idx} className="text-stone-800 font-medium truncate">
                            {it.quantity}x {it.productName} ({it.sizeName})
                          </div>
                        ))}
                      </div>
                    </td>
                    <td className="py-4 px-4 text-stone-600 max-w-[180px]">
                      <span className="font-semibold text-stone-800 block">{ord.area}</span>
                      <span className="truncate block text-[11px]">{ord.address}</span>
                    </td>
                    <td className="py-4 px-4 font-bold text-stone-900 whitespace-nowrap">
                      Rs. {ord.total.toLocaleString()}
                      <span className="block text-[10px] text-stone-400 font-normal">
                        {ord.paymentMethod}
                      </span>
                    </td>
                    <td className="py-4 px-4">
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
                    <td className="py-4 px-4 text-right whitespace-nowrap">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => onSelectOrder(ord)}
                          title="View Order Docket"
                          className="p-1.5 text-stone-500 hover:text-stone-900 bg-stone-100 hover:bg-stone-200 rounded-lg transition-colors"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setEditingOrder(ord)}
                          title="Edit Order"
                          className="p-1.5 text-amber-700 hover:text-amber-900 bg-amber-50 hover:bg-amber-100 rounded-lg transition-colors"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => {
                            if (window.confirm(`Are you sure you want to delete order #${ord.id}?`)) {
                              deleteOrder(ord.id);
                            }
                          }}
                          title="Delete Order"
                          className="p-1.5 text-red-600 hover:text-red-800 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* CREATE MANUAL ORDER MODAL */}
      {isAddingOrder && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white max-w-xl w-full rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center pb-3 border-b border-stone-200">
              <div>
                <h3 className="font-serif font-bold text-xl text-stone-900">
                  Create Manual / Phone Order
                </h3>
                <p className="text-xs text-stone-500">
                  Add walk-in, phone, or direct WhatsApp customer orders into workshop pipeline
                </p>
              </div>
              <button
                onClick={() => setIsAddingOrder(false)}
                className="text-stone-400 hover:text-stone-800 text-lg font-bold p-1"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateManualOrder} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-stone-700 mb-1">Customer Full Name *</label>
                  <input
                    type="text"
                    required
                    value={newOrderForm.customerName}
                    onChange={(e) => setNewOrderForm({ ...newOrderForm, customerName: e.target.value })}
                    placeholder="e.g. Asad Siddiqui"
                    className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2.5 outline-none focus:border-[#E5A922]"
                  />
                </div>

                <div>
                  <label className="block font-bold text-stone-700 mb-1">Customer Phone *</label>
                  <input
                    type="text"
                    required
                    value={newOrderForm.phone}
                    onChange={(e) => setNewOrderForm({ ...newOrderForm, phone: e.target.value })}
                    placeholder="e.g. 0321-2810030"
                    className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2.5 outline-none focus:border-[#E5A922]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-stone-700 mb-1">Karachi Area</label>
                  <input
                    type="text"
                    value={newOrderForm.area}
                    onChange={(e) => setNewOrderForm({ ...newOrderForm, area: e.target.value })}
                    placeholder="e.g. Clifton Block 4"
                    className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2.5 outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-stone-700 mb-1">Complete Delivery Address</label>
                  <input
                    type="text"
                    value={newOrderForm.address}
                    onChange={(e) => setNewOrderForm({ ...newOrderForm, address: e.target.value })}
                    placeholder="e.g. House 45-B, Street 12..."
                    className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2.5 outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-[#FAF8F5] p-4 rounded-2xl border border-stone-200">
                <div className="sm:col-span-1">
                  <label className="block font-bold text-stone-700 mb-1">Select Artwork</label>
                  <select
                    value={newOrderForm.productId}
                    onChange={(e) => setNewOrderForm({ ...newOrderForm, productId: e.target.value })}
                    className="w-full bg-white border border-stone-300 rounded-xl px-3 py-2 outline-none font-medium"
                  >
                    {products.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name} (Rs. {p.salePrice})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-stone-700 mb-1">Canvas Size</label>
                  <select
                    value={newOrderForm.sizeId}
                    onChange={(e) => setNewOrderForm({ ...newOrderForm, sizeId: e.target.value })}
                    className="w-full bg-white border border-stone-300 rounded-xl px-3 py-2 outline-none font-medium"
                  >
                    {sizes.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name} ({s.dimensions})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-stone-700 mb-1">Quantity</label>
                  <input
                    type="number"
                    min="1"
                    value={newOrderForm.quantity}
                    onChange={(e) => setNewOrderForm({ ...newOrderForm, quantity: Number(e.target.value) })}
                    className="w-full bg-white border border-stone-300 rounded-xl px-3 py-2 outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-stone-700 mb-1">Delivery Charge (Rs.)</label>
                  <input
                    type="number"
                    value={newOrderForm.deliveryCharge}
                    onChange={(e) => setNewOrderForm({ ...newOrderForm, deliveryCharge: Number(e.target.value) })}
                    className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2 outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-stone-700 mb-1">Initial Status</label>
                  <select
                    value={newOrderForm.status}
                    onChange={(e) => setNewOrderForm({ ...newOrderForm, status: e.target.value as OrderStatus })}
                    className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2 outline-none font-bold"
                  >
                    {statuses.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-stone-200">
                <button
                  type="button"
                  onClick={() => setIsAddingOrder(false)}
                  className="px-4 py-2.5 text-stone-600 font-bold hover:bg-stone-100 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-[#121212] hover:bg-stone-800 text-white font-bold px-6 py-2.5 rounded-xl shadow-md"
                >
                  Create & Dispatch to Workshop
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* EDIT ORDER DETAILS MODAL */}
      {editingOrder && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white max-w-lg w-full rounded-3xl p-6 sm:p-8 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center pb-3 border-b border-stone-200">
              <h3 className="font-serif font-bold text-xl text-stone-900">
                Edit Order #{editingOrder.id}
              </h3>
              <button
                onClick={() => setEditingOrder(null)}
                className="text-stone-400 hover:text-stone-800 text-lg font-bold p-1"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveEditOrder} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-stone-700 mb-1">Customer Name</label>
                <input
                  type="text"
                  value={editingOrder.customerName}
                  onChange={(e) => setEditingOrder({ ...editingOrder, customerName: e.target.value })}
                  className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2 outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-stone-700 mb-1">Phone</label>
                  <input
                    type="text"
                    value={editingOrder.phone}
                    onChange={(e) => setEditingOrder({ ...editingOrder, phone: e.target.value })}
                    className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2 outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-stone-700 mb-1">WhatsApp</label>
                  <input
                    type="text"
                    value={editingOrder.whatsapp}
                    onChange={(e) => setEditingOrder({ ...editingOrder, whatsapp: e.target.value })}
                    className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-stone-700 mb-1">Address</label>
                <input
                  type="text"
                  value={editingOrder.address}
                  onChange={(e) => setEditingOrder({ ...editingOrder, address: e.target.value })}
                  className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2 outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-stone-700 mb-1">Karachi Area</label>
                  <input
                    type="text"
                    value={editingOrder.area}
                    onChange={(e) => setEditingOrder({ ...editingOrder, area: e.target.value })}
                    className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2 outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-stone-700 mb-1">Total Bill (Rs.)</label>
                  <input
                    type="number"
                    value={editingOrder.total}
                    onChange={(e) => setEditingOrder({ ...editingOrder, total: Number(e.target.value) })}
                    className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2 outline-none font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-stone-700 mb-1">Internal Notes</label>
                <textarea
                  rows={2}
                  value={editingOrder.adminNotes || ''}
                  onChange={(e) => setEditingOrder({ ...editingOrder, adminNotes: e.target.value })}
                  className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2 outline-none"
                />
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t border-stone-200">
                <button
                  type="button"
                  onClick={() => setEditingOrder(null)}
                  className="px-4 py-2 text-stone-600 font-bold hover:bg-stone-100 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-[#121212] hover:bg-stone-800 text-white font-bold px-6 py-2 rounded-xl shadow"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
