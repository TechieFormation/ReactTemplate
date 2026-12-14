import React, { useState, useEffect } from 'react';
import { CCTVProduct } from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { TechieFormationModal } from './components/TechieFormationModal';
import { ProductDetailModal } from './components/ProductDetailModal';
import { QuoteRequestModal } from './components/QuoteRequestModal';
import { ProductCompareModal } from './components/ProductCompareModal';

// Pages
import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { ServicesPage } from './pages/ServicesPage';
import { AboutUsPage } from './pages/AboutUsPage';
import { TestimonialsPage } from './pages/TestimonialsPage';
import { InquiryPage } from './pages/InquiryPage';
import { WarrantyPolicyPage } from './pages/WarrantyPolicyPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsPage } from './pages/TermsPage';

export default function App() {
  const [activePage, setActivePage] = useState<string>('home');
  const [selectedProductForDetail, setSelectedProductForDetail] = useState<CCTVProduct | null>(null);
  const [productForInquiry, setProductForInquiry] = useState<CCTVProduct | null>(null);
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState<boolean>(false);
  const [isTechieFormationOpen, setIsTechieFormationOpen] = useState<boolean>(false);
  const [comparedProducts, setComparedProducts] = useState<CCTVProduct[]>([]);
  const [isCompareModalOpen, setIsCompareModalOpen] = useState<boolean>(false);

  // Handle browser back/forward or hash if needed
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '').trim();
      if (hash && ['home', 'about', 'services', 'products', 'testimonials', 'inquiry', 'warranty', 'privacy', 'terms'].includes(hash)) {
        setActivePage(hash);
      }
    };

    if (window.location.hash) {
      handleHashChange();
    }

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handlePageChange = (page: string) => {
    setActivePage(page);
    window.location.hash = page;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectProduct = (product: CCTVProduct) => {
    setSelectedProductForDetail(product);
  };

  const handleInquireProduct = (product: CCTVProduct) => {
    setSelectedProductForDetail(null);
    setProductForInquiry(product);
    setIsQuoteModalOpen(true);
  };

  const handleOpenQuickQuote = () => {
    setProductForInquiry(null);
    setIsQuoteModalOpen(true);
  };

  const handleToggleCompare = (product: CCTVProduct) => {
    if (comparedProducts.some((p) => p.id === product.id)) {
      setComparedProducts(comparedProducts.filter((p) => p.id !== product.id));
    } else {
      if (comparedProducts.length >= 3) {
        alert('You can compare up to 3 CCTV cameras at a time. Please remove one first.');
        return;
      }
      setComparedProducts([...comparedProducts, product]);
    }
  };

  const handleRemoveFromCompare = (productId: string) => {
    setComparedProducts(comparedProducts.filter((p) => p.id !== productId));
  };

  const handleClearCompare = () => {
    setComparedProducts([]);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-slate-950">
      {/* Top Header with navigation & quick action */}
      <Header
        activePage={activePage}
        setActivePage={handlePageChange}
        onOpenQuickQuote={handleOpenQuickQuote}
        onOpenTechieFormation={() => setIsTechieFormationOpen(true)}
        compareCount={comparedProducts.length}
        onOpenCompare={() => setIsCompareModalOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {activePage === 'home' && (
          <HomePage
            onSelectProduct={handleSelectProduct}
            onInquireProduct={handleInquireProduct}
            onOpenQuickQuote={handleOpenQuickQuote}
            onOpenTechieFormation={() => setIsTechieFormationOpen(true)}
            setActivePage={handlePageChange}
            comparedProducts={comparedProducts}
            onToggleCompare={handleToggleCompare}
          />
        )}

        {activePage === 'products' && (
          <ProductsPage
            onSelectProduct={handleSelectProduct}
            onInquireProduct={handleInquireProduct}
            comparedProducts={comparedProducts}
            onToggleCompare={handleToggleCompare}
            onOpenCompare={() => setIsCompareModalOpen(true)}
          />
        )}

        {activePage === 'services' && (
          <ServicesPage
            onOpenQuickQuote={handleOpenQuickQuote}
            onOpenTechieFormation={() => setIsTechieFormationOpen(true)}
          />
        )}

        {activePage === 'about' && (
          <AboutUsPage
            onOpenTechieFormation={() => setIsTechieFormationOpen(true)}
            onOpenQuickQuote={handleOpenQuickQuote}
          />
        )}

        {activePage === 'testimonials' && (
          <TestimonialsPage
            onOpenQuickQuote={handleOpenQuickQuote}
          />
        )}

        {activePage === 'inquiry' && (
          <InquiryPage
            onOpenTechieFormation={() => setIsTechieFormationOpen(true)}
            preselectedProduct={productForInquiry}
          />
        )}

        {activePage === 'warranty' && (
          <WarrantyPolicyPage
            onOpenQuickQuote={handleOpenQuickQuote}
          />
        )}

        {activePage === 'privacy' && (
          <PrivacyPolicyPage />
        )}

        {activePage === 'terms' && (
          <TermsPage />
        )}
      </main>

      {/* Global Footer */}
      <Footer
        setActivePage={handlePageChange}
        onOpenTechieFormation={() => setIsTechieFormationOpen(true)}
        onOpenInquiry={handleOpenQuickQuote}
      />

      {/* Modals */}
      {/* 1. TechieFormation Attribution Modal (Clickable) */}
      {isTechieFormationOpen && (
        <TechieFormationModal
          isOpen={isTechieFormationOpen}
          onClose={() => setIsTechieFormationOpen(false)}
          onOpenInquiry={() => {
            setIsTechieFormationOpen(false);
            handleOpenQuickQuote();
          }}
        />
      )}

      {/* 2. Product Detail Specification Modal */}
      {selectedProductForDetail && (
        <ProductDetailModal
          product={selectedProductForDetail}
          onClose={() => setSelectedProductForDetail(null)}
          onInquire={(product) => handleInquireProduct(product)}
        />
      )}

      {/* 3. Quote Request / Inquiry Modal */}
      {isQuoteModalOpen && (
        <QuoteRequestModal
          isOpen={isQuoteModalOpen}
          onClose={() => setIsQuoteModalOpen(false)}
          preselectedProduct={productForInquiry}
          onOpenTechieFormation={() => setIsTechieFormationOpen(true)}
        />
      )}

      {/* 4. Product Specification Comparison Modal */}
      {isCompareModalOpen && (
        <ProductCompareModal
          isOpen={isCompareModalOpen}
          onClose={() => setIsCompareModalOpen(false)}
          comparedProducts={comparedProducts}
          onRemoveFromCompare={handleRemoveFromCompare}
          onClearCompare={handleClearCompare}
          onInquire={(product) => handleInquireProduct(product)}
        />
      )}
    </div>
  );
}
