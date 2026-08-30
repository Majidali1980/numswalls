import React, { useState } from 'react';
import {
  ShieldCheck,
  TrendingUp,
  Package,
  ShoppingBag,
  Layers,
  Sliders,
  Tag,
  Star,
  HelpCircle,
  Image as ImageIcon,
  Users,
  Settings,
  ExternalLink,
  LogOut,
  MessageCircle,
  Printer,
  Truck,
  LayoutGrid,
  Mail,
  Globe,
  SlidersHorizontal,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { Order, OrderStatus } from '../../types';
import { AdminLogin } from './AdminLogin';
import { OverviewTab } from './tabs/OverviewTab';
import { OrdersTab } from './tabs/OrdersTab';
import { CustomOrdersTab } from './tabs/CustomOrdersTab';
import { ProductsTab } from './tabs/ProductsTab';
import { CategoriesTab } from './tabs/CategoriesTab';
import { SizesTab } from './tabs/SizesTab';
import { CouponsTab } from './tabs/CouponsTab';
import { TestimonialsTab } from './tabs/TestimonialsTab';
import { FaqsTab } from './tabs/FaqsTab';
import { GalleryTab } from './tabs/GalleryTab';
import { CustomersTab } from './tabs/CustomersTab';
import { HomepageTab } from './tabs/HomepageTab';
import { SettingsTab } from './tabs/SettingsTab';
import { DeliveryTab } from './tabs/DeliveryTab';
import { RoomSpacesTab } from './tabs/RoomSpacesTab';
import { HomeSectionsTab } from './tabs/HomeSectionsTab';
import { NewsletterTab } from './tabs/NewsletterTab';
import { BrandingTab } from './tabs/BrandingTab';

interface AdminViewProps {
  onBackToStore: () => void;
}

export const AdminView: React.FC<AdminViewProps> = ({ onBackToStore }) => {
  const {
    isAdminAuthenticated,
    adminLogout,
    orders,
    products,
    categories,
    sizes,
    coupons,
    testimonials,
    faqs,
    gallery,
    customers,
    subscribers,
    deliveryZones,
    roomSpaces,
    homeSections,
    updateOrderStatus,
    updateOrderAdminNotes,
    getWhatsAppLink,
  } = useStore();

  const [activeTab, setActiveTab] = useState<
    | 'dashboard'
    | 'orders'
    | 'custom-orders'
    | 'products'
    | 'categories'
    | 'sizes'
    | 'delivery'
    | 'room-spaces'
    | 'home-sections'
    | 'coupons'
    | 'testimonials'
    | 'faqs'
    | 'gallery'
    | 'customers'
    | 'subscribers'
    | 'branding'
    | 'homepage'
    | 'settings'
  >('dashboard');

  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  // If not authenticated with PIN 1980, display the PIN login pad
  if (!isAdminAuthenticated) {
    return <AdminLogin onBackToStore={onBackToStore} />;
  }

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

  const navTabs = [
    { id: 'dashboard', label: 'Overview', icon: TrendingUp },
    { id: 'orders', label: `Orders (${orders.length})`, icon: Package },
    { id: 'custom-orders', label: `Custom Photos (${customOrdersCount})`, icon: ImageIcon },
    { id: 'products', label: `Products (${products.length})`, icon: ShoppingBag },
    { id: 'categories', label: `Categories (${categories.length})`, icon: Layers },
    { id: 'sizes', label: `Sizes (${sizes.length})`, icon: Sliders },
    { id: 'delivery', label: `Delivery Rates (${deliveryZones?.length || 0})`, icon: Truck },
    { id: 'room-spaces', label: `Room Mockups (${roomSpaces?.length || 0})`, icon: LayoutGrid },
    { id: 'home-sections', label: `Homepage Layout (${homeSections?.length || 0})`, icon: SlidersHorizontal },
    { id: 'coupons', label: `Coupons (${coupons.length})`, icon: Tag },
    { id: 'testimonials', label: `Reviews (${testimonials.length})`, icon: Star },
    { id: 'faqs', label: `FAQs (${faqs.length})`, icon: HelpCircle },
    { id: 'gallery', label: `Gallery (${gallery.length})`, icon: ImageIcon },
    { id: 'customers', label: `Customers (${customers.length})`, icon: Users },
    { id: 'subscribers', label: `Subscribers (${subscribers?.length || 0})`, icon: Mail },
    { id: 'branding', label: 'Branding & Audio', icon: Globe },
    { id: 'homepage', label: 'CMS & Banners', icon: Tag },
    { id: 'settings', label: 'PIN & Settings', icon: Settings },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Admin Header Bar */}
      <div className="bg-[#121212] text-white p-6 rounded-3xl shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-[#E5A922] text-stone-950 flex items-center justify-center font-bold">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <div>
            <h1 className="font-serif font-bold text-xl sm:text-2xl text-white">
              NumsWalls Admin Control Center
            </h1>
            <p className="text-xs text-stone-400">
              Live Karachi Workshop, Inventory & Complete Website Management (PIN: 1980)
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onBackToStore}
            className="bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-semibold px-4 py-2.5 rounded-xl transition-colors flex items-center gap-1.5"
          >
            <ExternalLink className="w-4 h-4" /> View Public Store
          </button>

          <button
            onClick={adminLogout}
            className="bg-red-950/80 hover:bg-red-900 text-red-200 text-xs font-semibold px-4 py-2.5 rounded-xl transition-colors flex items-center gap-1.5 border border-red-800/60"
          >
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none border-b border-stone-200">
        {navTabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                isActive
                  ? 'bg-[#121212] text-white shadow-sm'
                  : 'bg-white text-stone-600 hover:bg-stone-100 border border-stone-200'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-[#E5A922]' : 'text-stone-400'}`} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* RENDER ACTIVE TAB */}
      {activeTab === 'dashboard' && (
        <OverviewTab setActiveTab={setActiveTab} onSelectOrder={setSelectedOrder} />
      )}
      {activeTab === 'orders' && <OrdersTab onSelectOrder={setSelectedOrder} />}
      {activeTab === 'custom-orders' && <CustomOrdersTab onSelectOrder={setSelectedOrder} />}
      {activeTab === 'products' && <ProductsTab />}
      {activeTab === 'categories' && <CategoriesTab />}
      {activeTab === 'sizes' && <SizesTab />}
      {activeTab === 'delivery' && <DeliveryTab />}
      {activeTab === 'room-spaces' && <RoomSpacesTab />}
      {activeTab === 'home-sections' && <HomeSectionsTab />}
      {activeTab === 'coupons' && <CouponsTab />}
      {activeTab === 'testimonials' && <TestimonialsTab />}
      {activeTab === 'faqs' && <FaqsTab />}
      {activeTab === 'gallery' && <GalleryTab />}
      {activeTab === 'customers' && <CustomersTab />}
      {activeTab === 'subscribers' && <NewsletterTab />}
      {activeTab === 'branding' && <BrandingTab />}
      {activeTab === 'homepage' && <HomepageTab />}
      {activeTab === 'settings' && <SettingsTab />}

      {/* ORDER DETAILS / DOCKET MODAL */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white max-w-2xl w-full rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center pb-4 border-b border-stone-200">
              <div>
                <span className="text-xs uppercase font-bold text-[#B8860B]">
                  Printing & Framing Workshop Docket
                </span>
                <h3 className="font-serif font-bold text-2xl text-stone-900">
                  Order #{selectedOrder.id}
                </h3>
              </div>

              <button
                onClick={() => setSelectedOrder(null)}
                className="text-stone-400 hover:text-stone-800 text-lg font-bold p-1"
              >
                ✕
              </button>
            </div>

            {/* Customer & Address */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs bg-[#FAF8F5] p-4 rounded-2xl border border-stone-200">
              <div>
                <span className="font-bold text-stone-900 block mb-1">Customer Details</span>
                <p className="font-semibold text-stone-800">{selectedOrder.customerName}</p>
                <p className="text-stone-600">Phone: {selectedOrder.phone}</p>
                <p className="text-stone-600">WhatsApp: {selectedOrder.whatsapp || selectedOrder.phone}</p>
                <p className="text-stone-600">Email: {selectedOrder.email}</p>
              </div>

              <div>
                <span className="font-bold text-stone-900 block mb-1">Delivery Address (Karachi)</span>
                <p className="text-stone-800">{selectedOrder.address}</p>
                <p className="text-stone-600">{selectedOrder.area}, {selectedOrder.city}</p>
                <p className="text-stone-600 font-semibold mt-1">Payment: {selectedOrder.paymentMethod}</p>
              </div>
            </div>

            {/* Ordered Items List */}
            <div className="space-y-3">
              <span className="font-bold text-xs uppercase text-stone-700">Canvases to Manufacture</span>
              {selectedOrder.items.map((it, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-4 bg-white p-3 rounded-xl border border-stone-200"
                >
                  <img
                    src={it.customImageUrl || it.productImage}
                    alt={it.productName}
                    className="w-16 h-16 rounded-lg object-cover border border-stone-200 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h5 className="font-bold text-xs sm:text-sm text-stone-900 truncate">
                      {it.productName}
                    </h5>
                    <p className="text-xs text-stone-600">
                      Size: <span className="font-bold">{it.sizeName} ({it.dimensions})</span> • Qty: {it.quantity}
                    </p>
                    {it.specialInstructions && (
                      <p className="text-[11px] text-amber-800 italic mt-0.5">
                        Note: {it.specialInstructions}
                      </p>
                    )}
                  </div>
                  <div className="text-right">
                    <span className="font-bold text-xs text-stone-900">
                      Rs. {(it.price * it.quantity).toLocaleString()}
                    </span>
                    {it.isCustom && (
                      <a
                        href={it.customImageUrl || it.productImage}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block text-[10px] text-blue-600 font-bold hover:underline mt-1"
                      >
                        Download Image ↗
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Status Selector & Admin Notes */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-stone-800">Production Status:</span>
                <select
                  value={selectedOrder.status}
                  onChange={(e) => updateOrderStatus(selectedOrder.id, e.target.value as OrderStatus)}
                  className={`text-xs font-bold px-3 py-1.5 rounded-full border cursor-pointer outline-none ${getStatusBadge(
                    selectedOrder.status
                  )}`}
                >
                  {statuses.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">
                  Internal Workshop Notes
                </label>
                <input
                  type="text"
                  defaultValue={selectedOrder.adminNotes || ''}
                  onBlur={(e) => updateOrderAdminNotes(selectedOrder.id, e.target.value)}
                  placeholder="e.g. Master framer assigned, 300 DPI verified, dispatched with Rider..."
                  className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2 text-xs outline-none focus:border-[#E5A922]"
                />
              </div>
            </div>

            {/* Modal Actions */}
            <div className="flex items-center justify-between pt-4 border-t border-stone-200">
              <a
                href={getWhatsAppLink(
                  `Salam ${selectedOrder.customerName}! Updating you regarding your NumsWalls order #${selectedOrder.id}: Status is currently "${selectedOrder.status}".`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white px-5 py-2.5 rounded-xl font-bold text-xs shadow-xs"
              >
                <MessageCircle className="w-4 h-4 fill-current" /> Notify on WhatsApp
              </a>

              <button
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 bg-stone-100 hover:bg-stone-200 text-stone-800 px-4 py-2.5 rounded-xl font-bold text-xs"
              >
                <Printer className="w-4 h-4" /> Print Docket
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
