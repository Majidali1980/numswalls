import React, { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ShoppingBag,
  MessageCircle,
  ShieldCheck,
  Truck,
  Layers,
  Sparkles,
  Star,
  Maximize2,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { Product } from '../../types';
import { CanvasMockup } from '../common/CanvasMockup';

interface ProductDetailViewProps {
  productId: string;
  onBack: () => void;
  onSelectProduct: (product: Product) => void;
}

export const ProductDetailView: React.FC<ProductDetailViewProps> = ({
  productId,
  onBack,
  onSelectProduct,
}) => {
  const {
    getProductById,
    sizes,
    products,
    addToCart,
    siteSettings,
    generateWhatsAppProductOrder,
    showToast,
  } = useStore();

  const product = getProductById(productId);

  if (!product) {
    return (
      <div className="max-w-xl mx-auto px-4 py-24 text-center space-y-4">
        <h2 className="text-xl font-bold text-stone-800">Product not found</h2>
        <button
          onClick={onBack}
          className="bg-stone-900 text-white px-5 py-2.5 rounded-full text-xs font-semibold"
        >
          Return to Shop
        </button>
      </div>
    );
  }

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedSizeId, setSelectedSizeId] = useState<string>(
    product.availableSizeIds[2] || product.availableSizeIds[0] || sizes[0].id
  );
  const [quantity, setQuantity] = useState(1);
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [showWallPreview, setShowWallPreview] = useState(true);

  // Available sizes for this product
  const availableSizes = sizes.filter((s) => product.availableSizeIds.includes(s.id));
  const selectedSize = sizes.find((s) => s.id === selectedSizeId) || sizes[0];

  const currentPrice = selectedSize.salePrice || selectedSize.price;
  const totalPrice = currentPrice * quantity;

  // Add to cart
  const handleAddToCart = () => {
    addToCart({
      productId: product.id,
      productName: product.name,
      productImage: product.images[activeImageIndex] || product.images[0],
      sizeId: selectedSize.id,
      sizeName: selectedSize.name,
      price: currentPrice,
      quantity,
      specialInstructions: notes.trim() || undefined,
    });
  };

  // Direct WhatsApp order
  const handleWhatsAppOrder = () => {
    const waUrl = generateWhatsAppProductOrder({
      productName: product.name,
      sizeName: selectedSize.name,
      quantity,
      price: currentPrice,
      customerName,
      phone,
      address,
      notes,
    });
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  // Related products
  const relatedProducts = products
    .filter((p) => p.id !== product.id && p.categoryId === product.categoryId)
    .slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Back button */}
      <button
        onClick={onBack}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-600 hover:text-stone-950 mb-6 group"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
        Back to Gallery Catalog
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Left: Gallery & Wall Simulation Preview */}
        <div className="lg:col-span-7 space-y-4">
          {/* Main 3D Canvas / Wall View */}
          <div className="bg-white p-4 sm:p-6 rounded-2xl border border-stone-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-stone-400">
                {showWallPreview ? '3D Realistic Interior View' : 'Canvas High-Res Inspection'}
              </span>

              <button
                onClick={() => setShowWallPreview(!showWallPreview)}
                className="text-xs font-semibold text-[#B8860B] hover:underline flex items-center gap-1"
              >
                <Layers className="w-3.5 h-3.5" />
                {showWallPreview ? 'Switch to Pure Canvas' : 'Preview on Living Room Wall'}
              </button>
            </div>

            <CanvasMockup
              imageUrl={product.images[activeImageIndex] || product.images[0]}
              title={product.name}
              sizeName={selectedSize.name}
              aspectRatio="portrait"
              showWallPreview={showWallPreview}
              allowZoom={true}
            />

            {/* Thumbnail switcher if multiple images */}
            {product.images.length > 1 && (
              <div className="flex items-center gap-3 pt-2">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-all ${
                      activeImageIndex === idx
                        ? 'border-[#121212] scale-105 shadow-sm'
                        : 'border-stone-200 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Quality & Specifications Highlights */}
          <div className="bg-[#FAF8F5] p-6 rounded-2xl border border-stone-200/80 space-y-4">
            <h3 className="font-serif font-bold text-stone-900 text-base">
              NumsWalls Premium Specifications
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#E5A922] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-stone-900 block">400 GSM Waterproof Canvas</strong>
                  <span className="text-stone-500">Heavyweight archival texture that never creases or sags.</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#E5A922] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-stone-900 block">Fade-Resistant Inks</strong>
                  <span className="text-stone-500">Rich UV pigment inks with 50+ year color brilliance.</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#E5A922] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-stone-900 block">Borderless Wooden Mount</strong>
                  <span className="text-stone-500">1.5" kiln-dried pinewood internal frame with seamless edge wrap.</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#E5A922] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-stone-900 block">Ready to Hang Instantly</strong>
                  <span className="text-stone-500">Pre-installed rear bracket — no glass reflection or bulky frames.</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Product Customizer & Order Actions */}
        <div className="lg:col-span-5 space-y-6">
          {/* Header info */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase font-bold tracking-widest text-[#B8860B] bg-amber-50 px-2.5 py-0.5 rounded border border-amber-200">
                {product.categoryName}
              </span>
              <div className="flex items-center text-xs text-amber-500 font-semibold gap-1">
                <Star className="w-3.5 h-3.5 fill-current" />
                <span>{product.rating}</span>
                <span className="text-stone-400 font-normal">({product.reviewsCount} reviews)</span>
              </div>
            </div>

            <h1 className="font-serif font-bold text-2xl sm:text-3xl text-stone-900">
              {product.name}
            </h1>

            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Size Selector */}
          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <label className="font-bold text-xs uppercase tracking-wider text-stone-800">
                Select Canvas Size:
              </label>
              <span className="text-[11px] text-[#B8860B] font-semibold">
                {selectedSize.name}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {availableSizes.map((s) => {
                const isSelected = s.id === selectedSizeId;
                const p = s.salePrice || s.price;
                return (
                  <button
                    key={s.id}
                    onClick={() => setSelectedSizeId(s.id)}
                    className={`p-3 rounded-xl border-2 text-left transition-all ${
                      isSelected
                        ? 'border-[#121212] bg-[#FAF8F5] shadow-xs'
                        : 'border-stone-200 hover:border-stone-300 bg-white'
                    }`}
                  >
                    <div className="font-bold text-xs text-stone-900">{s.name}</div>
                    <div className="text-xs font-semibold text-stone-900 mt-1">
                      Rs. {p.toLocaleString()}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Quantity Stepper */}
            <div className="flex items-center justify-between pt-3 border-t border-stone-100">
              <span className="text-xs font-bold text-stone-700">Quantity</span>
              <div className="flex items-center border border-stone-200 rounded-lg overflow-hidden">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-1 bg-stone-100 hover:bg-stone-200 text-stone-700 text-sm font-bold"
                >
                  -
                </button>
                <span className="px-4 py-1 text-xs font-bold text-stone-900 bg-white">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-1 bg-stone-100 hover:bg-stone-200 text-stone-700 text-sm font-bold"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          {/* Optional Direct WhatsApp quick-form */}
          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm space-y-3">
            <h4 className="font-bold text-xs uppercase tracking-wider text-stone-800">
              Direct Delivery Information (Optional for Instant WhatsApp Order)
            </h4>

            <div className="space-y-2 text-xs">
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Your Name"
                className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2 outline-none focus:border-[#E5A922]"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone / WhatsApp"
                  className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2 outline-none focus:border-[#E5A922]"
                />
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Karachi Area / Address"
                  className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2 outline-none focus:border-[#E5A922]"
                />
              </div>
              <input
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Special notes or urgent date..."
                className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2 outline-none focus:border-[#E5A922]"
              />
            </div>
          </div>

          {/* Total & Action Buttons */}
          <div className="bg-[#FAF8F5] p-6 rounded-2xl border border-stone-300/80 space-y-4">
            <div className="flex justify-between items-baseline">
              <span className="text-xs font-bold uppercase tracking-wider text-stone-500">
                Total Price:
              </span>
              <div className="text-right">
                <span className="font-serif font-bold text-2xl text-stone-900">
                  Rs. {totalPrice.toLocaleString()}
                </span>
                <span className="text-[11px] text-stone-500 block">
                  {selectedSize.name} • {quantity} {quantity === 1 ? 'canvas' : 'canvases'}
                </span>
              </div>
            </div>

            <div className="space-y-2.5">
              {/* WhatsApp Order Button */}
              <button
                id="product-detail-whatsapp-btn"
                onClick={handleWhatsAppOrder}
                className="w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white py-3.5 rounded-xl font-bold text-xs sm:text-sm shadow-md transition-all active:scale-[0.99]"
              >
                <MessageCircle className="w-5 h-5 fill-current" />
                <span>Order on WhatsApp Now</span>
              </button>

              {/* Add to Cart Button */}
              <button
                id="product-detail-add-cart-btn"
                onClick={handleAddToCart}
                className="w-full flex items-center justify-center gap-2 bg-[#121212] hover:bg-stone-800 text-white py-3.5 rounded-xl font-bold text-xs sm:text-sm shadow-sm transition-all"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Shopping Cart</span>
              </button>
            </div>

            <div className="flex items-center justify-between text-[11px] text-stone-500 pt-2 border-t border-stone-200">
              <span className="flex items-center gap-1">
                <Truck className="w-3.5 h-3.5 text-[#E5A922]" /> Delivery across Karachi
              </span>
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#E5A922]" /> Cash on Delivery Available
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products Grid */}
      {relatedProducts.length > 0 && (
        <div className="mt-16 pt-12 border-t border-stone-200 space-y-6">
          <div>
            <span className="text-xs uppercase font-bold tracking-widest text-[#B8860B]">
              Similar Artworks
            </span>
            <h3 className="font-serif font-bold text-2xl text-stone-900 mt-1">
              You May Also Love
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((rel) => (
              <div
                key={rel.id}
                onClick={() => {
                  onSelectProduct(rel);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="group bg-white rounded-2xl overflow-hidden border border-stone-200 hover:border-amber-300 hover:shadow-lg transition-all cursor-pointer"
              >
                <div className="aspect-[4/5] bg-stone-900 overflow-hidden">
                  <img
                    src={rel.images[0]}
                    alt={rel.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-4">
                  <h4 className="font-serif font-bold text-stone-900 text-sm truncate group-hover:text-[#B8860B]">
                    {rel.name}
                  </h4>
                  <div className="text-xs font-bold text-stone-900 mt-1">
                    From Rs. {(rel.salePrice || rel.basePrice).toLocaleString()}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
