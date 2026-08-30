import React, { useState, useRef } from 'react';
import {
  UploadCloud,
  Image as ImageIcon,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  Layers,
  MessageCircle,
  ShoppingBag,
  ShieldCheck,
  RotateCw,
  Info,
  Maximize2,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { CanvasMockup } from '../common/CanvasMockup';

interface CustomCanvasViewProps {
  onProceedToCheckout: () => void;
}

export const CustomCanvasView: React.FC<CustomCanvasViewProps> = ({
  onProceedToCheckout,
}) => {
  const {
    sizes,
    addToCart,
    siteSettings,
    showToast,
    getWhatsAppLink,
    generateWhatsAppCustomOrder,
  } = useStore();

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Default sample image if none uploaded yet
  const [uploadedImage, setUploadedImage] = useState<string>(
    'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80'
  );
  const [hasUserUploaded, setHasUserUploaded] = useState<boolean>(false);
  const [imageMeta, setImageMeta] = useState<{
    width: number;
    height: number;
    sizeMb: number;
    name: string;
  } | null>(null);

  const [selectedSizeId, setSelectedSizeId] = useState<string>(sizes[2]?.id || sizes[0]?.id);
  const [quantity, setQuantity] = useState<number>(1);
  const [customerName, setCustomerName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [address, setAddress] = useState<string>('');
  const [city, setCity] = useState<string>('Karachi');
  const [specialInstructions, setSpecialInstructions] = useState<string>('');
  const [activeFilter, setActiveFilter] = useState<'original' | 'vibrant' | 'bw' | 'warm'>('original');

  const selectedSize = sizes.find((s) => s.id === selectedSizeId) || sizes[0];
  const activePrice = selectedSize.salePrice || selectedSize.price;
  const totalPrice = activePrice * quantity;

  // Handle image upload & resolution inspection
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const sizeMb = Number((file.size / (1024 * 1024)).toFixed(2));
    const reader = new FileReader();

    reader.onload = (event) => {
      const result = event.target?.result as string;
      const img = new Image();
      img.onload = () => {
        setImageMeta({
          width: img.naturalWidth,
          height: img.naturalHeight,
          sizeMb,
          name: file.name,
        });
        setUploadedImage(result);
        setHasUserUploaded(true);
        showToast('Photo uploaded successfully! Check your 3D canvas preview below.');
      };
      img.src = result;
    };

    reader.readAsDataURL(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file && fileInputRef.current) {
      const dataTransfer = new DataTransfer();
      dataTransfer.items.add(file);
      fileInputRef.current.files = dataTransfer.files;
      const event = { target: { files: dataTransfer.files } } as any;
      handleImageUpload(event);
    }
  };

  // Add to cart
  const handleAddToCart = () => {
    addToCart({
      productName: hasUserUploaded ? `Custom Photo Canvas (${imageMeta?.name || 'Uploaded Photo'})` : 'Custom Photo Canvas Print',
      productImage: uploadedImage,
      sizeId: selectedSize.id,
      sizeName: selectedSize.name,
      price: activePrice,
      quantity,
      isCustom: true,
      customImageUrl: uploadedImage,
      specialInstructions: `${activeFilter !== 'original' ? `[Filter: ${activeFilter}] ` : ''}${specialInstructions}`.trim(),
    });
  };

  // Direct WhatsApp Order generator
  const handleWhatsAppOrder = () => {
    if (!customerName.trim() || !phone.trim() || !address.trim()) {
      showToast('Please enter your name, phone, and delivery address first.', 'error');
      return;
    }

    const notesWithFilter = `${activeFilter !== 'original' ? `Applied Style: ${activeFilter}. ` : ''}${specialInstructions}`.trim();

    const waUrl = generateWhatsAppCustomOrder({
      sizeName: selectedSize.name,
      quantity,
      price: activePrice,
      customerName,
      phone,
      address,
      city,
      notes: notesWithFilter,
      customImageUrl: uploadedImage,
    });

    window.open(waUrl, '_blank', 'noopener,noreferrer');
    showToast('Opening WhatsApp to confirm your custom canvas order!');
  };

  // Resolution assessment
  const isHighRes = imageMeta ? imageMeta.width >= 1600 && imageMeta.height >= 1200 : true;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Title Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3 mb-10">
        <span className="text-xs uppercase font-bold tracking-widest text-[#B8860B] bg-amber-50 px-3.5 py-1 rounded-full border border-amber-200/60">
          Karachi Custom Printing Studio
        </span>
        <h1 className="font-serif font-bold text-3xl sm:text-4xl lg:text-5xl text-stone-900 leading-tight">
          Your Photo. Our Canvas. Your Story.
        </h1>
        <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
          Upload any cherished photograph — wedding portrait, family memory, baby milestone, travel landscape, or digital artwork. We print on 400 GSM waterproof canvas and hand-stretch it over a solid borderless wooden mount.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Left Col: 3D Wall Preview & Upload Zone */}
        <div className="lg:col-span-7 space-y-6">
          {/* Upload Dropzone */}
          <div
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className="border-2 border-dashed border-amber-300 hover:border-[#E5A922] bg-[#FAF8F5] hover:bg-amber-50/40 rounded-2xl p-6 text-center cursor-pointer transition-all group"
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />
            <div className="w-12 h-12 rounded-full bg-amber-100/80 text-[#B8860B] flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
              <UploadCloud className="w-6 h-6" />
            </div>
            <h3 className="font-serif font-bold text-stone-900 text-sm sm:text-base">
              {hasUserUploaded ? 'Click or drag to change your photo' : 'Click or Drag & Drop Your Photo Here'}
            </h3>
            <p className="text-xs text-stone-500 mt-1">
              Supports JPEG, PNG, WEBP (iPhone / Android / Camera photos). High resolution recommended for best results.
            </p>
            {imageMeta && (
              <div className="mt-3 inline-flex items-center gap-2 bg-white px-3 py-1 rounded-full text-[11px] text-stone-700 border border-stone-200 font-medium">
                <span>{imageMeta.name}</span>
                <span>•</span>
                <span>{imageMeta.width} × {imageMeta.height} px</span>
                <span>•</span>
                <span>{imageMeta.sizeMb} MB</span>
              </div>
            )}
          </div>

          {/* Resolution Badge / Warning */}
          {hasUserUploaded && imageMeta && (
            <div
              className={`p-3.5 rounded-xl border flex items-center gap-3 text-xs ${
                isHighRes
                  ? 'bg-emerald-50 text-emerald-900 border-emerald-200'
                  : 'bg-amber-50 text-amber-900 border-amber-200'
              }`}
            >
              {isHighRes ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              ) : (
                <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
              )}
              <div>
                <span className="font-bold">
                  {isHighRes ? 'Excellent High Resolution Detected' : 'Medium Resolution Photo'}
                </span>
                <p className="text-[11px] opacity-90">
                  {isHighRes
                    ? 'Your photo is sharp and ready for crisp 300 DPI 400 GSM printing.'
                    : 'Recommended for sizes up to 16 × 24 inch. For larger oversized prints, higher resolution produces sharper clarity.'}
                </p>
              </div>
            </div>
          )}

          {/* Live 3D Borderless Wall Mockup */}
          <div className="bg-white p-4 sm:p-6 rounded-2xl border border-stone-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-serif font-bold text-stone-900 text-base">
                  3D Realistic Wall Simulation
                </h3>
                <p className="text-[11px] text-stone-500">
                  See how your photo looks wrapped borderless in a luxury room setting.
                </p>
              </div>
              <span className="bg-stone-100 text-stone-800 text-xs font-bold px-3 py-1 rounded-full">
                {selectedSize.name}
              </span>
            </div>

            <CanvasMockup
              imageUrl={uploadedImage}
              title="Custom Canvas Preview"
              sizeName={selectedSize.name}
              aspectRatio="portrait"
              showWallPreview={true}
              allowZoom={true}
            />

            {/* Optional Artistic Filter Tweaks */}
            <div className="pt-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-stone-500 block mb-2">
                Color & Tone Enhancement:
              </span>
              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'original', label: 'Original Colors' },
                  { id: 'vibrant', label: 'Vibrant & Rich' },
                  { id: 'bw', label: 'Classic B&W' },
                  { id: 'warm', label: 'Warm Sepia' },
                ].map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setActiveFilter(f.id as any)}
                    className={`text-xs px-3 py-1 rounded-full border transition-all ${
                      activeFilter === f.id
                        ? 'bg-[#121212] text-white border-[#121212] font-semibold'
                        : 'bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Col: Size Selector & Order Configuration */}
        <div className="lg:col-span-5 space-y-6">
          {/* Step 1: Canvas Size Selector */}
          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-serif font-bold text-stone-900 text-base">
                1. Select Canvas Size
              </h3>
              <span className="text-[11px] text-[#B8860B] font-semibold">
                400 GSM Waterproof
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {sizes.filter((s) => s.isActive).map((sz) => {
                const isSelected = sz.id === selectedSizeId;
                const pr = sz.salePrice || sz.price;
                return (
                  <div
                    key={sz.id}
                    onClick={() => setSelectedSizeId(sz.id)}
                    className={`p-3 rounded-xl border-2 cursor-pointer transition-all relative ${
                      isSelected
                        ? 'border-[#121212] bg-[#FAF8F5] shadow-xs'
                        : 'border-stone-200 hover:border-stone-300 bg-white'
                    }`}
                  >
                    {sz.isPopular && (
                      <span className="absolute -top-2 right-2 bg-[#E5A922] text-stone-950 text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.2 rounded shadow-xs">
                        Most Popular
                      </span>
                    )}
                    <div className="font-bold text-xs sm:text-sm text-stone-900">
                      {sz.name}
                    </div>
                    <div className="flex items-center gap-1.5 mt-1">
                      <span className="text-xs font-bold text-stone-900">
                        Rs. {pr.toLocaleString()}
                      </span>
                      {sz.salePrice && (
                        <span className="text-[11px] text-stone-400 line-through">
                          Rs. {sz.price.toLocaleString()}
                        </span>
                      )}
                    </div>
                  </div>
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

          {/* Step 2: Instant WhatsApp / Delivery Details */}
          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm space-y-4">
            <h3 className="font-serif font-bold text-stone-900 text-base">
              2. Fast Delivery Information
            </h3>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-stone-700 mb-1">Your Full Name</label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g. Ayesha Malik"
                  className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2.5 outline-none focus:border-[#E5A922]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-stone-700 mb-1">Phone / WhatsApp</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0300-1234567"
                    className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2.5 outline-none focus:border-[#E5A922]"
                  />
                </div>

                <div>
                  <label className="block font-bold text-stone-700 mb-1">City</label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full bg-stone-100 border border-stone-300 rounded-xl px-3.5 py-2.5 text-stone-600 font-medium"
                    disabled
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-stone-700 mb-1">Karachi Delivery Address</label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House #, Street, Block, DHA / Gulshan / Clifton..."
                  className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2.5 outline-none focus:border-[#E5A922]"
                />
              </div>

              <div>
                <label className="block font-bold text-stone-700 mb-1">Special Design Requests</label>
                <input
                  type="text"
                  value={specialInstructions}
                  onChange={(e) => setSpecialInstructions(e.target.value)}
                  placeholder="e.g. Brighten the faces, crop tightly, add wedding date..."
                  className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2.5 outline-none focus:border-[#E5A922]"
                />
              </div>
            </div>
          </div>

          {/* Pricing & CTA Card */}
          <div className="bg-[#FAF8F5] p-6 rounded-2xl border border-stone-300/80 shadow-xs space-y-4">
            <div className="flex justify-between items-baseline">
              <span className="text-xs font-bold uppercase tracking-wider text-stone-500">
                Total Custom Canvas:
              </span>
              <div className="text-right">
                <span className="font-serif font-bold text-2xl text-stone-900">
                  Rs. {totalPrice.toLocaleString()}
                </span>
                <span className="text-[10px] text-stone-500 block">
                  {selectedSize.name} • {quantity} {quantity === 1 ? 'piece' : 'pieces'}
                </span>
              </div>
            </div>

            <div className="space-y-2.5 pt-1">
              {/* WhatsApp Instant Order Button */}
              <button
                id="custom-canvas-whatsapp-btn"
                onClick={handleWhatsAppOrder}
                className="w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white py-3.5 rounded-xl font-bold text-xs sm:text-sm shadow-md transition-all active:scale-[0.99]"
              >
                <MessageCircle className="w-5 h-5 fill-current" />
                <span>Confirm & Order on WhatsApp</span>
              </button>

              {/* Add to Cart Button */}
              <button
                id="custom-canvas-add-cart-btn"
                onClick={handleAddToCart}
                className="w-full flex items-center justify-center gap-2 bg-[#121212] hover:bg-stone-800 text-white py-3.5 rounded-xl font-bold text-xs sm:text-sm shadow-sm transition-all"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add Custom Canvas to Cart</span>
              </button>
            </div>

            {/* Quality Points */}
            <div className="pt-2 border-t border-stone-200 grid grid-cols-2 gap-2 text-[11px] text-stone-600">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#E5A922]" /> 400 GSM Waterproof
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#E5A922]" /> Borderless Wooden Frame
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#E5A922]" /> Fade-Resistant Inks
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#E5A922]" /> Ready to Hang
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
