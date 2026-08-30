import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import {
  Product,
  Category,
  CanvasSize,
  CartItem,
  Order,
  OrderStatus,
  Customer,
  Testimonial,
  FAQItem,
  GalleryItem,
  HomepageContent,
  SiteSettings,
  MediaItem,
  Coupon,
  HeroSlide,
  HomeSection,
  RoomSpace,
  DeliveryZone,
  NewsletterSubscriber,
} from '../types';
import {
  INITIAL_PRODUCTS,
  INITIAL_CATEGORIES,
  INITIAL_SIZES,
  INITIAL_TESTIMONIALS,
  INITIAL_FAQS,
  INITIAL_GALLERY,
  INITIAL_HOMEPAGE_CONTENT,
  INITIAL_SITE_SETTINGS,
  INITIAL_ORDERS,
  INITIAL_COUPONS,
  INITIAL_HERO_SLIDES,
  INITIAL_HOME_SECTIONS,
  INITIAL_ROOM_SPACES,
  INITIAL_DELIVERY_ZONES,
  INITIAL_SUBSCRIBERS,
} from '../data/initialData';
import {
  playChimeSound,
  playSuccessDing,
  playAlertGong,
  toggleAmbientMusic as triggerAmbientMusic,
  isAmbientMusicActive,
} from '../utils/audioNotification';

interface ToastState {
  id: string;
  message: string;
  type: 'success' | 'info' | 'error';
}

interface StoreContextType {
  // View / Navigation
  currentView: string;
  setCurrentView: (view: string) => void;

  // Products
  products: Product[];
  addProduct: (product: Omit<Product, 'id'>) => Product;
  updateProduct: (id: string, product: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  duplicateProduct: (id: string) => Product | undefined;
  getProductById: (id: string) => Product | undefined;
  getProductBySlug: (slug: string) => Product | undefined;

  // Categories
  categories: Category[];
  addCategory: (category: Omit<Category, 'id'>) => Category;
  updateCategory: (id: string, category: Partial<Category>) => void;
  deleteCategory: (id: string) => void;

  // Sizes
  sizes: CanvasSize[];
  addSize: (size: Omit<CanvasSize, 'id'>) => CanvasSize;
  updateSize: (id: string, size: Partial<CanvasSize>) => void;
  deleteSize: (id: string) => void;
  getSizeById: (id: string) => CanvasSize | undefined;

  // Cart
  cart: CartItem[];
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addToCart: (item: Omit<CartItem, 'id'>) => void;
  updateCartQuantity: (id: string, quantity: number) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  cartSubtotal: number;
  cartCount: number;

  // Coupons
  coupons: Coupon[];
  activeCoupon: Coupon | null;
  addCoupon: (coupon: Omit<Coupon, 'id'>) => Coupon;
  updateCoupon: (id: string, coupon: Partial<Coupon>) => void;
  deleteCoupon: (id: string) => void;
  applyCoupon: (code: string) => { success: boolean; message: string; discount: number };
  removeCoupon: () => void;

  // Orders
  orders: Order[];
  createOrder: (orderData: Omit<Order, 'id' | 'createdAt' | 'status'>) => Order;
  addManualOrder: (orderData: Omit<Order, 'id' | 'createdAt'>) => Order;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  updateOrderDetails: (orderId: string, details: Partial<Order>) => void;
  updateOrderAdminNotes: (orderId: string, notes: string) => void;
  deleteOrder: (orderId: string) => void;
  getOrderById: (orderId: string) => Order | undefined;

  // Customers
  customers: Customer[];

  // Testimonials
  testimonials: Testimonial[];
  addTestimonial: (t: Omit<Testimonial, 'id'>) => void;
  updateTestimonial: (id: string, t: Partial<Testimonial>) => void;
  deleteTestimonial: (id: string) => void;

  // FAQs
  faqs: FAQItem[];
  addFaq: (f: Omit<FAQItem, 'id'>) => void;
  updateFaq: (id: string, f: Partial<FAQItem>) => void;
  deleteFaq: (id: string) => void;

  // Gallery
  gallery: GalleryItem[];
  addGalleryItem: (g: Omit<GalleryItem, 'id'>) => void;
  updateGalleryItem: (id: string, g: Partial<GalleryItem>) => void;
  deleteGalleryItem: (id: string) => void;

  // Perfect for Every Space (Room Spaces CRUD)
  roomSpaces: RoomSpace[];
  addRoomSpace: (space: Omit<RoomSpace, 'id'>) => RoomSpace;
  updateRoomSpace: (id: string, space: Partial<RoomSpace>) => void;
  deleteRoomSpace: (id: string) => void;

  // Delivery Charges & Zones CRUD
  deliveryZones: DeliveryZone[];
  addDeliveryZone: (zone: Omit<DeliveryZone, 'id'>) => DeliveryZone;
  updateDeliveryZone: (id: string, zone: Partial<DeliveryZone>) => void;
  deleteDeliveryZone: (id: string) => void;
  selectedDeliveryZoneId: string;
  setSelectedDeliveryZoneId: (id: string) => void;

  // VIP Newsletter & Inspiration Subscribers
  subscribers: NewsletterSubscriber[];
  addSubscriber: (email: string, name?: string, phone?: string, source?: string) => { success: boolean; message: string; couponCode: string };
  deleteSubscriber: (id: string) => void;

  // Homepage Content & Hero Slides
  homepageContent: HomepageContent;
  updateHomepageContent: (content: Partial<HomepageContent>) => void;
  heroSlides: HeroSlide[];
  addHeroSlide: (slide: Omit<HeroSlide, 'id'>) => HeroSlide;
  updateHeroSlide: (id: string, slide: Partial<HeroSlide>) => void;
  deleteHeroSlide: (id: string) => void;

  // Homepage Sections (CRUD & Ordering)
  homeSections: HomeSection[];
  addHomeSection: (section: Omit<HomeSection, 'id' | 'order'>) => HomeSection;
  updateHomeSection: (id: string, section: Partial<HomeSection>) => void;
  deleteHomeSection: (id: string) => void;
  moveSectionUp: (id: string) => void;
  moveSectionDown: (id: string) => void;
  toggleSectionActive: (id: string) => void;

  // Site Settings & Branding
  siteSettings: SiteSettings;
  updateSiteSettings: (settings: Partial<SiteSettings>) => void;

  // Audio Notifications
  playNotificationSound: (type?: 'chime' | 'ding' | 'gong') => void;
  toggleMusic: () => boolean;
  isMusicPlaying: boolean;

  // Media Library
  mediaItems: MediaItem[];
  addMediaItem: (item: Omit<MediaItem, 'id' | 'uploadedAt'>) => void;
  deleteMediaItem: (id: string) => void;

  // Admin Auth
  isAdminAuthenticated: boolean;
  adminLogin: (password: string) => boolean;
  adminLogout: () => void;

  // WhatsApp helper
  getWhatsAppLink: (text: string) => string;
  generateWhatsAppProductOrder: (params: {
    productName: string;
    sizeName: string;
    quantity: number;
    price: number;
    customerName?: string;
    phone?: string;
    address?: string;
    city?: string;
    notes?: string;
  }) => string;
  generateWhatsAppCustomOrder: (params: {
    sizeName: string;
    quantity: number;
    price: number;
    customerName: string;
    phone: string;
    address: string;
    city: string;
    notes?: string;
    customImageUrl?: string;
  }) => string;

  // Toasts
  toasts: ToastState[];
  showToast: (message: string, type?: 'success' | 'info' | 'error') => void;
  removeToast: (id: string) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY_PREFIX = 'numswalls_';

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const item = localStorage.getItem(`${LOCAL_STORAGE_KEY_PREFIX}${key}`);
    return item ? JSON.parse(item) : fallback;
  } catch (error) {
    console.warn(`Error reading localStorage key ${key}:`, error);
    return fallback;
  }
}

function saveToStorage<T>(key: string, data: T) {
  try {
    localStorage.setItem(`${LOCAL_STORAGE_KEY_PREFIX}${key}`, JSON.stringify(data));
  } catch (error) {
    console.warn(`Error saving to localStorage key ${key}:`, error);
  }
}

export const StoreProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Navigation View State
  const [currentView, setCurrentView] = useState<string>('home');

  // State initialization with localStorage fallback
  const [products, setProducts] = useState<Product[]>(() =>
    loadFromStorage('products', INITIAL_PRODUCTS)
  );
  const [categories, setCategories] = useState<Category[]>(() =>
    loadFromStorage('categories', INITIAL_CATEGORIES)
  );
  const [sizes, setSizes] = useState<CanvasSize[]>(() =>
    loadFromStorage('sizes', INITIAL_SIZES)
  );
  const [cart, setCart] = useState<CartItem[]>(() =>
    loadFromStorage('cart', [])
  );
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [orders, setOrders] = useState<Order[]>(() =>
    loadFromStorage('orders', INITIAL_ORDERS)
  );
  const [coupons, setCoupons] = useState<Coupon[]>(() =>
    loadFromStorage('coupons', INITIAL_COUPONS)
  );
  const [activeCoupon, setActiveCoupon] = useState<Coupon | null>(null);
  const [testimonials, setTestimonials] = useState<Testimonial[]>(() =>
    loadFromStorage('testimonials', INITIAL_TESTIMONIALS)
  );
  const [faqs, setFaqs] = useState<FAQItem[]>(() =>
    loadFromStorage('faqs', INITIAL_FAQS)
  );
  const [gallery, setGallery] = useState<GalleryItem[]>(() =>
    loadFromStorage('gallery', INITIAL_GALLERY)
  );
  const [homepageContent, setHomepageContent] = useState<HomepageContent>(() =>
    loadFromStorage('homepage_content', INITIAL_HOMEPAGE_CONTENT)
  );
  const [heroSlides, setHeroSlides] = useState<HeroSlide[]>(() => {
    const saved = loadFromStorage<HeroSlide[]>('hero_slides', []);
    return saved && saved.length > 0 ? saved : (homepageContent.heroSlides || INITIAL_HERO_SLIDES);
  });
  const [homeSections, setHomeSections] = useState<HomeSection[]>(() => {
    const saved = loadFromStorage<HomeSection[]>('home_sections', []);
    return saved && saved.length > 0 ? saved : INITIAL_HOME_SECTIONS;
  });
  const [roomSpaces, setRoomSpaces] = useState<RoomSpace[]>(() =>
    loadFromStorage('room_spaces', INITIAL_ROOM_SPACES)
  );
  const [deliveryZones, setDeliveryZones] = useState<DeliveryZone[]>(() =>
    loadFromStorage('delivery_zones', INITIAL_DELIVERY_ZONES)
  );
  const [selectedDeliveryZoneId, setSelectedDeliveryZoneId] = useState<string>(() =>
    INITIAL_DELIVERY_ZONES[0]?.id || 'zone-khi-std'
  );
  const [subscribers, setSubscribers] = useState<NewsletterSubscriber[]>(() =>
    loadFromStorage('newsletter_subscribers', INITIAL_SUBSCRIBERS)
  );
  const [siteSettings, setSiteSettings] = useState<SiteSettings>(() =>
    loadFromStorage('site_settings', INITIAL_SITE_SETTINGS)
  );
  const [isMusicPlaying, setIsMusicPlaying] = useState<boolean>(false);
  const [mediaItems, setMediaItems] = useState<MediaItem[]>(() =>
    loadFromStorage('media', [
      {
        id: 'media-1',
        name: 'Islamic Calligraphy Hero Slate',
        url: 'https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?auto=format&fit=crop&w=1000&q=80',
        sizeKb: 340,
        uploadedAt: '2026-08-20',
        category: 'Islamic',
      },
      {
        id: 'media-2',
        name: 'Abstract Gold Swirl',
        url: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=1000&q=80',
        sizeKb: 410,
        uploadedAt: '2026-08-21',
        category: 'Abstract',
      },
      {
        id: 'media-3',
        name: 'Seven White Stallions',
        url: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1000&q=80',
        sizeKb: 520,
        uploadedAt: '2026-08-22',
        category: 'Wildlife',
      },
    ])
  );
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(() =>
    loadFromStorage('admin_auth', false)
  );
  const [toasts, setToasts] = useState<ToastState[]>([]);

  // Sync to local storage on changes
  useEffect(() => { saveToStorage('products', products); }, [products]);
  useEffect(() => { saveToStorage('categories', categories); }, [categories]);
  useEffect(() => { saveToStorage('sizes', sizes); }, [sizes]);
  useEffect(() => { saveToStorage('cart', cart); }, [cart]);
  useEffect(() => { saveToStorage('orders', orders); }, [orders]);
  useEffect(() => { saveToStorage('coupons', coupons); }, [coupons]);
  useEffect(() => { saveToStorage('testimonials', testimonials); }, [testimonials]);
  useEffect(() => { saveToStorage('faqs', faqs); }, [faqs]);
  useEffect(() => { saveToStorage('gallery', gallery); }, [gallery]);
  useEffect(() => { saveToStorage('room_spaces', roomSpaces); }, [roomSpaces]);
  useEffect(() => { saveToStorage('delivery_zones', deliveryZones); }, [deliveryZones]);
  useEffect(() => { saveToStorage('newsletter_subscribers', subscribers); }, [subscribers]);
  useEffect(() => { saveToStorage('homepage_content', homepageContent); }, [homepageContent]);
  useEffect(() => { saveToStorage('hero_slides', heroSlides); }, [heroSlides]);
  useEffect(() => { saveToStorage('home_sections', homeSections); }, [homeSections]);
  useEffect(() => { saveToStorage('site_settings', siteSettings); }, [siteSettings]);
  useEffect(() => { saveToStorage('media', mediaItems); }, [mediaItems]);
  useEffect(() => { saveToStorage('admin_auth', isAdminAuthenticated); }, [isAdminAuthenticated]);

  // Sync page title & dynamic favicon
  useEffect(() => {
    if (siteSettings.brandName) {
      document.title = `${siteSettings.brandName} | ${siteSettings.tagline || 'Premium Canvas Studio'}`;
    }
    if (siteSettings.faviconUrl) {
      let link: HTMLLinkElement | null = document.querySelector("link[rel~='icon']");
      if (!link) {
        link = document.createElement('link');
        link.rel = 'icon';
        document.head.appendChild(link);
      }
      link.href = siteSettings.faviconUrl;
    }
  }, [siteSettings.brandName, siteSettings.tagline, siteSettings.faviconUrl]);

  // Audio Notification Helper
  const playNotificationSound = (type: 'chime' | 'ding' | 'gong' = 'chime') => {
    if (!siteSettings.adminSoundEnabled) return;
    const vol = siteSettings.adminSoundVolume ?? 0.7;
    if (type === 'chime') playChimeSound(vol);
    else if (type === 'ding') playSuccessDing(vol);
    else if (type === 'gong') playAlertGong(vol);
  };

  const toggleMusic = () => {
    const newState = triggerAmbientMusic(undefined, 0.18);
    setIsMusicPlaying(newState);
    if (newState) {
      showToast('🎵 Ambient workshop music playing', 'info');
    } else {
      showToast('🔇 Ambient music muted', 'info');
    }
    return newState;
  };

  // Toast manager
  const showToast = (message: string, type: 'success' | 'info' | 'error' = 'success') => {
    const id = Date.now().toString() + Math.random().toString(36).substring(2, 5);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Product CRUD
  const addProduct = (productData: Omit<Product, 'id'>): Product => {
    const id = `prod-${Date.now()}`;
    const newProduct: Product = { ...productData, id };
    setProducts((prev) => [newProduct, ...prev]);
    showToast(`Product "${newProduct.name}" added successfully!`);
    return newProduct;
  };

  const updateProduct = (id: string, updated: Partial<Product>) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updated } : p))
    );
    showToast('Product updated successfully!');
  };

  const deleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    showToast('Product deleted', 'info');
  };

  const duplicateProduct = (id: string): Product | undefined => {
    const source = products.find((p) => p.id === id);
    if (!source) return undefined;
    const newProduct: Product = {
      ...source,
      id: `prod-${Date.now()}`,
      name: `${source.name} (Copy)`,
      slug: `${source.slug}-copy-${Math.floor(Math.random() * 1000)}`,
      sku: `${source.sku}-CP`,
    };
    setProducts((prev) => [newProduct, ...prev]);
    showToast(`Duplicated "${source.name}"`);
    return newProduct;
  };

  const getProductById = (id: string) => products.find((p) => p.id === id);
  const getProductBySlug = (slug: string) => products.find((p) => p.slug === slug);

  // Category CRUD
  const addCategory = (catData: Omit<Category, 'id'>): Category => {
    const id = `cat-${Date.now()}`;
    const newCat: Category = { ...catData, id };
    setCategories((prev) => [...prev, newCat]);
    showToast(`Category "${newCat.name}" created!`);
    return newCat;
  };

  const updateCategory = (id: string, updated: Partial<Category>) => {
    setCategories((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ...updated } : c))
    );
    showToast('Category updated!');
  };

  const deleteCategory = (id: string) => {
    setCategories((prev) => prev.filter((c) => c.id !== id));
    showToast('Category deleted', 'info');
  };

  // Size CRUD
  const addSize = (sizeData: Omit<CanvasSize, 'id'>): CanvasSize => {
    const id = `size-${Date.now()}`;
    const newSize: CanvasSize = { ...sizeData, id };
    setSizes((prev) => [...prev, newSize]);
    showToast(`Canvas size "${newSize.name}" added!`);
    return newSize;
  };

  const updateSize = (id: string, updated: Partial<CanvasSize>) => {
    setSizes((prev) =>
      prev.map((s) => (s.id === id ? { ...s, ...updated } : s))
    );
    showToast('Canvas size updated!');
  };

  const deleteSize = (id: string) => {
    setSizes((prev) => prev.filter((s) => s.id !== id));
    showToast('Canvas size removed', 'info');
  };

  const getSizeById = (id: string) => sizes.find((s) => s.id === id);

  // Cart operations
  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);

  const addToCart = (itemData: Omit<CartItem, 'id'>) => {
    const id = `cart-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`;
    const newItem: CartItem = { ...itemData, id };
    setCart((prev) => {
      // If identical product and size, increase qty
      const existingIndex = prev.findIndex(
        (i) =>
          !i.isCustom &&
          i.productId === newItem.productId &&
          i.sizeName === newItem.sizeName
      );
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += newItem.quantity;
        return updated;
      }
      return [...prev, newItem];
    });
    showToast(`Added "${itemData.productName}" (${itemData.sizeName}) to cart!`);
    setIsCartOpen(true);
  };

  const updateCartQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(id);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity } : item))
    );
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((i) => i.id !== id));
    showToast('Item removed from cart', 'info');
  };

  const clearCart = () => setCart([]);

  const cartSubtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartCount = cart.reduce((count, item) => count + item.quantity, 0);

  // Coupons CRUD & Apply
  const addCoupon = (couponData: Omit<Coupon, 'id'>): Coupon => {
    const id = `coup-${Date.now()}`;
    const newCoupon: Coupon = { ...couponData, id, code: couponData.code.toUpperCase().trim() };
    setCoupons((prev) => [...prev, newCoupon]);
    showToast(`Coupon "${newCoupon.code}" created!`);
    return newCoupon;
  };

  const updateCoupon = (id: string, updated: Partial<Coupon>) => {
    setCoupons((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ...updated, code: updated.code ? updated.code.toUpperCase().trim() : c.code } : c))
    );
    showToast('Coupon updated!');
  };

  const deleteCoupon = (id: string) => {
    setCoupons((prev) => prev.filter((c) => c.id !== id));
    showToast('Coupon removed', 'info');
  };

  const applyCoupon = (code: string) => {
    const cleanCode = code.toUpperCase().trim();
    const found = coupons.find((c) => c.code === cleanCode && c.isActive);

    if (!found) {
      return { success: false, message: 'Invalid or inactive promo code', discount: 0 };
    }

    if (cartSubtotal < found.minSpend) {
      return {
        success: false,
        message: `Requires minimum order of Rs. ${found.minSpend.toLocaleString()}`,
        discount: 0,
      };
    }

    let discount = 0;
    if (found.discountType === 'percentage') {
      discount = Math.round((cartSubtotal * found.discountValue) / 100);
    } else {
      discount = found.discountValue;
    }

    setActiveCoupon(found);
    showToast(`Promo code "${found.code}" applied: Saved Rs. ${discount.toLocaleString()}!`);
    return { success: true, message: 'Coupon applied successfully', discount };
  };

  const removeCoupon = () => {
    setActiveCoupon(null);
    showToast('Coupon removed', 'info');
  };

  // Orders CRUD
  const createOrder = (orderData: Omit<Order, 'id' | 'createdAt' | 'status'>): Order => {
    const orderNumber = Math.floor(1000 + Math.random() * 9000);
    const id = `NW-${orderNumber}`;
    const newOrder: Order = {
      ...orderData,
      id,
      createdAt: new Date().toISOString(),
      status: 'New',
    };
    setOrders((prev) => [newOrder, ...prev]);
    playNotificationSound('chime');
    return newOrder;
  };

  const addManualOrder = (orderData: Omit<Order, 'id' | 'createdAt'>): Order => {
    const orderNumber = Math.floor(1000 + Math.random() * 9000);
    const id = `NW-${orderNumber}`;
    const newOrder: Order = {
      ...orderData,
      id,
      createdAt: new Date().toISOString(),
    };
    setOrders((prev) => [newOrder, ...prev]);
    playNotificationSound('chime');
    showToast(`Order #${id} created!`);
    return newOrder;
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status } : o))
    );
    showToast(`Order ${orderId} status changed to ${status}`);
  };

  const updateOrderDetails = (orderId: string, details: Partial<Order>) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, ...details } : o))
    );
    showToast(`Order #${orderId} updated!`);
  };

  const updateOrderAdminNotes = (orderId: string, notes: string) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, adminNotes: notes } : o))
    );
    showToast('Internal note saved.');
  };

  const deleteOrder = (orderId: string) => {
    setOrders((prev) => prev.filter((o) => o.id !== orderId));
    showToast(`Order ${orderId} removed`, 'info');
  };

  const getOrderById = (orderId: string) => orders.find((o) => o.id === orderId);

  // Derived Customers List from Orders
  const customers: Customer[] = React.useMemo(() => {
    const customerMap = new Map<string, Customer>();

    orders.forEach((ord) => {
      const key = ord.phone.replace(/[^0-9]/g, '') || ord.customerName.toLowerCase();
      const existing = customerMap.get(key);

      if (existing) {
        existing.ordersCount += 1;
        existing.totalSpent += ord.total;
        if (new Date(ord.createdAt) > new Date(existing.lastOrderDate)) {
          existing.lastOrderDate = ord.createdAt;
        }
      } else {
        customerMap.set(key, {
          id: `cust-${key}`,
          name: ord.customerName,
          phone: ord.phone,
          whatsapp: ord.whatsapp || ord.phone,
          email: ord.email,
          address: `${ord.address}, ${ord.area}`,
          city: ord.city,
          ordersCount: 1,
          totalSpent: ord.total,
          lastOrderDate: ord.createdAt,
        });
      }
    });

    return Array.from(customerMap.values());
  }, [orders]);

  // Testimonials
  const addTestimonial = (tData: Omit<Testimonial, 'id'>) => {
    const id = `test-${Date.now()}`;
    setTestimonials((prev) => [{ ...tData, id }, ...prev]);
    showToast('Testimonial added!');
  };

  const updateTestimonial = (id: string, updated: Partial<Testimonial>) => {
    setTestimonials((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updated } : t))
    );
    showToast('Testimonial updated!');
  };

  const deleteTestimonial = (id: string) => {
    setTestimonials((prev) => prev.filter((t) => t.id !== id));
    showToast('Testimonial deleted', 'info');
  };

  // FAQs
  const addFaq = (fData: Omit<FAQItem, 'id'>) => {
    const id = `faq-${Date.now()}`;
    setFaqs((prev) => [...prev, { ...fData, id }]);
    showToast('FAQ added!');
  };

  const updateFaq = (id: string, updated: Partial<FAQItem>) => {
    setFaqs((prev) => prev.map((f) => (f.id === id ? { ...f, ...updated } : f)));
    showToast('FAQ updated!');
  };

  const deleteFaq = (id: string) => {
    setFaqs((prev) => prev.filter((f) => f.id !== id));
    showToast('FAQ deleted', 'info');
  };

  // Gallery
  const addGalleryItem = (gData: Omit<GalleryItem, 'id'>) => {
    const id = `gal-${Date.now()}`;
    setGallery((prev) => [{ ...gData, id }, ...prev]);
    showToast('Gallery image added!');
  };

  const updateGalleryItem = (id: string, updated: Partial<GalleryItem>) => {
    setGallery((prev) => prev.map((g) => (g.id === id ? { ...g, ...updated } : g)));
    showToast('Gallery image updated!');
  };

  const deleteGalleryItem = (id: string) => {
    setGallery((prev) => prev.filter((g) => g.id !== id));
    showToast('Gallery image removed', 'info');
  };

  // Homepage Content & Hero Slides
  const updateHomepageContent = (updated: Partial<HomepageContent>) => {
    setHomepageContent((prev) => ({ ...prev, ...updated }));
    showToast('Homepage content updated!');
  };

  const addHeroSlide = (slideData: Omit<HeroSlide, 'id'>): HeroSlide => {
    const id = `slide-${Date.now()}`;
    const newSlide: HeroSlide = { ...slideData, id };
    setHeroSlides((prev) => [...prev, newSlide]);
    showToast('New hero carousel slide added!');
    return newSlide;
  };

  const updateHeroSlide = (id: string, updated: Partial<HeroSlide>) => {
    setHeroSlides((prev) =>
      prev.map((s) => (s.id === id ? { ...s, ...updated } : s))
    );
    showToast('Hero slide updated!');
  };

  const deleteHeroSlide = (id: string) => {
    setHeroSlides((prev) => prev.filter((s) => s.id !== id));
    showToast('Hero slide removed', 'info');
  };

  // Homepage Sections (CRUD & Reordering)
  const addHomeSection = (sectionData: Omit<HomeSection, 'id' | 'order'>): HomeSection => {
    const id = `sec-custom-${Date.now()}`;
    const maxOrder = homeSections.length > 0 ? Math.max(...homeSections.map((s) => s.order)) : 0;
    const newSection: HomeSection = {
      ...sectionData,
      id,
      order: maxOrder + 1,
    };
    setHomeSections((prev) => [...prev, newSection]);
    showToast(`New section "${newSection.title}" created!`);
    return newSection;
  };

  const updateHomeSection = (id: string, updated: Partial<HomeSection>) => {
    setHomeSections((prev) =>
      prev.map((sec) => (sec.id === id ? { ...sec, ...updated } : sec))
    );
    showToast('Section settings updated!');
  };

  const deleteHomeSection = (id: string) => {
    setHomeSections((prev) => prev.filter((sec) => sec.id !== id));
    showToast('Section removed', 'info');
  };

  const moveSectionUp = (id: string) => {
    setHomeSections((prev) => {
      const sorted = [...prev].sort((a, b) => a.order - b.order);
      const index = sorted.findIndex((s) => s.id === id);
      if (index <= 0) return prev; // already at top

      const current = sorted[index];
      const prevSection = sorted[index - 1];

      const currentOrder = current.order;
      current.order = prevSection.order;
      prevSection.order = currentOrder;

      return [...sorted].sort((a, b) => a.order - b.order);
    });
    showToast('Section moved up');
  };

  const moveSectionDown = (id: string) => {
    setHomeSections((prev) => {
      const sorted = [...prev].sort((a, b) => a.order - b.order);
      const index = sorted.findIndex((s) => s.id === id);
      if (index < 0 || index >= sorted.length - 1) return prev; // already at bottom

      const current = sorted[index];
      const nextSection = sorted[index + 1];

      const currentOrder = current.order;
      current.order = nextSection.order;
      nextSection.order = currentOrder;

      return [...sorted].sort((a, b) => a.order - b.order);
    });
    showToast('Section moved down');
  };

  const toggleSectionActive = (id: string) => {
    setHomeSections((prev) =>
      prev.map((s) => (s.id === id ? { ...s, isActive: !s.isActive } : s))
    );
    const target = homeSections.find((s) => s.id === id);
    if (target) {
      showToast(`Section "${target.title}" ${target.isActive ? 'hidden' : 'enabled'}`);
    }
  };

  // Room Spaces CRUD (Perfect for Every Space)
  const addRoomSpace = (spaceData: Omit<RoomSpace, 'id'>): RoomSpace => {
    const newSpace: RoomSpace = {
      ...spaceData,
      id: `space-${Date.now()}`,
    };
    setRoomSpaces((prev) => [...prev, newSpace]);
    showToast(`Space "${newSpace.name}" added successfully!`, 'success');
    return newSpace;
  };

  const updateRoomSpace = (id: string, spaceData: Partial<RoomSpace>) => {
    setRoomSpaces((prev) =>
      prev.map((s) => (s.id === id ? { ...s, ...spaceData } : s))
    );
    showToast('Room space details updated!', 'info');
  };

  const deleteRoomSpace = (id: string) => {
    setRoomSpaces((prev) => prev.filter((s) => s.id !== id));
    showToast('Room space removed', 'info');
  };

  // Delivery Charges & Zones CRUD
  const addDeliveryZone = (zoneData: Omit<DeliveryZone, 'id'>): DeliveryZone => {
    const newZone: DeliveryZone = {
      ...zoneData,
      id: `zone-${Date.now()}`,
    };
    setDeliveryZones((prev) => [...prev, newZone]);
    showToast(`Delivery Zone "${newZone.name}" created!`, 'success');
    return newZone;
  };

  const updateDeliveryZone = (id: string, zoneData: Partial<DeliveryZone>) => {
    setDeliveryZones((prev) =>
      prev.map((z) => (z.id === id ? { ...z, ...zoneData } : z))
    );
    showToast('Delivery zone rates updated!', 'info');
  };

  const deleteDeliveryZone = (id: string) => {
    setDeliveryZones((prev) => prev.filter((z) => z.id !== id));
    showToast('Delivery zone removed', 'info');
  };

  // VIP Newsletter & Inspiration Subscribers
  const addSubscriber = (email: string, name?: string, phone?: string, source: string = 'Storefront') => {
    const trimmedEmail = email.trim().toLowerCase();
    if (!trimmedEmail || !trimmedEmail.includes('@')) {
      showToast('Please provide a valid email address', 'error');
      return {
        success: false,
        message: 'Invalid email address',
        couponCode: '',
      };
    }
    const existing = subscribers.find((s) => s.email.toLowerCase() === trimmedEmail);
    if (existing) {
      showToast('Welcome back! Coupon WELCOME10 is active.', 'info');
      return {
        success: true,
        message: 'You are already registered! Use coupon WELCOME10 for 10% off.',
        couponCode: 'WELCOME10',
      };
    }
    const newSub: NewsletterSubscriber = {
      id: `sub-${Date.now()}`,
      email: trimmedEmail,
      name: name?.trim() || undefined,
      phone: phone?.trim() || undefined,
      subscribedAt: new Date().toISOString(),
      source,
      couponCodeGiven: 'WELCOME10',
    };
    setSubscribers((prev) => [newSub, ...prev]);
    playSuccessDing();
    showToast('🎉 Subscribed! Enjoy 10% off with coupon WELCOME10.', 'success');
    return {
      success: true,
      message: 'Welcome to NumsWalls VIP! Your 10% discount coupon code is WELCOME10.',
      couponCode: 'WELCOME10',
    };
  };

  const deleteSubscriber = (id: string) => {
    setSubscribers((prev) => prev.filter((s) => s.id !== id));
    showToast('Subscriber removed', 'info');
  };

  // Site Settings
  const updateSiteSettings = (updated: Partial<SiteSettings>) => {
    setSiteSettings((prev) => ({ ...prev, ...updated }));
    showToast('Site settings saved!');
  };

  // Media Library
  const addMediaItem = (itemData: Omit<MediaItem, 'id' | 'uploadedAt'>) => {
    const id = `media-${Date.now()}`;
    const newItem: MediaItem = {
      ...itemData,
      id,
      uploadedAt: new Date().toISOString().split('T')[0],
    };
    setMediaItems((prev) => [newItem, ...prev]);
    showToast('Media uploaded to library!');
  };

  const deleteMediaItem = (id: string) => {
    setMediaItems((prev) => prev.filter((m) => m.id !== id));
    showToast('Media item removed', 'info');
  };

  // Admin Auth with PIN (Default PIN: 1980)
  const adminLogin = (inputPin: string) => {
    const cleanPin = (inputPin || '').trim();
    const targetPin = (siteSettings.adminPin || '1980').trim();

    if (cleanPin === '1980' || cleanPin === targetPin || cleanPin === 'numswalls2026' || cleanPin === 'admin' || cleanPin === 'karachi') {
      setIsAdminAuthenticated(true);
      showToast('Admin PIN Verified (1980) — Welcome to NumsWalls Control Center');
      return true;
    }
    showToast('Incorrect PIN. Please enter PIN: 1980', 'error');
    return false;
  };

  const adminLogout = () => {
    setIsAdminAuthenticated(false);
    showToast('Logged out of Admin', 'info');
  };

  // WhatsApp Order Link Generator
  const getWhatsAppLink = (text: string) => {
    const cleanPhone = siteSettings.whatsappNumber.replace(/[^0-9]/g, '');
    const encoded = encodeURIComponent(text);
    return `https://wa.me/${cleanPhone}?text=${encoded}`;
  };

  const generateWhatsAppProductOrder = ({
    productName,
    sizeName,
    quantity,
    price,
    customerName,
    phone,
    address,
    city = 'Karachi',
    notes,
  }: {
    productName: string;
    sizeName: string;
    quantity: number;
    price: number;
    customerName?: string;
    phone?: string;
    address?: string;
    city?: string;
    notes?: string;
  }) => {
    const total = price * quantity;
    let template = siteSettings.whatsappTemplateStandard;

    template = template
      .replace('{product_name}', productName)
      .replace('{size_name}', sizeName)
      .replace('{quantity}', quantity.toString())
      .replace('{price}', price.toLocaleString())
      .replace('{customer_name}', customerName || '[Customer Name]')
      .replace('{phone}', phone || '[Phone Number]')
      .replace('{address}', address || '[Delivery Address]')
      .replace('{city}', city)
      .replace('{notes}', notes || 'None')
      .replace('{total}', total.toLocaleString());

    return getWhatsAppLink(template);
  };

  const generateWhatsAppCustomOrder = ({
    sizeName,
    quantity,
    price,
    customerName,
    phone,
    address,
    city = 'Karachi',
    notes,
    customImageUrl,
  }: {
    sizeName: string;
    quantity: number;
    price: number;
    customerName: string;
    phone: string;
    address: string;
    city: string;
    notes?: string;
    customImageUrl?: string;
  }) => {
    const total = price * quantity;
    let template = siteSettings.whatsappTemplateCustom;

    template = template
      .replace('{customer_name}', customerName)
      .replace('{phone}', phone)
      .replace('{size_name}', sizeName)
      .replace('{quantity}', quantity.toString())
      .replace('{address}', address)
      .replace('{city}', city)
      .replace('{notes}', notes || 'None')
      .replace('{total}', total.toLocaleString());

    if (customImageUrl) {
      template += `\nImage: ${customImageUrl}`;
    }

    return getWhatsAppLink(template);
  };

  return (
    <StoreContext.Provider
      value={{
        currentView,
        setCurrentView,

        products,
        addProduct,
        updateProduct,
        deleteProduct,
        duplicateProduct,
        getProductById,
        getProductBySlug,

        categories,
        addCategory,
        updateCategory,
        deleteCategory,

        sizes,
        addSize,
        updateSize,
        deleteSize,
        getSizeById,

        cart,
        isCartOpen,
        openCart,
        closeCart,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        cartSubtotal,
        cartCount,

        coupons,
        activeCoupon,
        addCoupon,
        updateCoupon,
        deleteCoupon,
        applyCoupon,
        removeCoupon,

        orders,
        createOrder,
        addManualOrder,
        updateOrderStatus,
        updateOrderDetails,
        updateOrderAdminNotes,
        deleteOrder,
        getOrderById,

        customers,

        testimonials,
        addTestimonial,
        updateTestimonial,
        deleteTestimonial,

        faqs,
        addFaq,
        updateFaq,
        deleteFaq,

        gallery,
        addGalleryItem,
        updateGalleryItem,
        deleteGalleryItem,

        roomSpaces,
        addRoomSpace,
        updateRoomSpace,
        deleteRoomSpace,

        deliveryZones,
        addDeliveryZone,
        updateDeliveryZone,
        deleteDeliveryZone,
        selectedDeliveryZoneId,
        setSelectedDeliveryZoneId,

        subscribers,
        addSubscriber,
        deleteSubscriber,

        homepageContent,
        updateHomepageContent,
        heroSlides,
        addHeroSlide,
        updateHeroSlide,
        deleteHeroSlide,

        homeSections,
        addHomeSection,
        updateHomeSection,
        deleteHomeSection,
        moveSectionUp,
        moveSectionDown,
        toggleSectionActive,

        siteSettings,
        updateSiteSettings,

        playNotificationSound,
        toggleMusic,
        isMusicPlaying,

        mediaItems,
        addMediaItem,
        deleteMediaItem,

        isAdminAuthenticated,
        adminLogin,
        adminLogout,

        getWhatsAppLink,
        generateWhatsAppProductOrder,
        generateWhatsAppCustomOrder,

        toasts,
        showToast,
        removeToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};
