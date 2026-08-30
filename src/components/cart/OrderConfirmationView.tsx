import React, { useEffect } from 'react';
import {
  CheckCircle2,
  Printer,
  MessageCircle,
  ArrowRight,
  Package,
  Calendar,
  MapPin,
  Clock,
  ShieldCheck,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useStore } from '../../context/StoreContext';

import { Order } from '../../types';

interface OrderConfirmationViewProps {
  orderId?: string;
  order?: Order;
  onNavigateHome?: () => void;
  onNavigateShop?: () => void;
  onContinueShopping?: () => void;
}

export const OrderConfirmationView: React.FC<OrderConfirmationViewProps> = ({
  orderId,
  order: propOrder,
  onNavigateHome,
  onNavigateShop,
  onContinueShopping,
}) => {
  const { getOrderById, siteSettings, getWhatsAppLink } = useStore();
  const order = propOrder || (orderId ? getOrderById(orderId) : undefined);

  const handleContinue = () => {
    if (onContinueShopping) onContinueShopping();
    else if (onNavigateHome) onNavigateHome();
    else if (onNavigateShop) onNavigateShop();
  };

  useEffect(() => {
    // Launch celebratory confetti
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#E5A922', '#D4AF37', '#121212', '#25D366'],
      });
    } catch (e) {
      console.warn('Confetti trigger error:', e);
    }
  }, []);

  if (!order) {
    return (
      <div className="max-w-xl mx-auto px-4 py-24 text-center space-y-4">
        <h2 className="text-xl font-bold text-stone-800">Order not found</h2>
        <button
          onClick={handleContinue}
          className="bg-stone-900 text-white px-5 py-2.5 rounded-full text-xs font-semibold"
        >
          Return to Home
        </button>
      </div>
    );
  }

  const handlePrint = () => {
    window.print();
  };

  const handleWhatsAppChat = () => {
    const msg = `Hello NumsWalls! I have placed Order #${order.id} under the name of ${order.customerName}. Please update me regarding printing & delivery.`;
    const url = getWhatsAppLink(msg);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
      {/* Top Success Banner */}
      <div className="text-center space-y-3 mb-8 print:hidden">
        <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-sm">
          <CheckCircle2 className="w-9 h-9" />
        </div>
        <span className="text-xs uppercase font-bold tracking-widest text-[#B8860B]">
          Thank You For Choosing NumsWalls
        </span>
        <h1 className="font-serif font-bold text-3xl sm:text-4xl text-stone-900">
          Order Confirmed!
        </h1>
        <p className="text-xs sm:text-sm text-stone-600 max-w-md mx-auto">
          We have received your order <strong className="text-stone-900 font-bold">#{order.id}</strong>. Our Karachi framing studio has queued your canvas for printing on 400 GSM museum canvas.
        </p>
      </div>

      {/* Production Progress Step Tracker */}
      <div className="bg-[#FAF8F5] p-5 sm:p-6 rounded-2xl border border-stone-300/80 shadow-xs mb-8 print:hidden">
        <h4 className="font-serif font-bold text-xs uppercase tracking-wider text-stone-700 mb-4 flex items-center gap-2">
          <Clock className="w-4 h-4 text-[#E5A922]" /> Production & Delivery Pipeline (Karachi)
        </h4>

        <div className="grid grid-cols-4 gap-2 text-center text-[10px] sm:text-xs">
          <div className="space-y-1">
            <div className="w-7 h-7 mx-auto rounded-full bg-[#121212] text-[#F5C542] flex items-center justify-center font-bold">
              1
            </div>
            <span className="font-bold text-stone-900 block">Received</span>
            <span className="text-[10px] text-stone-500 hidden sm:block">Queue assigned</span>
          </div>

          <div className="space-y-1">
            <div className="w-7 h-7 mx-auto rounded-full bg-amber-100 text-[#B8860B] border border-amber-300 flex items-center justify-center font-bold">
              2
            </div>
            <span className="font-bold text-stone-800 block">400 GSM Print</span>
            <span className="text-[10px] text-stone-500 hidden sm:block">UV pigment inks</span>
          </div>

          <div className="space-y-1">
            <div className="w-7 h-7 mx-auto rounded-full bg-stone-100 text-stone-500 flex items-center justify-center font-bold">
              3
            </div>
            <span className="font-medium text-stone-600 block">Wood Mount</span>
            <span className="text-[10px] text-stone-400 hidden sm:block">Borderless wrap</span>
          </div>

          <div className="space-y-1">
            <div className="w-7 h-7 mx-auto rounded-full bg-stone-100 text-stone-500 flex items-center justify-center font-bold">
              4
            </div>
            <span className="font-medium text-stone-600 block">Delivery</span>
            <span className="text-[10px] text-stone-400 hidden sm:block">3-5 days in Karachi</span>
          </div>
        </div>
      </div>

      {/* Printable Invoice Card */}
      <div
        id="printable-invoice"
        className="bg-white p-6 sm:p-10 rounded-2xl border border-stone-300 shadow-sm space-y-6 print:border-none print:shadow-none print:p-0"
      >
        {/* Header Invoice Meta */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-6 border-b border-stone-200 gap-4">
          <div>
            <div className="text-xl font-display font-bold text-stone-900">
              NUMS<span className="text-[#D4AF37]">WALLS</span>
            </div>
            <p className="text-xs text-stone-500">Premium Canvas Studio • Karachi, Pakistan</p>
          </div>

          <div className="text-left sm:text-right">
            <div className="text-xs font-bold uppercase tracking-wider text-stone-400">
              Invoice Ref
            </div>
            <div className="text-lg font-bold font-mono text-stone-900">
              #{order.id}
            </div>
            <div className="text-[11px] text-stone-500">
              {new Date(order.createdAt).toLocaleDateString('en-GB', {
                day: 'numeric',
                month: 'short',
                year: 'numeric',
              })}
            </div>
          </div>
        </div>

        {/* Customer & Shipping Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="bg-[#FAF8F5] p-4 rounded-xl border border-stone-200">
            <span className="font-bold text-stone-900 uppercase tracking-wider block mb-1">
              Customer Details
            </span>
            <p className="text-stone-800 font-semibold">{order.customerName}</p>
            <p className="text-stone-600">Phone: {order.phone}</p>
            <p className="text-stone-600">WhatsApp: {order.whatsapp}</p>
            {order.email && <p className="text-stone-600">{order.email}</p>}
          </div>

          <div className="bg-[#FAF8F5] p-4 rounded-xl border border-stone-200">
            <span className="font-bold text-stone-900 uppercase tracking-wider block mb-1">
              Delivery Address (Karachi)
            </span>
            <p className="text-stone-800 font-medium">{order.address}</p>
            <p className="text-stone-600">{order.area}, {order.city}</p>
            <p className="text-[#B8860B] font-semibold mt-1">Payment: Cash on Delivery</p>
          </div>
        </div>

        {/* Items Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b border-stone-200 text-stone-500 uppercase tracking-wider font-bold">
                <th className="pb-2">Canvas Artwork</th>
                <th className="pb-2">Size</th>
                <th className="pb-2 text-center">Qty</th>
                <th className="pb-2 text-right">Price</th>
                <th className="pb-2 text-right">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {order.items.map((item) => (
                <tr key={item.id} className="py-3">
                  <td className="py-3 pr-2">
                    <div className="font-semibold text-stone-900">{item.productName}</div>
                    {item.specialInstructions && (
                      <div className="text-[10px] text-stone-500 italic">
                        Note: {item.specialInstructions}
                      </div>
                    )}
                  </td>
                  <td className="py-3 text-stone-700">{item.sizeName}</td>
                  <td className="py-3 text-center text-stone-700 font-medium">{item.quantity}</td>
                  <td className="py-3 text-right text-stone-700">Rs. {item.price.toLocaleString()}</td>
                  <td className="py-3 text-right font-bold text-stone-900">
                    Rs. {(item.price * item.quantity).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Totals */}
        <div className="border-t border-stone-200 pt-4 space-y-1.5 text-xs">
          <div className="flex justify-between text-stone-600">
            <span>Subtotal:</span>
            <span>Rs. {order.subtotal.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-stone-600">
            <span>Karachi Delivery:</span>
            <span>{order.deliveryCharge === 0 ? 'FREE' : `Rs. ${order.deliveryCharge}`}</span>
          </div>
          <div className="flex justify-between text-sm sm:text-base font-bold text-stone-900 pt-2 border-t border-stone-200">
            <span>Total Payable Amount:</span>
            <span className="text-[#121212]">Rs. {order.total.toLocaleString()}</span>
          </div>
        </div>

        {/* Footer Note */}
        <div className="text-center text-[11px] text-stone-500 pt-4 border-t border-stone-100">
          Thank you for choosing NumsWalls. For support or custom modifications, reach us on WhatsApp: {siteSettings.formattedPhone}
        </div>
      </div>

      {/* Bottom Action Controls */}
      <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 print:hidden">
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <button
            onClick={handlePrint}
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 bg-stone-100 hover:bg-stone-200 text-stone-800 px-5 py-3 rounded-xl text-xs font-semibold transition-colors"
          >
            <Printer className="w-4 h-4" /> Print Invoice
          </button>

          <button
            onClick={handleWhatsAppChat}
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white px-5 py-3 rounded-xl text-xs font-bold transition-colors shadow-sm"
          >
            <MessageCircle className="w-4 h-4 fill-current" /> WhatsApp Support
          </button>
        </div>

        <button
          onClick={handleContinue}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#121212] hover:bg-stone-800 text-white px-6 py-3 rounded-xl text-xs font-bold transition-all shadow"
        >
          <span>Continue Exploring</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
