/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductGrid from './components/ProductGrid';
import About from './components/About';
import Journal from './components/Journal';
import Assistant from './components/Assistant';
import Footer from './components/Footer';
import ProductDetail from './components/ProductDetail';
import JournalDetail from './components/JournalDetail';
import CartDrawer from './components/CartDrawer';
import Checkout from './components/Checkout';
import OrderConfirmation from './components/OrderConfirmation';
import { PRODUCTS } from './constants';
import { Product, ViewState } from './types';

function getInitialState(): { view: ViewState; cartItems: Product[] } {
  const params = new URLSearchParams(window.location.search);
  const checkoutStatus = params.get('checkout');
  const sessionId = params.get('session_id');

  if (checkoutStatus === 'success' && sessionId) {
    return { view: { type: 'confirmation', sessionId }, cartItems: [] };
  }

  if (checkoutStatus === 'cancelled') {
    const requestedIds = (params.get('cart') ?? '').split(',').filter(Boolean);
    const restoredItems = requestedIds
      .map((id) => PRODUCTS.find((product) => product.id === id))
      .filter((product): product is Product => Boolean(product));

    return {
      view: { type: 'checkout', notice: 'Payment was cancelled. Your cart is still here when you are ready.' },
      cartItems: restoredItems,
    };
  }

  return { view: { type: 'home' }, cartItems: [] };
}

function App() {
  const initialState = getInitialState();
  const [view, setView] = useState<ViewState>(initialState.view);
  const [cartItems, setCartItems] = useState<Product[]>(initialState.cartItems);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const clearCheckoutQuery = () => {
    window.history.replaceState(null, '', `${window.location.pathname}${window.location.hash}`);
  };

  const returnHome = () => {
    clearCheckoutQuery();
    setView({ type: 'home' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handle navigation (clicks on Navbar or Footer links)
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();

    // If we are not home, go home first
    if (view.type !== 'home') {
      clearCheckoutQuery();
      setView({ type: 'home' });
      // Allow state update to render Home before scrolling
      setTimeout(() => scrollToSection(targetId), 0);
    } else {
      scrollToSection(targetId);
    }
  };

  const scrollToSection = (targetId: string) => {
    if (!targetId) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const element = document.getElementById(targetId);
    if (element) {
      // Manual scroll calculation to account for fixed header
      const headerOffset = 85;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });

      try {
        window.history.pushState(null, '', `#${targetId}`);
      } catch (err) {
        // Ignore SecurityError in restricted environments
      }
    }
  };

  const addToCart = (product: Product) => {
    setCartItems((currentItems) => [...currentItems, product]);
    setIsCartOpen(true);
  };

  const removeFromCart = (index: number) => {
    setCartItems((currentItems) => currentItems.filter((_, itemIndex) => itemIndex !== index));
  };

  const isCheckoutFlow = view.type === 'checkout' || view.type === 'confirmation';

  return (
    <div className="min-h-screen bg-[#F5F2EB] font-sans text-[#2C2A26] selection:bg-[#D6D1C7] selection:text-[#2C2A26]">
      {!isCheckoutFlow && (
        <Navbar
          onNavClick={handleNavClick}
          cartCount={cartItems.length}
          onOpenCart={() => setIsCartOpen(true)}
        />
      )}

      <main>
        {view.type === 'home' && (
          <>
            <Hero />
            <ProductGrid onProductClick={(product) => {
              window.scrollTo({ top: 0, behavior: 'smooth' });
              setView({ type: 'product', product });
            }} />
            <About />
            <Journal onArticleClick={(article) => {
              window.scrollTo({ top: 0, behavior: 'smooth' });
              setView({ type: 'journal', article });
            }} />
          </>
        )}

        {view.type === 'product' && (
          <ProductDetail
            product={view.product}
            onBack={() => {
              setView({ type: 'home' });
              setTimeout(() => scrollToSection('products'), 50);
            }}
            onAddToCart={addToCart}
          />
        )}

        {view.type === 'journal' && (
          <JournalDetail
            article={view.article}
            onBack={() => setView({ type: 'home' })}
          />
        )}

        {view.type === 'checkout' && (
          <Checkout
            items={cartItems}
            notice={view.notice}
            onBack={returnHome}
          />
        )}

        {view.type === 'confirmation' && (
          <OrderConfirmation
            sessionId={view.sessionId}
            onPaymentVerified={() => setCartItems([])}
            onContinueShopping={returnHome}
          />
        )}
      </main>

      {!isCheckoutFlow && <Footer onLinkClick={handleNavClick} />}

      {!isCheckoutFlow && <Assistant />}

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onRemoveItem={removeFromCart}
        onCheckout={() => {
          setIsCartOpen(false);
          window.scrollTo({ top: 0, behavior: 'smooth' });
          setView({ type: 'checkout' });
        }}
      />
    </div>
  );
}

export default App;
