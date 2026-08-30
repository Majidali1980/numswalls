import React from 'react';
import {
  X,
  Plus,
  Minus,
  Trash2,
  ArrowRight,
  ShoppingBag,
  Sparkles,
  MessageCircle,
  Truck,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';

interface CartDrawerProps {
  isOpen?: boolean;
  onClose?: () => void;
  onProceedToCheckout: () => void;
  onNavigateToShop?: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen: propIsOpen,
  onClose: propOnClose,
  onProceedToCheckout,
  onNavigateToShop,
}) => {
  const {
    cart,
    isCartOpen: storeIsCartOpen,
    closeCart,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    cartSubtotal,
    siteSettings,
    getWhatsAppLink,
  } = useStore();

  const isCartVisible = propIsOpen !== undefined ? propIsOpen : storeIsCartOpen;

  const handleClose = () => {
    if (propOnClose) propOnClose();
    closeCart();
  };

  if (!isCartVisible) return null;

  const isFreeDelivery = cartSubtotal >= siteSettings.freeDeliveryThreshold;
  const amountNeededForFreeDelivery = Math.max(0, siteSettings.freeDeliveryThreshold - cartSubtotal);

  // Generate WhatsApp cart message
  const handleOrderCartOnWhatsApp = () => {
    let msg = `Hello NumsWalls!\n\nI would like to order the following items from my cart:\n\n`;
    cart.forEach((item, index) => {
      msg += `${index + 1}. *${item.productName}*\n   Size: ${item.sizeName}\n   Qty: ${item.quantity}\n   Price: Rs. ${(item.price * item.quantity).toLocaleString()}\n`;
      if (item.specialInstructions) {
        msg += `   Note: ${item.specialInstructions}\n`;
      }
      msg += `\n`;
    });

    const delivery = isFreeDelivery ? 0 : siteSettings.deliveryKarachi;
    const total = cartSubtotal + delivery;

    msg += `---------------------------\n`;
    msg += `*Subtotal:* Rs. ${cartSubtotal.toLocaleString()}\n`;
    msg += `*Estimated Delivery (Karachi):* ${isFreeDelivery ? 'FREE (Threshold met)' : `Rs. ${delivery}`}\n`;
    msg += `*Total:* Rs. ${total.toLocaleString()}\n\n`;
    msg += `Please let me know how to proceed with confirmation. Thank you!`;

    const url = getWhatsAppLink(msg);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={handleClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between animate-in slide-in-from-right duration-300">
          {/* Header */}
          <div className="p-4 sm:p-5 border-b border-stone-100 flex items-center justify-between bg-[#FAF8F5]">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-[#121212] text-[#F5C542] flex items-center justify-center">
                <ShoppingBag className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-stone-900 text-base">Your Cart</h3>
                <span className="text-xs text-stone-500">
                  {cart.length} {cart.length === 1 ? 'item' : 'items'} selected
                </span>
              </div>
            </div>

            <button
              onClick={handleClose}
              className="p-2 text-stone-400 hover:text-stone-700 rounded-full hover:bg-stone-200/60 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress Indicator */}
          <div className="px-5 py-2.5 bg-amber-50/70 border-b border-amber-100 text-xs">
            <div className="flex items-center justify-between font-semibold text-amber-900 mb-1">
              <span className="flex items-center gap-1.5">
                <Truck className="w-3.5 h-3.5 text-[#E5A922]" />
                {isFreeDelivery
                  ? '🎉 You unlocked FREE Karachi Delivery!'
                  : `Add Rs. ${amountNeededForFreeDelivery.toLocaleString()} more for FREE Delivery`}
              </span>
              <span className="text-[10px] text-amber-700">Threshold: Rs. {siteSettings.freeDeliveryThreshold}</span>
            </div>
            <div className="w-full bg-amber-200/60 h-1.5 rounded-full overflow-hidden">
              <div
                className="bg-[#E5A922] h-full transition-all duration-500 rounded-full"
                style={{
                  width: `${Math.min(100, (cartSubtotal / siteSettings.freeDeliveryThreshold) * 100)}%`,
                }}
              />
            </div>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
                <div className="w-16 h-16 rounded-full bg-stone-100 flex items-center justify-center text-stone-400">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-serif font-bold text-stone-800 text-lg">Your cart is empty</h4>
                  <p className="text-xs text-stone-500 max-w-xs">
                    Explore our museum-grade 400 GSM canvas collection or create your own custom print.
                  </p>
                </div>
                <button
                  onClick={() => {
                    handleClose();
                    if (onNavigateToShop) onNavigateToShop();
                  }}
                  className="bg-[#121212] hover:bg-stone-800 text-white text-xs font-semibold px-6 py-3 rounded-full shadow transition-transform active:scale-95"
                >
                  Explore Canvas Gallery
                </button>
              </div>
            ) : (
              cart.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-3.5 p-3 rounded-2xl border border-stone-200/80 bg-white hover:border-amber-300/80 transition-all shadow-xs"
                >
                  {/* Thumbnail */}
                  <img
                    src={item.productImage}
                    alt={item.productName}
                    className="w-20 h-20 rounded-xl object-cover border border-stone-100 shrink-0"
                  />

                  {/* Details */}
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-semibold text-xs sm:text-sm text-stone-900 line-clamp-1">
                          {item.productName}
                        </h4>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-stone-400 hover:text-red-500 p-0.5"
                          title="Remove item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="flex items-center gap-2 mt-0.5 text-[11px] text-stone-500">
                        <span className="bg-stone-100 px-2 py-0.5 rounded font-medium text-stone-700">
                          {item.sizeName}
                        </span>
                        {item.isCustom && (
                          <span className="bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded text-[10px] font-bold">
                            Custom Photo
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-2 pt-2 border-t border-stone-100">
                      {/* Qty Stepper */}
                      <div className="flex items-center border border-stone-200 rounded-lg overflow-hidden bg-stone-50">
                        <button
                          onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                          className="p-1 hover:bg-stone-200 text-stone-600 transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2.5 text-xs font-bold text-stone-800">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                          className="p-1 hover:bg-stone-200 text-stone-600 transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <div className="text-right">
                        <span className="text-xs sm:text-sm font-bold text-stone-900">
                          Rs. {(item.price * item.quantity).toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Subtotal & Action Buttons */}
          {cart.length > 0 && (
            <div className="p-4 sm:p-5 border-t border-stone-200 bg-[#FAF8F5] space-y-3">
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-stone-600">
                  <span>Subtotal:</span>
                  <span className="font-semibold text-stone-900">
                    Rs. {cartSubtotal.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between text-stone-600">
                  <span>Estimated Delivery (Karachi):</span>
                  <span className="font-medium text-stone-900">
                    {isFreeDelivery ? (
                      <span className="text-emerald-700 font-bold uppercase text-[10px]">Free</span>
                    ) : (
                      `Rs. ${siteSettings.deliveryKarachi}`
                    )}
                  </span>
                </div>
                <div className="flex justify-between text-stone-900 font-bold text-sm sm:text-base pt-2 border-t border-stone-200">
                  <span>Estimated Total:</span>
                  <span className="text-[#121212]">
                    Rs. {(cartSubtotal + (isFreeDelivery ? 0 : siteSettings.deliveryKarachi)).toLocaleString()}
                  </span>
                </div>
              </div>

              <div className="space-y-2 pt-2">
                {/* Checkout Page Button */}
                <button
                  id="cart-proceed-checkout-btn"
                  onClick={() => {
                    closeCart();
                    onProceedToCheckout();
                  }}
                  className="w-full flex items-center justify-center gap-2 bg-[#121212] hover:bg-stone-800 text-white py-3.5 rounded-xl font-bold text-xs sm:text-sm shadow-md transition-all active:scale-[0.99]"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                {/* Direct WhatsApp Order Button */}
                <button
                  id="cart-whatsapp-order-btn"
                  onClick={handleOrderCartOnWhatsApp}
                  className="w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white py-3 rounded-xl font-bold text-xs shadow-sm transition-all"
                >
                  <MessageCircle className="w-4 h-4 fill-current" />
                  <span>Order Entire Cart on WhatsApp</span>
                </button>
              </div>

              <div className="flex items-center justify-between text-[11px] text-stone-400 pt-1">
                <span>Handcrafted in Karachi</span>
                <button
                  onClick={clearCart}
                  className="text-stone-400 hover:text-red-500 hover:underline"
                >
                  Empty cart
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
