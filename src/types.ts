export type OrderStatus =
  | 'New'
  | 'WhatsApp Contacted'
  | 'Confirmed'
  | 'Printing'
  | 'Mounted'
  | 'Ready'
  | 'Out for Delivery'
  | 'Delivered'
  | 'Cancelled';

export interface CanvasSize {
  id: string;
  name: string; // e.g. "16 × 24 inch"
  width: number;
  height: number;
  unit: 'inch' | 'cm';
  price: number; // in PKR (Rs.)
  salePrice?: number;
  isPopular?: boolean;
  isActive: boolean;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  displayOrder: number;
  isActive: boolean;
  itemCount?: number;
  seoTitle?: string;
  seoDescription?: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  shortDescription: string;
  description: string;
  categoryId: string;
  categoryName?: string;
  images: string[];
  basePrice: number; // starting price
  salePrice?: number;
  sku: string;
  availableSizeIds: string[]; // references CanvasSize.id
  material: string; // e.g. "400 GSM Waterproof Canvas"
  mountType: string; // e.g. "Borderless Wooden Mount"
  isFeatured?: boolean;
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  inStock: boolean;
  rating: number;
  reviewsCount: number;
  seoTitle?: string;
  seoDescription?: string;
  seoKeywords?: string;
}

export interface CartItem {
  id: string; // unique item cart ID
  productId?: string;
  productName: string;
  productImage: string;
  sizeId?: string;
  sizeName: string;
  price: number;
  quantity: number;
  isCustom?: boolean;
  customImageUrl?: string;
  specialInstructions?: string;
}

export interface OrderItem {
  id: string;
  productId?: string;
  productName: string;
  productImage: string;
  sizeName: string;
  price: number;
  quantity: number;
  isCustom?: boolean;
  customImageUrl?: string;
  specialInstructions?: string;
}

export interface Order {
  id: string; // e.g. "NW-9482"
  createdAt: string;
  customerName: string;
  phone: string;
  whatsapp: string;
  email?: string;
  address: string;
  area: string;
  city: string;
  postalCode?: string;
  items: OrderItem[];
  subtotal: number;
  deliveryCharge: number;
  discount: number;
  total: number;
  notes?: string;
  status: OrderStatus;
  isCustomOrder: boolean;
  whatsappMessageSent?: boolean;
  adminNotes?: string;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  whatsapp: string;
  email?: string;
  address: string;
  city: string;
  ordersCount: number;
  totalSpent: number;
  lastOrderDate: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  review: string;
  canvasPurchased?: string;
  avatar?: string;
  photo?: string;
  date: string;
  isVerified: boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'General' | 'Quality' | 'Ordering' | 'Delivery' | 'Custom';
  displayOrder: number;
}

export interface GalleryItem {
  id: string;
  title: string;
  image: string;
  roomType: 'Living Room' | 'Bedroom' | 'Office' | 'Dining' | 'Hotel';
  sizeName: string;
  category: string;
}

export interface RoomSpace {
  id: string;
  name: string; // e.g. "Living Room", "Board Room & Office", "Luxury Bedroom"
  slug: string;
  badge?: string; // e.g. "Most Popular", "Executive Choice"
  description: string;
  coverImage: string; // Recommended: 1000 × 800 px (4:3 or 16:9)
  galleryImages: string[]; // Multiple photos/mockups for this space
  recommendedSize: string; // e.g. "24 × 36 inch or 30 × 40 inch"
  wallGuideTip?: string;
  displayOrder: number;
  isActive: boolean;
  featuredCategorySlug?: string;
}

export interface DeliveryZone {
  id: string;
  name: string; // e.g. "Karachi - Standard Delivery"
  cityOrRegion: string;
  charge: number; // in PKR
  freeDeliveryThreshold?: number; // e.g. 5000 (null or 0 if none)
  estimatedDays: string; // e.g. "2-3 Working Days"
  isActive: boolean;
  codAvailable: boolean;
  notes?: string;
}

export interface NewsletterSubscriber {
  id: string;
  email: string;
  name?: string;
  phone?: string;
  subscribedAt: string;
  source: string; // e.g. "Homepage Banner", "Footer", "Popup"
  couponCodeGiven?: string;
}

export interface HeroSlide {
  id: string;
  badge: string;
  headline: string;
  subheadline: string;
  supportingText: string;
  primaryCtaText: string;
  primaryCtaLink?: string; // 'shop' | 'custom' | 'categories' etc.
  secondaryCtaText: string;
  secondaryCtaLink?: string;
  backgroundImage: string; // Recommended: 1920 × 800px (16:9 / 21:9)
  mockupImage?: string;
  theme?: 'dark' | 'light' | 'gold';
  isActive: boolean;
}

export type HomeSectionType =
  | 'hero-carousel'
  | 'new-arrivals'
  | 'categories'
  | 'featured-products'
  | 'room-spaces'
  | 'custom-canvas-cta'
  | 'karachi-quality'
  | 'wall-gallery'
  | 'flash-offer'
  | 'newsletter'
  | 'testimonials'
  | 'faq'
  | 'custom-banner';

export interface HomeSection {
  id: string;
  type: HomeSectionType;
  title: string;
  subtitle?: string;
  description?: string;
  isActive: boolean;
  order: number;
  customConfig?: {
    buttonText?: string;
    buttonLink?: string;
    image?: string; // Recommended: 1600 × 600px
    badge?: string;
    bgColor?: string;
    textColor?: string;
    isDark?: boolean;
  };
}

export interface HomepageContent {
  heroSlides: HeroSlide[];
  heroAutoScroll: boolean;
  heroInterval: number; // in seconds, default: 5
  hero: {
    badge: string;
    headline: string;
    subheadline: string;
    supportingText: string;
    primaryCtaText: string;
    secondaryCtaText: string;
    heroImage: string;
    trustPoints: string[];
  };
  flashOffer: {
    enabled: boolean;
    tag: string;
    headline: string;
    description: string;
    discountText: string;
    buttonText: string;
    image: string;
  };
  customSection: {
    headline: string;
    subheadline: string;
    description: string;
    buttonText: string;
    image: string;
  };
  qualitySection: {
    headline: string;
    subheadline: string;
    description: string;
    points: { title: string; desc: string }[];
  };
}

export interface SiteSettings {
  brandName: string;
  tagline: string;
  logoUrl?: string; // Custom uploaded image logo (Recommended: 500 × 150px)
  logoType: 'monogram' | 'image' | 'both';
  faviconUrl?: string; // Custom uploaded favicon (Recommended: 64 × 64px or 32 × 32px)
  accentColor: string; // Default: #E5A922
  phone: string;
  whatsappNumber: string; // e.g. "923212810030"
  formattedPhone: string; // e.g. "+92 321 2810030"
  email: string;
  address: string;
  city: string;
  country: string;
  currencySymbol: string; // "Rs."
  currencyCode: string; // "PKR"
  deliveryKarachi: number; // 250
  deliveryOtherCities: number; // 450
  freeDeliveryThreshold: number; // 5000
  estimatedDeliveryTime: string; // "3-5 Working Days"
  adminPin: string; // Default: "1980"
  // Top Marquee Settings
  marqueeEnabled: boolean;
  marqueeSpeed: number; // seconds, default: 28
  marqueeMessages: string[];
  // Admin Audio Alert Settings
  adminSoundEnabled: boolean;
  adminSoundVolume: number; // 0 to 1
  autoPlayMusic: boolean;
  bankDetails?: {
    bankName: string;
    accountTitle: string;
    accountNumber: string;
    iban?: string;
  };
  easypaisaDetails?: {
    accountTitle: string;
    accountNumber: string;
  };
  jazzcashDetails?: {
    accountTitle: string;
    accountNumber: string;
  };
  socialLinks: {
    facebook: string;
    instagram: string;
    tiktok: string;
    pinterest: string;
  };
  whatsappTemplateStandard: string;
  whatsappTemplateCustom: string;
}

export interface Coupon {
  id: string;
  code: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number; // percentage (e.g. 10 for 10%) or fixed amount (e.g. 500 for Rs. 500)
  minSpend: number;
  isActive: boolean;
  usageCount: number;
  expiryDate?: string;
  description?: string;
}

export interface MediaItem {
  id: string;
  name: string;
  url: string;
  sizeKb: number;
  uploadedAt: string;
  category: string;
}

