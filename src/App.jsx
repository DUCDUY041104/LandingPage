import React, { useState } from 'react';
import Hero from './components/Hero';
import GSAPShowroom from './components/GSAPShowroom';
import ProductCatalog from './components/ProductCatalog';
import StoreManager from './components/StoreManager';
import CartDrawer from './components/CartDrawer';
import SearchModal from './components/SearchModal';
import Footer from './components/Footer';
import LoadingScreen from './components/LoadingScreen';
import CustomCursor from './components/CustomCursor';
import SmoothScroll from './components/SmoothScroll';
import SavingsCalculator from './components/SavingsCalculator';
import TestimonialsSection from './components/TestimonialsSection';
import FloatingContactBar from './components/FloatingContactBar';
import { PRODUCTS } from './data/products';

export default function App() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [cartItems, setCartItems] = useState([PRODUCTS[0], PRODUCTS[1]]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const handleAddToCart = (product) => {
    setCartItems(prev => [...prev, product]);
  };

  const handleRemoveFromCart = (index) => {
    setCartItems(prev => prev.filter((_, i) => i !== index));
  };

  return (
    <SmoothScroll>
      <CustomCursor />
      {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      
      {/* Floating Contact & Quick Action Bar (Zalo + Hotline + Test Ride) */}
      <FloatingContactBar onOpenCart={() => setIsCartOpen(true)} />

      {/* Main App Wrapper */}
      <div className="min-h-screen flex flex-col items-center justify-start p-3 sm:p-4 md:p-6 bg-[#f3efe8] text-[#1f3d47] font-inter antialiased selection:bg-[#d9772b] selection:text-white w-full mesh-bg-dynamic overflow-x-hidden">
        
        {/* Max Width Container: Constrained to a maximum width of 1600px */}
        <div className="w-full max-w-[1600px] mx-auto relative flex flex-col items-center">
          
          {/* 1. Hero Section (containing Navigation Bar and Inverted Cutout) */}
          <Hero 
            activeCategory={activeCategory}
            onSelectCategory={(cat) => setActiveCategory(cat)}
            onOpenCart={() => setIsCartOpen(true)}
            onOpenSearch={() => setIsSearchOpen(true)}
            cartCount={cartItems.length}
          />

          {/* 2. Interactive Vehicle Showroom & Powertrain Configurator */}
          <GSAPShowroom 
            onAddToCart={handleAddToCart}
          />

          {/* 3. Interactive Electric vs Gas ROI & Savings Calculator */}
          <SavingsCalculator />

          {/* 4. Electric Bicycles, Motorcycles, Accessories & Warranty Catalog */}
          <ProductCatalog 
            activeCategory={activeCategory}
            onSelectCategory={(cat) => setActiveCategory(cat)}
            onAddToCart={handleAddToCart}
          />

          {/* 5. Customer Testimonials & 0% Installment Financial Policy */}
          <TestimonialsSection 
            onAddToCart={handleAddToCart}
          />

          {/* 6. Store Management & Telemetry Portal */}
          <StoreManager />

          {/* 7. Footer */}
          <Footer 
            onSelectCategory={(cat) => setActiveCategory(cat)}
          />

        </div>

        {/* Cart Slide-over Drawer */}
        <CartDrawer
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          items={cartItems}
          onRemoveItem={handleRemoveFromCart}
        />

        {/* Search Command Modal */}
        <SearchModal
          isOpen={isSearchOpen}
          onClose={() => setIsSearchOpen(false)}
          onSelectProduct={(product) => {
            handleAddToCart(product);
            setIsCartOpen(true);
          }}
        />

      </div>
    </SmoothScroll>
  );
}
