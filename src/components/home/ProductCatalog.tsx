import React from 'react';
import { PRODUCT_CATEGORIES } from '../../config/products';
import { formatPKR } from '../../utils/formatters';
import {
  FileText,
  BookMarked,
  BookOpen,
  CreditCard,
  Layers,
  Tag,
  ArrowRight,
  Check,
} from 'lucide-react';

interface ProductCatalogProps {
  onSelectCategory: (categoryId: string) => void;
}

export const ProductCatalog: React.FC<ProductCatalogProps> = ({ onSelectCategory }) => {
  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'FileText':
        return <FileText className="w-6 h-6" />;
      case 'BookMarked':
        return <BookMarked className="w-6 h-6" />;
      case 'BookOpen':
        return <BookOpen className="w-6 h-6" />;
      case 'CreditCard':
        return <CreditCard className="w-6 h-6" />;
      case 'Layers':
        return <Layers className="w-6 h-6" />;
      case 'Tag':
        return <Tag className="w-6 h-6" />;
      default:
        return <FileText className="w-6 h-6" />;
    }
  };

  return (
    <section id="products" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-100/80 px-3 py-1 rounded-full">
            Complete Print Catalog
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-3">
            What Would You Like to Print Today?
          </h2>
          <p className="mt-3 text-base text-slate-600">
            From single-page study notes to hardcover university dissertations and corporate identity packages.
          </p>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PRODUCT_CATEGORIES.map((product) => (
            <div
              key={product.id}
              className="bg-slate-50/70 rounded-3xl border border-slate-200/90 p-6 sm:p-7 hover:border-emerald-500/50 hover:shadow-xl hover:shadow-emerald-900/5 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Header with Icon & Badge */}
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200/80 text-emerald-700 flex items-center justify-center shadow-xs group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                    {getCategoryIcon(product.iconName)}
                  </div>
                  {product.badge && (
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                      {product.badge}
                    </span>
                  )}
                </div>

                <h3 className="text-xl font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                  {product.name}
                </h3>
                <p className="text-xs font-medium text-emerald-800 mt-1">
                  {product.tagline}
                </p>

                <p className="text-xs text-slate-600 mt-3 leading-relaxed">
                  {product.description}
                </p>

                {/* Features list */}
                <div className="mt-5 space-y-2 border-t border-slate-200/60 pt-4">
                  {product.features.map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-slate-700">
                      <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Card Footer */}
              <div className="mt-6 pt-5 border-t border-slate-200/80 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-slate-500 uppercase block font-semibold">Starting From</span>
                  <span className="text-lg font-extrabold text-slate-900">
                    {formatPKR(product.startingPricePkr)}
                    {product.id === 'document-printing' ? <span className="text-xs font-normal text-slate-500"> / page</span> : null}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectCategory(product.id)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl font-bold text-xs text-white bg-slate-900 group-hover:bg-emerald-600 transition-all shadow-sm group-hover:shadow-md"
                >
                  <span>Customize</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
