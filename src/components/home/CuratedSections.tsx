import React from 'react';
import { ProductCategory } from '../../types';
import { GPRESS_PRODUCTS } from '../../config/products';
import { formatPKR } from '../../utils/formatters';
import {
  FileText,
  GraduationCap,
  BookMarked,
  BookOpen,
  Image,
  Frame,
  Camera,
  Box,
  HeartHandshake,
  CreditCard,
  Tag,
  Layers,
  Gift,
  Shirt,
  Sparkles,
  ArrowRight,
  Check,
  Send,
} from 'lucide-react';

interface CuratedSectionsProps {
  onOpenCalculator: (product?: ProductCategory) => void;
  onRequestQuote: (product: ProductCategory) => void;
}

export const CuratedSections: React.FC<CuratedSectionsProps> = ({
  onOpenCalculator,
  onRequestQuote,
}) => {
  const getProductIcon = (iconName: string) => {
    switch (iconName) {
      case 'FileText': return <FileText className="w-5 h-5" />;
      case 'GraduationCap': return <GraduationCap className="w-5 h-5" />;
      case 'BookMarked': return <BookMarked className="w-5 h-5" />;
      case 'BookOpen': return <BookOpen className="w-5 h-5" />;
      case 'Image': return <Image className="w-5 h-5" />;
      case 'Frame': return <Frame className="w-5 h-5" />;
      case 'Camera': return <Camera className="w-5 h-5" />;
      case 'Box': return <Box className="w-5 h-5" />;
      case 'HeartHandshake': return <HeartHandshake className="w-5 h-5" />;
      case 'CreditCard': return <CreditCard className="w-5 h-5" />;
      case 'Tag': return <Tag className="w-5 h-5" />;
      case 'Layers': return <Layers className="w-5 h-5" />;
      case 'Gift': return <Gift className="w-5 h-5" />;
      case 'Shirt': return <Shirt className="w-5 h-5" />;
      default: return <Sparkles className="w-5 h-5" />;
    }
  };

  const renderProductCard = (product: ProductCategory) => {
    const isInstant = product.pricingMode === 'instant';
    const isQuoteOnly = product.pricingMode === 'quote_only';

    return (
      <div
        key={product.id}
        className="bg-white rounded-3xl border border-sage-200/90 p-6 flex flex-col justify-between hover:shadow-float hover:border-sage-400 transition-all duration-300 group"
      >
        <div>
          {/* Card Top: Fulfillment & Pricing badges */}
          <div className="flex items-center justify-between gap-2 mb-4">
            <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-ivory-200 text-charcoal-700 capitalize">
              {product.fulfillmentCategory.replace('_', ' ')} Craft
            </span>

            {product.badge && (
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-peach-100 text-peach-800">
                {product.badge}
              </span>
            )}
          </div>

          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-2xl bg-sage-50 text-sage-800 flex items-center justify-center shrink-0 border border-sage-200 group-hover:bg-sage-700 group-hover:text-white transition-colors">
              {getProductIcon(product.iconName)}
            </div>
            <div>
              <h4 className="text-base font-serif font-bold text-charcoal-900 group-hover:text-sage-800 transition-colors">
                {product.name}
              </h4>
              <p className="text-xs text-charcoal-500 mt-0.5 font-medium">
                {product.tagline}
              </p>
            </div>
          </div>

          <p className="text-xs text-charcoal-600 mt-3 leading-relaxed">
            {product.description}
          </p>

          {/* Features */}
          <div className="mt-4 space-y-1.5 border-t border-sage-100 pt-3">
            {product.features.slice(0, 3).map((feat, idx) => (
              <div key={idx} className="flex items-center gap-2 text-[11px] text-charcoal-700">
                <Check className="w-3 h-3 text-sage-600 shrink-0" />
                <span>{feat}</span>
              </div>
            ))}
          </div>

          {/* Honest production note */}
          {product.productionNote && (
            <p className="text-[10px] text-charcoal-400 italic mt-3">
              ℹ️ {product.productionNote}
            </p>
          )}
        </div>

        {/* Card Footer: Price & Action CTA */}
        <div className="mt-5 pt-4 border-t border-sage-100 flex items-center justify-between">
          <div>
            {product.startingPricePkr ? (
              <div>
                <span className="text-[10px] text-charcoal-400 block uppercase font-medium">
                  {product.pricingMode === 'starting_from' ? 'Starting From' : 'Standard Rate'}
                </span>
                <span className="text-sm sm:text-base font-serif font-bold text-charcoal-900">
                  {formatPKR(product.startingPricePkr)}
                  {product.id === 'pdf-printing' || product.id === 'academic-notes' ? (
                    <span className="text-[11px] font-sans font-normal text-charcoal-500"> / pg</span>
                  ) : null}
                </span>
              </div>
            ) : (
              <div>
                <span className="text-[10px] text-charcoal-400 block uppercase font-medium">Pricing</span>
                <span className="text-xs font-semibold text-sage-800">Custom Consultation</span>
              </div>
            )}
          </div>

          <div>
            {isInstant ? (
              <button
                type="button"
                onClick={() => onOpenCalculator(product)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-white bg-sage-700 hover:bg-sage-800 shadow-xs transition-all"
              >
                <span>Calculate Price</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            ) : isQuoteOnly ? (
              <button
                type="button"
                onClick={() => onRequestQuote(product)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-charcoal-800 bg-peach-100 hover:bg-peach-200 border border-peach-300 transition-all"
              >
                <Send className="w-3 h-3 text-peach-700" />
                <span>Request Quote</span>
              </button>
            ) : (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => onRequestQuote(product)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-charcoal-800 bg-ivory-200 hover:bg-ivory-300 border border-sage-300 transition-all"
                >
                  <span>Inquire / Quote</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  // Sections filtered by inspiration category
  const studentProducts = GPRESS_PRODUCTS.filter((p) => p.inspirationSection === 'students');
  const journalProducts = GPRESS_PRODUCTS.filter((p) => p.inspirationSection === 'journals');
  const wallArtProducts = GPRESS_PRODUCTS.filter((p) => p.inspirationSection === 'wall_art');
  const giftProducts = GPRESS_PRODUCTS.filter((p) => p.inspirationSection === 'gifts');
  const businessProducts = GPRESS_PRODUCTS.filter((p) => p.inspirationSection === 'business');

  return (
    <div className="space-y-20 py-8">
      {/* 1. Popular With Students */}
      <section id="students" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border-b border-sage-200 pb-4 mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-sage-800 bg-sage-100 px-3 py-1 rounded-full">
              Academic Collection
            </span>
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-charcoal-900 mt-2">
              Popular With Students
            </h3>
            <p className="text-xs sm:text-sm text-charcoal-600 mt-1 max-w-xl">
              Study notes, lecture handouts, past exam booklets, and thesis dissertations bound on high-brightness 80 GSM paper with protective covers.
            </p>
          </div>
          <button
            onClick={() => onOpenCalculator()}
            className="text-xs font-bold text-sage-800 hover:text-sage-900 underline flex items-center gap-1"
          >
            Open Document Calculator →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {studentProducts.map(renderProductCard)}
        </div>
      </section>

      {/* 2. Personalized Journals and Books */}
      <section id="journals" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-ivory-100/70 py-12 px-6 rounded-3xl border border-sage-200/80">
        <div className="border-b border-sage-200 pb-4 mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-lavender-800 bg-lavender-100 px-3 py-1 rounded-full">
              Literary & Stationery
            </span>
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-charcoal-900 mt-2">
              Personalized Journals & Custom Books
            </h3>
            <p className="text-xs sm:text-sm text-charcoal-600 mt-1 max-w-xl">
              From personal reflection journals with your name embossed on the cover to short-run poetry chapbooks and printed manuscripts.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {journalProducts.map(renderProductCard)}
        </div>
      </section>

      {/* 3. Wall Art and Home Décor */}
      <section id="wall-art" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border-b border-sage-200 pb-4 mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-peach-800 bg-peach-100 px-3 py-1 rounded-full">
              Interior & Expression
            </span>
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-charcoal-900 mt-2">
              Wall Art & Home Décor
            </h3>
            <p className="text-xs sm:text-sm text-charcoal-600 mt-1 max-w-xl">
              Elevate your workspace, dorm, or living space with archival art prints, real wood framed poetry, and dimensional layered artwork.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {wallArtProducts.map(renderProductCard)}
        </div>
      </section>

      {/* 4. Personalized Gifts */}
      <section id="gifts" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-lavender-50/50 py-12 px-6 rounded-3xl border border-lavender-200/80">
        <div className="border-b border-lavender-200 pb-4 mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-lavender-800 bg-lavender-100 px-3 py-1 rounded-full">
              Thoughtful Keepsakes
            </span>
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-charcoal-900 mt-2">
              Personalized Gifts & Cards
            </h3>
            <p className="text-xs sm:text-sm text-charcoal-600 mt-1 max-w-xl">
              Hand-packed gift bundles, custom greeting cards for meaningful milestones, and photo print packs designed to cherish memories.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {giftProducts.map(renderProductCard)}
        </div>
      </section>

      {/* 5. Small Business Printing */}
      <section id="business" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border-b border-sage-200 pb-4 mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-sage-800 bg-sage-100 px-3 py-1 rounded-full">
              Commercial & Creative Brands
            </span>
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-charcoal-900 mt-2">
              Small Business Printing & Packaging
            </h3>
            <p className="text-xs sm:text-sm text-charcoal-600 mt-1 max-w-xl">
              Give your ecommerce orders or creative agency a polished, memorable unboxing experience with textured cards and waterproof vinyl stickers.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {businessProducts.map(renderProductCard)}
        </div>
      </section>
    </div>
  );
};
