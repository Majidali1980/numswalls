import React, { useState, useEffect } from 'react';
import { useStore } from './context/StoreContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { CartDrawer } from './components/cart/CartDrawer';
import { SearchModal } from './components/common/SearchModal';
import { FloatingWhatsApp } from './components/common/FloatingWhatsApp';
import { Toast } from './components/common/Toast';
import { GeminiChatbot } from './components/chat/GeminiChatbot';

import { HomeView } from './components/home/HomeView';
import { ShopView } from './components/shop/ShopView';
import { ProductDetailView } from './components/shop/ProductDetailView';
import { CustomCanvasView } from './components/custom/CustomCanvasView';
import { CategoriesView } from './components/pages/CategoriesView';
import { HowItWorksView } from './components/pages/HowItWorksView';
import { QualityView } from './components/pages/QualityView';
import { AboutView } from './components/pages/AboutView';
import { ContactView } from './components/pages/ContactView';
import { CheckoutView } from './components/cart/CheckoutView';
import { OrderConfirmationView } from './components/cart/OrderConfirmationView';
import { AdminView } from './components/admin/AdminView';
import { Product, Order } from './types';

export default function App() {
  const { currentView, setCurrentView } = useStore();

  // Navigation State
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<string | undefined>(undefined);
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  // Modals
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);

  // Scroll to top on view change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentView]);

  // Navigate handler
  const handleNavigate = (view: string, extraData?: any) => {
    if (view === 'shop' && extraData?.categoryId) {
      setSelectedCategoryFilter(extraData.categoryId);
    } else if (view === 'shop') {
      setSelectedCategoryFilter(undefined);
    }
    setCurrentView(view);
  };

  // Product Selection handler
  const handleSelectProduct = (product: Product) => {
    setSelectedProductId(product.id);
    setCurrentView('product-detail');
  };

  // Order placed handler
  const handleOrderPlaced = (order: Order) => {
    setConfirmedOrder(order);
    setCurrentView('order-confirmation');
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-stone-900 flex flex-col font-sans selection:bg-[#E5A922] selection:text-white">
      {/* Top Navigation Bar */}
      {currentView !== 'admin' && (
        <Navbar
          currentView={currentView}
          onNavigate={handleNavigate}
        />
      )}

      {/* Main Page Body */}
      <main className="flex-1">
        {currentView === 'home' && (
          <HomeView
            onNavigate={handleNavigate}
            onSelectProduct={handleSelectProduct}
          />
        )}

        {currentView === 'shop' && (
          <ShopView
            initialCategoryId={selectedCategoryFilter}
            onSelectProduct={handleSelectProduct}
            onCustomCanvasClick={() => handleNavigate('custom')}
          />
        )}

        {currentView === 'product-detail' && selectedProductId && (
          <ProductDetailView
            productId={selectedProductId}
            onBack={() => handleNavigate('shop')}
            onSelectProduct={handleSelectProduct}
          />
        )}

        {currentView === 'custom' && (
          <CustomCanvasView
            onProceedToCheckout={() => handleNavigate('checkout')}
          />
        )}

        {currentView === 'categories' && (
          <CategoriesView
            onSelectCategory={(catId) => handleNavigate('shop', { categoryId: catId })}
            onCustomCanvasClick={() => handleNavigate('custom')}
          />
        )}

        {currentView === 'how-it-works' && (
          <HowItWorksView onNavigate={handleNavigate} />
        )}

        {currentView === 'quality' && (
          <QualityView onNavigate={handleNavigate} />
        )}

        {currentView === 'about' && (
          <AboutView onNavigate={handleNavigate} />
        )}

        {currentView === 'contact' && <ContactView />}

        {currentView === 'checkout' && (
          <CheckoutView
            onBackToCart={() => setIsCartOpen(true)}
            onOrderPlaced={handleOrderPlaced}
            onContinueShopping={() => handleNavigate('shop')}
          />
        )}

        {currentView === 'order-confirmation' && confirmedOrder && (
          <OrderConfirmationView
            order={confirmedOrder}
            onContinueShopping={() => handleNavigate('home')}
          />
        )}

        {currentView === 'admin' && (
          <AdminView onBackToStore={() => handleNavigate('home')} />
        )}
      </main>

      {/* Footer */}
      {currentView !== 'admin' && (
        <Footer onNavigate={handleNavigate} />
      )}

      {/* Interactive Overlays */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onProceedToCheckout={() => {
          setIsCartOpen(false);
          handleNavigate('checkout');
        }}
      />

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectProduct={handleSelectProduct}
      />

      {currentView !== 'admin' && <FloatingWhatsApp />}
      {currentView !== 'admin' && <GeminiChatbot />}

      <Toast />
    </div>
  );
}
