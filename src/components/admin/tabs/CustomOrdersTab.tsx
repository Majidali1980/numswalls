import React from 'react';
import { Image as ImageIcon, MessageCircle, ExternalLink, Eye, CheckCircle2, Clock } from 'lucide-react';
import { useStore } from '../../../context/StoreContext';
import { Order, OrderStatus } from '../../../types';

interface CustomOrdersTabProps {
  onSelectOrder: (order: Order) => void;
}

export const CustomOrdersTab: React.FC<CustomOrdersTabProps> = ({ onSelectOrder }) => {
  const { orders, updateOrderStatus, getWhatsAppLink } = useStore();

  const customOrders = orders.filter((o) => o.isCustomOrder);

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

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-xs flex items-center justify-between">
        <div>
          <h3 className="font-serif font-bold text-xl text-stone-900">
            Custom Client Photo Prints ({customOrders.length})
          </h3>
          <p className="text-xs text-stone-500">
            Directly inspect customer uploaded photos, check resolution, frame specifications, and send WhatsApp proof approval.
          </p>
        </div>
      </div>

      {customOrders.length === 0 ? (
        <div className="bg-white p-12 rounded-3xl border border-stone-200 text-center text-stone-400">
          <ImageIcon className="w-12 h-12 mx-auto mb-3 text-stone-300" />
          <p className="font-semibold text-sm">No custom photo orders received yet.</p>
          <p className="text-xs mt-1">When customers upload their photos via the Custom Canvas Maker, they will appear here with instant download links.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {customOrders.map((ord) => {
            const item = ord.items[0];
            const imgUrl = item?.customImageUrl || item?.productImage;
            return (
              <div
                key={ord.id}
                className="bg-white rounded-3xl border border-stone-200 p-6 shadow-xs space-y-5 hover:border-[#B8860B] transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className="font-mono font-bold text-sm text-stone-900">
                      Order #{ord.id}
                    </span>
                    <span className="ml-2 bg-purple-100 text-purple-800 text-[10px] font-bold px-2 py-0.5 rounded-full">
                      Custom Upload
                    </span>
                    <p className="text-xs text-stone-500 mt-1">
                      {ord.customerName} • {ord.phone} ({ord.area})
                    </p>
                  </div>

                  <select
                    value={ord.status}
                    onChange={(e) => updateOrderStatus(ord.id, e.target.value as OrderStatus)}
                    className="text-xs font-bold px-3 py-1.5 rounded-full border border-stone-300 bg-stone-50 outline-none"
                  >
                    {statuses.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Photo Preview Card */}
                <div className="relative aspect-video rounded-2xl overflow-hidden bg-stone-900 border border-stone-200 flex items-center justify-center group">
                  {imgUrl ? (
                    <img
                      src={imgUrl}
                      alt="Custom client artwork"
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <div className="text-stone-400 text-xs">No image provided</div>
                  )}

                  {imgUrl && (
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                      <a
                        href={imgUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-white text-stone-900 text-xs font-bold px-4 py-2 rounded-xl flex items-center gap-1.5 shadow"
                      >
                        <ExternalLink className="w-3.5 h-3.5" /> High-Res Download
                      </a>
                    </div>
                  )}
                </div>

                {/* Specifications & Notes */}
                <div className="bg-[#FAF8F5] p-4 rounded-2xl border border-stone-200 text-xs space-y-1.5">
                  <div className="flex justify-between">
                    <span className="text-stone-500 font-medium">Selected Size:</span>
                    <span className="font-bold text-stone-900">{item?.sizeName} ({item?.dimensions})</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-500 font-medium">Framing / Mount:</span>
                    <span className="font-bold text-stone-900">400 GSM Canvas + Borderless Wooden Mount</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-500 font-medium">Total Bill:</span>
                    <span className="font-bold text-stone-900">Rs. {ord.total.toLocaleString()}</span>
                  </div>
                  {item?.specialInstructions && (
                    <div className="pt-1 text-amber-800 italic">
                      Client Note: "{item.specialInstructions}"
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="flex items-center justify-between pt-2">
                  <a
                    href={getWhatsAppLink(
                      `Salam ${ord.customerName}! Here is the print preview for your custom NumsWalls order #${ord.id} (${item?.sizeName}). Please confirm so we can start printing.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 bg-[#25D366] hover:bg-[#20bd5a] text-white px-4 py-2.5 rounded-xl font-bold text-xs shadow-xs"
                  >
                    <MessageCircle className="w-4 h-4 fill-current" /> Send WhatsApp Proof
                  </a>

                  <button
                    onClick={() => onSelectOrder(ord)}
                    className="bg-stone-100 hover:bg-stone-200 text-stone-800 px-4 py-2.5 rounded-xl font-bold text-xs transition-colors flex items-center gap-1.5"
                  >
                    <Eye className="w-3.5 h-3.5" /> Full Docket
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
