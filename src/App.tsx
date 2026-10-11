import React from 'react';
import { Navbar } from './components/layout/Navbar';
import { Hero } from './components/home/Hero';
import { PrintCalculatorSection } from './components/print-calculator/PrintCalculatorSection';
import { ProductCatalog } from './components/home/ProductCatalog';
import { ThesisSection } from './components/home/ThesisSection';
import { HowItWorks } from './components/home/HowItWorks';
import { CustomerReviews } from './components/home/CustomerReviews';
import { FAQ } from './components/home/FAQ';
import { Footer } from './components/layout/Footer';
import { WhatsAppFloatingButton } from './components/layout/WhatsAppButton';

export const App: React.FC = () => {
  const scrollToCalculator = () => {
    const el = document.getElementById('calculator');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectCategory = (categoryId: string) => {
    if (categoryId === 'thesis-hardcover') {
      const el = document.getElementById('thesis');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    scrollToCalculator();
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800 antialiased selection:bg-emerald-600 selection:text-white">
      {/* Top Navbar */}
      <Navbar onOpenCalculator={scrollToCalculator} />

      {/* Main Content */}
      <main className="flex-1">
        {/* Hero Banner */}
        <Hero onStartCalculator={scrollToCalculator} />

        {/* Live Interactive Print Studio / Calculator */}
        <PrintCalculatorSection />

        {/* Complete Product Catalog */}
        <ProductCatalog onSelectCategory={handleSelectCategory} />

        {/* HEC Compliant Thesis Hardcover Showcase */}
        <ThesisSection onStartThesisOrder={scrollToCalculator} />

        {/* 4-Step Process */}
        <HowItWorks />

        {/* Real Customer Reviews from Pakistani Universities & Companies */}
        <CustomerReviews />

        {/* FAQ Accordion */}
        <FAQ />
      </main>

      {/* Footer */}
      <Footer />

      {/* Persistent Floating WhatsApp CTA */}
      <WhatsAppFloatingButton />
    </div>
  );
};

export default App;
