import React, { useState } from 'react';
import {
  ShieldCheck,
  Truck,
  MessageCircle,
  CheckCircle2,
  Lock,
  ArrowLeft,
  ShoppingBag,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { OrderItem, Order } from '../../types';

interface CheckoutViewProps {
  onBackToShop?: () => void;
  onBackToCart?: () => void;
  onContinueShopping?: () => void;
  onOrderSuccess?: (orderId: string) => void;
  onOrderPlaced?: (order: Order) => void;
}

export const CheckoutView: React.FC<CheckoutViewProps> = ({
  onBackToShop,
  onBackToCart,
  onContinueShopping,
  onOrderSuccess,
  onOrderPlaced,
}) => {
  const {
    cart,
    cartSubtotal,
    siteSettings,
    createOrder,
    clearCart,
    showToast,
    getWhatsAppLink,
  } = useStore();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [sameAsPhone, setSameAsPhone] = useState(true);
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [area, setArea] = useState('DHA Phase 5');
  const [city, setCity] = useState('Karachi');
  const [notes, setNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'whatsapp'>('whatsapp');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isFreeDelivery = cartSubtotal >= siteSettings.freeDeliveryThreshold;
  const deliveryFee = isFreeDelivery ? 0 : siteSettings.deliveryKarachi;
  const total = cartSubtotal + deliveryFee;

  const karachiAreas = [
    'DHA (Defence)',
    'Clifton',
    'PECHS / Tariq Road',
    'Gulshan-e-Iqbal',
    'Gulistan-e-Jauhar',
    'North Nazimabad',
    'Nazimabad',
    'Bahria Town Karachi',
    'Malir Cantt',
    'KDA Scheme 1',
    'Korangi / Creek City',
    'Federal B Area',
    'Saddar / Civil Lines',
    'Other Karachi Area',
  ];

  if (cart.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-stone-100 flex items-center justify-center text-stone-400 mx-auto">
          <ShoppingBag className="w-8 h-8" />
        </div>
        <h2 className="font-serif font-bold text-2xl text-stone-900">Your cart is empty</h2>
        <p className="text-sm text-stone-600">Please add canvas prints to your cart before proceeding to checkout.</p>
        <button
          onClick={onBackToShop}
          className="bg-[#121212] text-white px-6 py-3 rounded-full font-semibold text-xs shadow hover:bg-stone-800"
        >
          Return to Canvas Shop
        </button>
      </div>
    );
  }

  const handleSubmitOrder = (openWhatsAppDirectly = false) => {
    if (!name.trim() || !phone.trim() || !address.trim()) {
      showToast('Please fill in your name, phone number, and delivery address.', 'error');
      return;
    }

    setIsSubmitting(true);

    const orderItems: OrderItem[] = cart.map((c) => ({
      id: c.id,
      productId: c.productId,
      productName: c.productName,
      productImage: c.productImage,
      sizeName: c.sizeName,
      price: c.price,
      quantity: c.quantity,
      isCustom: c.isCustom,
      customImageUrl: c.customImageUrl,
      specialInstructions: c.specialInstructions,
    }));

    const finalWhatsApp = sameAsPhone ? phone : whatsapp || phone;

    const newOrder = createOrder({
      customerName: name,
      phone,
      whatsapp: finalWhatsApp,
      email: email || undefined,
      address,
      area,
      city,
      items: orderItems,
      subtotal: cartSubtotal,
      deliveryCharge: deliveryFee,
      discount: 0,
      total,
      notes: notes || undefined,
      isCustomOrder: cart.some((i) => i.isCustom),
      whatsappMessageSent: openWhatsAppDirectly,
    });

    clearCart();
    setIsSubmitting(false);

    if (openWhatsAppDirectly) {
      let msg = `*NUMSWALLS - NEW ORDER #${newOrder.id}*\n\n`;
      msg += `*Customer:* ${name}\n`;
      msg += `*Phone:* ${phone}\n`;
      msg += `*Delivery Address:* ${address}, ${area}, ${city}\n\n`;
      msg += `*Items Ordered:*\n`;
      orderItems.forEach((it, idx) => {
        msg += `${idx + 1}. ${it.productName} (${it.sizeName}) x${it.quantity} - Rs. ${(it.price * it.quantity).toLocaleString()}\n`;
      });
      msg += `\n*Subtotal:* Rs. ${cartSubtotal.toLocaleString()}\n`;
      msg += `*Delivery:* Rs. ${deliveryFee.toLocaleString()}\n`;
      msg += `*Total Payable:* Rs. ${total.toLocaleString()} (Cash on Delivery / Raast)\n`;
      if (notes) msg += `*Special Note:* ${notes}\n`;
      msg += `\nPlease confirm my order. Thank you!`;

      const waUrl = getWhatsAppLink(msg);
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    }

    showToast(`Order #${newOrder.id} successfully created!`);
    if (onOrderPlaced) {
      onOrderPlaced(newOrder);
    } else if (onOrderSuccess) {
      onOrderSuccess(newOrder.id);
    }
  };

  const handleBack = () => {
    if (onBackToCart) onBackToCart();
    else if (onBackToShop) onBackToShop();
    else if (onContinueShopping) onContinueShopping();
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Back button */}
      <button
        onClick={handleBack}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-600 hover:text-stone-900 mb-6 group"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
        Back to Shopping
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Left: Customer Information Form */}
        <div className="lg:col-span-7 space-y-6">
          <div>
            <span className="text-xs uppercase font-bold tracking-widest text-[#B8860B]">
              Step 2 of 2
            </span>
            <h1 className="font-serif font-bold text-2xl sm:text-3xl text-stone-900 mt-1">
              Delivery Information
            </h1>
            <p className="text-xs sm:text-sm text-stone-500 mt-1">
              Every canvas is custom-printed, stretched onto wooden mounts, and dispatched across Karachi.
            </p>
          </div>

          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-stone-200 shadow-sm space-y-5">
            {/* Full Name */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                Full Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Tariq Mehmood"
                required
                className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-4 py-3 text-sm text-stone-900 outline-none focus:border-[#E5A922] focus:bg-white transition-all"
              />
            </div>

            {/* Phone & WhatsApp */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                  Phone Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="0300-1234567"
                  required
                  className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-4 py-3 text-sm text-stone-900 outline-none focus:border-[#E5A922] focus:bg-white transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                  Email Address <span className="text-stone-400 text-[10px] lowercase">(optional)</span>
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="tariq@example.com"
                  className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-4 py-3 text-sm text-stone-900 outline-none focus:border-[#E5A922] focus:bg-white transition-all"
                />
              </div>
            </div>

            {/* WhatsApp Same Checkbox */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 cursor-pointer text-xs text-stone-700 font-medium select-none">
                <input
                  type="checkbox"
                  checked={sameAsPhone}
                  onChange={(e) => setSameAsPhone(e.target.checked)}
                  className="rounded text-[#25D366] focus:ring-[#25D366]"
                />
                <span>WhatsApp number is the same as phone number</span>
              </label>

              {!sameAsPhone && (
                <input
                  type="tel"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder="WhatsApp Number (03XX-XXXXXXX)"
                  className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-4 py-2.5 text-xs text-stone-900 outline-none focus:border-[#25D366]"
                />
              )}
            </div>

            {/* Street Address */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                Complete Street Address <span className="text-red-500">*</span>
              </label>
              <textarea
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="House / Apartment #, Street #, Block / Phase, Landmark..."
                rows={2}
                required
                className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-4 py-3 text-sm text-stone-900 outline-none focus:border-[#E5A922] focus:bg-white transition-all resize-none"
              />
            </div>

            {/* Area & City */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                  Karachi Area <span className="text-red-500">*</span>
                </label>
                <select
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-4 py-3 text-sm text-stone-900 outline-none focus:border-[#E5A922] focus:bg-white transition-all cursor-pointer"
                >
                  {karachiAreas.map((ar) => (
                    <option key={ar} value={ar}>
                      {ar}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                  City
                </label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full bg-stone-100 border border-stone-300 rounded-xl px-4 py-3 text-sm text-stone-800 font-medium cursor-not-allowed"
                  disabled
                />
              </div>
            </div>

            {/* Special Instructions */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                Special Delivery Notes / Framing Preferences
              </label>
              <input
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g. Call before delivery, gift wrap, or urgent delivery date..."
                className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-4 py-3 text-xs text-stone-900 outline-none focus:border-[#E5A922] focus:bg-white transition-all"
              />
            </div>
          </div>

          {/* Payment Method Selector */}
          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm space-y-3">
            <h3 className="font-bold text-sm text-stone-900">Select Order & Confirmation Method</h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label
                onClick={() => setPaymentMethod('whatsapp')}
                className={`flex items-start gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                  paymentMethod === 'whatsapp'
                    ? 'border-[#25D366] bg-emerald-50/40 shadow-xs'
                    : 'border-stone-200 hover:border-stone-300'
                }`}
              >
                <div className="w-5 h-5 rounded-full border-2 flex items-center justify-center mt-0.5 shrink-0 border-[#25D366]">
                  {paymentMethod === 'whatsapp' && (
                    <div className="w-2.5 h-2.5 rounded-full bg-[#25D366]" />
                  )}
                </div>
                <div>
                  <span className="font-bold text-xs text-stone-900 block flex items-center gap-1.5">
                    <MessageCircle className="w-4 h-4 text-[#25D366] fill-current" /> WhatsApp Instant Order
                  </span>
                  <span className="text-[11px] text-stone-500 leading-snug block mt-0.5">
                    Fastest confirmation directly with our Karachi workshop manager.
                  </span>
                </div>
              </label>

              <label
                onClick={() => setPaymentMethod('cod')}
                className={`flex items-start gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                  paymentMethod === 'cod'
                    ? 'border-[#121212] bg-stone-50 shadow-xs'
                    : 'border-stone-200 hover:border-stone-300'
                }`}
              >
                <div className="w-5 h-5 rounded-full border-2 flex items-center justify-center mt-0.5 shrink-0 border-[#121212]">
                  {paymentMethod === 'cod' && (
                    <div className="w-2.5 h-2.5 rounded-full bg-[#121212]" />
                  )}
                </div>
                <div>
                  <span className="font-bold text-xs text-stone-900 block flex items-center gap-1.5">
                    <Truck className="w-4 h-4 text-stone-800" /> Cash on Delivery (COD)
                  </span>
                  <span className="text-[11px] text-stone-500 leading-snug block mt-0.5">
                    Pay when the canvas arrives at your doorstep in Karachi.
                  </span>
                </div>
              </label>
            </div>
          </div>
        </div>

        {/* Right: Order Summary */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#FAF8F5] p-6 rounded-2xl border border-stone-300/80 shadow-sm space-y-5 sticky top-28">
            <h3 className="font-serif font-bold text-stone-900 text-lg border-b border-stone-200 pb-3">
              Order Summary ({cart.length} items)
            </h3>

            {/* List of items */}
            <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
              {cart.map((item) => (
                <div key={item.id} className="flex items-center gap-3 bg-white p-2.5 rounded-xl border border-stone-200/80">
                  <img
                    src={item.productImage}
                    alt={item.productName}
                    className="w-14 h-14 rounded-lg object-cover border border-stone-100"
                  />
                  <div className="flex-1 min-w-0">
                    <h5 className="font-semibold text-xs text-stone-900 truncate">
                      {item.productName}
                    </h5>
                    <p className="text-[11px] text-stone-500">
                      {item.sizeName} • Qty: {item.quantity}
                    </p>
                    <span className="text-xs font-bold text-stone-900">
                      Rs. {(item.price * item.quantity).toLocaleString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Calculations */}
            <div className="space-y-2 text-xs border-t border-stone-200 pt-4">
              <div className="flex justify-between text-stone-600">
                <span>Canvas Subtotal:</span>
                <span className="font-semibold text-stone-900">
                  Rs. {cartSubtotal.toLocaleString()}
                </span>
              </div>

              <div className="flex justify-between text-stone-600">
                <span className="flex items-center gap-1">
                  <Truck className="w-3.5 h-3.5 text-stone-400" />
                  Karachi Delivery Fee:
                </span>
                <span className="font-semibold text-stone-900">
                  {isFreeDelivery ? (
                    <span className="text-emerald-700 font-bold uppercase">FREE</span>
                  ) : (
                    `Rs. ${deliveryFee}`
                  )}
                </span>
              </div>

              <div className="flex justify-between text-stone-900 font-bold text-base border-t border-stone-200 pt-3">
                <span>Total Amount:</span>
                <span className="text-[#121212]">
                  Rs. {total.toLocaleString()}
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2.5 pt-2">
              <button
                id="checkout-submit-whatsapp-btn"
                onClick={() => handleSubmitOrder(true)}
                disabled={isSubmitting}
                className="w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white py-3.5 rounded-xl font-bold text-xs sm:text-sm shadow-md transition-all active:scale-[0.99]"
              >
                <MessageCircle className="w-5 h-5 fill-current" />
                <span>Confirm & Send Order to WhatsApp</span>
              </button>

              <button
                id="checkout-submit-standard-btn"
                onClick={() => handleSubmitOrder(false)}
                disabled={isSubmitting}
                className="w-full flex items-center justify-center gap-2 bg-[#121212] hover:bg-stone-800 text-white py-3.5 rounded-xl font-bold text-xs sm:text-sm shadow-sm transition-all"
              >
                <CheckCircle2 className="w-4 h-4 text-[#E5A922]" />
                <span>Confirm Order (Cash on Delivery)</span>
              </button>
            </div>

            {/* Trust badge */}
            <div className="flex items-center justify-center gap-2 text-[11px] text-stone-500 pt-2 border-t border-stone-200/60">
              <ShieldCheck className="w-4 h-4 text-[#E5A922]" />
              <span>100% Satisfaction Guarantee • Handcrafted in Karachi</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
