import React, { useState } from 'react';
import {
  ShoppingBag,
  Plus,
  Search,
  Edit2,
  Trash2,
  Copy,
  Star,
  CheckCircle2,
  Layers,
  Image as ImageIcon,
} from 'lucide-react';
import { useStore } from '../../../context/StoreContext';
import { Product } from '../../../types';

export const ProductsTab: React.FC = () => {
  const {
    products,
    addProduct,
    updateProduct,
    deleteProduct,
    duplicateProduct,
    categories,
    sizes,
    showToast,
  } = useStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState('all');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isAddingProduct, setIsAddingProduct] = useState(false);

  // Form State
  const initialFormState: Partial<Product> = {
    name: '',
    slug: '',
    shortDescription: '',
    description: '',
    categoryId: categories[0]?.id || '',
    images: ['https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=1000&q=80'],
    basePrice: 3250,
    salePrice: 2850,
    sku: 'NW-ART-001',
    availableSizeIds: sizes.map((s) => s.id),
    material: '400 GSM Waterproof Canvas',
    mountType: 'Borderless Wooden Mount',
    isFeatured: true,
    isBestSeller: false,
    isNewArrival: true,
    inStock: true,
    rating: 5.0,
    reviewsCount: 1,
  };

  const [productForm, setProductForm] = useState<Partial<Product>>(initialFormState);

  const filteredProducts = products.filter((p) => {
    if (selectedCategoryFilter !== 'all' && p.categoryId !== selectedCategoryFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const handleOpenAdd = () => {
    setProductForm({
      ...initialFormState,
      categoryId: categories[0]?.id || '',
      availableSizeIds: sizes.map((s) => s.id),
      sku: `NW-ART-${Math.floor(100 + Math.random() * 900)}`,
    });
    setIsAddingProduct(true);
  };

  const handleOpenEdit = (p: Product) => {
    setEditingProduct(p);
    setProductForm({ ...p });
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!productForm.name || !productForm.salePrice) {
      showToast('Please fill out product title and price', 'error');
      return;
    }

    const slug =
      productForm.slug ||
      productForm.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');

    if (editingProduct) {
      updateProduct(editingProduct.id, {
        ...productForm,
        slug,
      });
      setEditingProduct(null);
    } else {
      addProduct({
        name: productForm.name!,
        slug,
        shortDescription: productForm.shortDescription || 'Premium museum-grade wall art canvas.',
        description: productForm.description || productForm.shortDescription || '',
        categoryId: productForm.categoryId || categories[0]?.id || '',
        images: productForm.images && productForm.images.length > 0
          ? productForm.images
          : ['https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=1000&q=80'],
        basePrice: Number(productForm.basePrice) || Number(productForm.salePrice),
        salePrice: Number(productForm.salePrice),
        sku: productForm.sku || `NW-ART-${Math.floor(100 + Math.random() * 900)}`,
        availableSizeIds: productForm.availableSizeIds || sizes.map((s) => s.id),
        material: productForm.material || '400 GSM Waterproof Canvas',
        mountType: productForm.mountType || 'Borderless Wooden Mount',
        isFeatured: Boolean(productForm.isFeatured),
        isBestSeller: Boolean(productForm.isBestSeller),
        isNewArrival: Boolean(productForm.isNewArrival),
        inStock: productForm.inStock !== false,
        rating: Number(productForm.rating) || 5.0,
        reviewsCount: Number(productForm.reviewsCount) || 1,
      });
      setIsAddingProduct(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Filter & Add Bar */}
      <div className="bg-white p-5 rounded-3xl border border-stone-200 shadow-xs flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        <div className="flex-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search artworks by title, SKU..."
              className="w-full pl-10 pr-4 py-2.5 bg-[#FAF8F5] border border-stone-300 rounded-xl text-xs text-stone-900 outline-none focus:border-[#E5A922]"
            />
          </div>

          <select
            value={selectedCategoryFilter}
            onChange={(e) => setSelectedCategoryFilter(e.target.value)}
            className="bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2.5 text-xs text-stone-800 font-bold outline-none cursor-pointer"
          >
            <option value="all">All Categories ({products.length})</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} ({products.filter((p) => p.categoryId === c.id).length})
              </option>
            ))}
          </select>
        </div>

        <button
          onClick={handleOpenAdd}
          className="inline-flex items-center justify-center gap-2 bg-[#121212] hover:bg-stone-800 text-white px-5 py-2.5 rounded-xl text-xs font-bold shadow-md transition-all shrink-0"
        >
          <Plus className="w-4 h-4 text-[#F5C542]" />
          + Add New Artwork
        </button>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredProducts.map((prod) => {
          const categoryName = categories.find((c) => c.id === prod.categoryId)?.name || 'General';
          return (
            <div
              key={prod.id}
              className="bg-white rounded-3xl border border-stone-200 overflow-hidden shadow-xs hover:border-[#B8860B] transition-all flex flex-col group"
            >
              <div className="relative aspect-square overflow-hidden bg-stone-100">
                <img
                  src={prod.images[0]}
                  alt={prod.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 flex flex-col gap-1">
                  <span className="bg-[#121212]/90 text-[#F5C542] text-[10px] font-bold px-2 py-0.5 rounded-full backdrop-blur-xs">
                    {categoryName}
                  </span>
                  {prod.isBestSeller && (
                    <span className="bg-amber-500 text-stone-950 text-[9px] font-bold px-1.5 py-0.5 rounded">
                      Best Seller
                    </span>
                  )}
                  {prod.isNewArrival && (
                    <span className="bg-blue-600 text-white text-[9px] font-bold px-1.5 py-0.5 rounded">
                      New
                    </span>
                  )}
                </div>

                <div className="absolute top-3 right-3">
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      prod.inStock
                        ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                        : 'bg-red-100 text-red-800 border border-red-300'
                    }`}
                  >
                    {prod.inStock ? 'In Stock' : 'Out of Stock'}
                  </span>
                </div>
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <div className="text-[10px] text-stone-400 font-mono">{prod.sku}</div>
                  <h4 className="font-bold text-sm text-stone-900 line-clamp-1">{prod.name}</h4>
                  <p className="text-xs text-stone-500 line-clamp-2 mt-1">
                    {prod.shortDescription}
                  </p>
                </div>

                <div className="pt-2 border-t border-stone-100 flex items-center justify-between">
                  <div>
                    <span className="font-bold text-sm text-stone-900">
                      Rs. {prod.salePrice.toLocaleString()}
                    </span>
                    {prod.basePrice > prod.salePrice && (
                      <span className="text-xs text-stone-400 line-through ml-1.5">
                        Rs. {prod.basePrice.toLocaleString()}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => duplicateProduct(prod.id)}
                      title="Duplicate Product"
                      className="p-1.5 text-stone-500 hover:text-stone-900 bg-stone-100 hover:bg-stone-200 rounded-lg transition-colors"
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleOpenEdit(prod)}
                      title="Edit Product"
                      className="p-1.5 text-amber-700 hover:text-amber-900 bg-amber-50 hover:bg-amber-100 rounded-lg transition-colors"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => {
                        if (window.confirm(`Delete "${prod.name}"?`)) {
                          deleteProduct(prod.id);
                        }
                      }}
                      title="Delete Product"
                      className="p-1.5 text-red-600 hover:text-red-800 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* ADD / EDIT PRODUCT MODAL */}
      {(isAddingProduct || editingProduct) && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white max-w-2xl w-full rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center pb-3 border-b border-stone-200">
              <h3 className="font-serif font-bold text-xl text-stone-900">
                {editingProduct ? `Edit Artwork: ${editingProduct.name}` : 'Add New Art Piece'}
              </h3>
              <button
                onClick={() => {
                  setIsAddingProduct(false);
                  setEditingProduct(null);
                }}
                className="text-stone-400 hover:text-stone-800 text-lg font-bold p-1"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-stone-700 mb-1">Artwork Title *</label>
                  <input
                    type="text"
                    required
                    value={productForm.name}
                    onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                    placeholder="e.g. Ayatul Kursi Gold Calligraphy"
                    className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2.5 outline-none focus:border-[#E5A922]"
                  />
                </div>

                <div>
                  <label className="block font-bold text-stone-700 mb-1">Category *</label>
                  <select
                    value={productForm.categoryId}
                    onChange={(e) => setProductForm({ ...productForm, categoryId: e.target.value })}
                    className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2.5 outline-none font-medium"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="block font-bold text-stone-700">Artwork Image *</label>
                  <span className="text-[10px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                    Recommended: 1200 × 1500 px (4:5 Portrait)
                  </span>
                </div>
                <input
                  type="text"
                  required
                  value={productForm.images?.[0] || ''}
                  onChange={(e) =>
                    setProductForm({
                      ...productForm,
                      images: [e.target.value, ...(productForm.images?.slice(1) || [])],
                    })
                  }
                  placeholder="https://images.unsplash.com/..."
                  className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2.5 outline-none focus:border-[#E5A922] font-mono text-xs"
                />
                <div>
                  <label className="block text-[10px] text-stone-500 font-semibold mb-1">Or upload artwork file:</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      const reader = new FileReader();
                      reader.onload = (loadEvt) => {
                        const dataUrl = loadEvt.target?.result as string;
                        setProductForm({
                          ...productForm,
                          images: [dataUrl, ...(productForm.images?.slice(1) || [])],
                        });
                      };
                      reader.readAsDataURL(file);
                    }}
                    className="w-full text-xs file:mr-2 file:py-1 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-[#121212] file:text-white hover:file:bg-stone-800 cursor-pointer"
                  />
                </div>
                {productForm.images?.[0] && (
                  <div className="mt-2 w-20 h-24 rounded-xl overflow-hidden border border-stone-200">
                    <img
                      src={productForm.images[0]}
                      alt="Preview"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-bold text-stone-700 mb-1">Sale Price (Rs.) *</label>
                  <input
                    type="number"
                    required
                    value={productForm.salePrice}
                    onChange={(e) => setProductForm({ ...productForm, salePrice: Number(e.target.value) })}
                    className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2.5 outline-none font-bold"
                  />
                </div>

                <div>
                  <label className="block font-bold text-stone-700 mb-1">Original Price (Rs.)</label>
                  <input
                    type="number"
                    value={productForm.basePrice}
                    onChange={(e) => setProductForm({ ...productForm, basePrice: Number(e.target.value) })}
                    className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2.5 outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-stone-700 mb-1">SKU / Code</label>
                  <input
                    type="text"
                    value={productForm.sku}
                    onChange={(e) => setProductForm({ ...productForm, sku: e.target.value })}
                    className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2.5 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-stone-700 mb-1">Short Description</label>
                <textarea
                  rows={2}
                  value={productForm.shortDescription}
                  onChange={(e) => setProductForm({ ...productForm, shortDescription: e.target.value })}
                  placeholder="Summary shown on product cards..."
                  className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2 outline-none"
                />
              </div>

              {/* Badges & Stock Toggles */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-[#FAF8F5] p-4 rounded-2xl border border-stone-200">
                <label className="flex items-center gap-2 font-bold text-stone-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={productForm.inStock !== false}
                    onChange={(e) => setProductForm({ ...productForm, inStock: e.target.checked })}
                    className="rounded text-stone-900"
                  />
                  In Stock
                </label>

                <label className="flex items-center gap-2 font-bold text-stone-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(productForm.isFeatured)}
                    onChange={(e) => setProductForm({ ...productForm, isFeatured: e.target.checked })}
                    className="rounded text-stone-900"
                  />
                  Featured Home
                </label>

                <label className="flex items-center gap-2 font-bold text-stone-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(productForm.isBestSeller)}
                    onChange={(e) => setProductForm({ ...productForm, isBestSeller: e.target.checked })}
                    className="rounded text-stone-900"
                  />
                  Best Seller
                </label>

                <label className="flex items-center gap-2 font-bold text-stone-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(productForm.isNewArrival)}
                    onChange={(e) => setProductForm({ ...productForm, isNewArrival: e.target.checked })}
                    className="rounded text-stone-900"
                  />
                  New Arrival
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-stone-200">
                <button
                  type="button"
                  onClick={() => {
                    setIsAddingProduct(false);
                    setEditingProduct(null);
                  }}
                  className="px-4 py-2.5 text-stone-600 font-bold hover:bg-stone-100 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-[#121212] hover:bg-stone-800 text-white font-bold px-6 py-2.5 rounded-xl shadow-md"
                >
                  {editingProduct ? 'Save Artwork Changes' : 'Publish Artwork to Store'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
