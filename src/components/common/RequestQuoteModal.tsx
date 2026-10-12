import React, { useState } from 'react';
import { X, Send, Sparkles, CheckCircle2 } from 'lucide-react';
import { ProductCategory, CustomQuoteRequest } from '../../types';
import { buildWhatsAppCustomQuoteLink } from '../../utils/whatsapp';

interface RequestQuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: ProductCategory | null;
}

export const RequestQuoteModal: React.FC<RequestQuoteModalProps> = ({
  isOpen,
  onClose,
  product,
}) => {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [quantity, setQuantity] = useState('10 units');
  const [specs, setSpecs] = useState('');
  const [description, setDescription] = useState('');
  const [budget, setBudget] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [quoteData, setQuoteData] = useState<CustomQuoteRequest | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !phone) return;

    const newQuote: CustomQuoteRequest = {
      id: `REQ-${Math.floor(1000 + Math.random() * 9000)}`,
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      productType: product?.name || 'Custom Creative Request',
      quantity: quantity.trim(),
      dimensionsOrSpecs: specs.trim() || undefined,
      description: description.trim() || 'Custom bespoke printing inquiry',
      createdAt: new Date().toISOString(),
      status: 'new',
      budgetPkr: budget.trim() || undefined,
    };

    // Save to local storage for admin dashboard tracking
    try {
      const existing = JSON.parse(localStorage.getItem('gpress_custom_quotes') || '[]');
      existing.unshift(newQuote);
      localStorage.setItem('gpress_custom_quotes', JSON.stringify(existing));
    } catch {
      // fallback
    }

    setQuoteData(newQuote);
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-charcoal-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="relative w-full max-w-lg bg-ivory-50 rounded-3xl shadow-float border border-sage-200 overflow-hidden my-8 animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="bg-gradient-to-r from-sage-800 to-charcoal-900 text-white p-6 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider bg-sage-700/60 text-sage-200 px-2 py-0.5 rounded">
              Creative Studio Consultation
            </span>
            <h3 className="text-xl font-serif font-bold mt-1 text-ivory-50">
              {product ? `Request Quote for ${product.name}` : 'Custom Project Inquiry'}
            </h3>
            <p className="text-xs text-sage-200 mt-0.5">
              Tell us what you want to create; we'll calculate feasible options and material proofs.
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form or Confirmation */}
        {!submitted ? (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            {product && (
              <div className="p-3 bg-sage-100/70 rounded-2xl text-xs border border-sage-200/80">
                <span className="font-bold text-sage-900">Fulfillment Mode: </span>
                <span className="text-sage-700 capitalize">
                  {product.fulfillmentCategory.replace('_', ' ')}
                </span>
                {product.productionNote && (
                  <p className="text-[11px] text-sage-600 mt-1">
                    {product.productionNote}
                  </p>
                )}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-charcoal-700 block mb-1">
                  Your Name <span className="text-peach-600">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Fatima Ali"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full text-xs py-2.5 px-3 rounded-xl border border-sage-200 bg-white focus:outline-none focus:ring-2 focus:ring-sage-500/30"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-charcoal-700 block mb-1">
                  WhatsApp Number <span className="text-peach-600">*</span>
                </label>
                <input
                  type="tel"
                  required
                  placeholder="0300 1234567"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full text-xs py-2.5 px-3 rounded-xl border border-sage-200 bg-white focus:outline-none focus:ring-2 focus:ring-sage-500/30"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-charcoal-700 block mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="name@domain.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full text-xs py-2.5 px-3 rounded-xl border border-sage-200 bg-white focus:outline-none focus:ring-2 focus:ring-sage-500/30"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-charcoal-700 block mb-1">
                  Estimated Quantity
                </label>
                <input
                  type="text"
                  placeholder="e.g. 25 copies, 50 sets"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  className="w-full text-xs py-2.5 px-3 rounded-xl border border-sage-200 bg-white focus:outline-none focus:ring-2 focus:ring-sage-500/30"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-charcoal-700 block mb-1">
                  Target Dimensions or Paper
                </label>
                <input
                  type="text"
                  placeholder="e.g. A5 hardbound, textured cream"
                  value={specs}
                  onChange={(e) => setSpecs(e.target.value)}
                  className="w-full text-xs py-2.5 px-3 rounded-xl border border-sage-200 bg-white focus:outline-none focus:ring-2 focus:ring-sage-500/30"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-charcoal-700 block mb-1">
                  Estimated Target Budget (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. PKR 5,000"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="w-full text-xs py-2.5 px-3 rounded-xl border border-sage-200 bg-white focus:outline-none focus:ring-2 focus:ring-sage-500/30"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-charcoal-700 block mb-1">
                Project Details or Vision
              </label>
              <textarea
                rows={3}
                placeholder="Describe your design, deadline, paper preferences, or specific aesthetic requirements..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full text-xs p-3 rounded-xl border border-sage-200 bg-white focus:outline-none focus:ring-2 focus:ring-sage-500/30"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-3 px-4 rounded-xl font-bold text-xs text-white bg-gradient-to-r from-sage-700 to-charcoal-900 hover:from-sage-800 hover:to-charcoal-950 shadow-md transition-all flex items-center justify-center gap-2"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Submit Creative Inquiry</span>
              </button>
            </div>
          </form>
        ) : (
          <div className="p-6 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-sage-100 text-sage-700 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-lg font-serif font-bold text-charcoal-900">
                Inquiry Received #{quoteData?.id}
              </h4>
              <p className="text-xs text-charcoal-600 mt-1 max-w-sm mx-auto">
                Thank you, {quoteData?.fullName}. Your request for <strong>{quoteData?.productType}</strong> has been saved.
              </p>
            </div>

            <div className="p-3 bg-peach-50 border border-peach-200 rounded-xl text-xs text-peach-900 text-left">
              <p className="font-semibold flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-peach-600" />
                Fast Track: Connect via WhatsApp
              </p>
              <p className="text-[11px] text-peach-800 mt-0.5">
                Open WhatsApp with pre-filled details to discuss material samples with our creative consultant.
              </p>
            </div>

            {quoteData && (
              <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
                <a
                  href={buildWhatsAppCustomQuoteLink(quoteData)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2.5 px-4 rounded-xl font-bold text-xs text-white bg-sage-700 hover:bg-sage-800 flex items-center justify-center gap-2 shadow-sm"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send to Studio WhatsApp</span>
                </a>
                <button
                  onClick={onClose}
                  className="py-2.5 px-4 rounded-xl font-semibold text-xs text-charcoal-700 bg-ivory-200 hover:bg-ivory-300"
                >
                  Close
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
