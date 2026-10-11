import React, { useState } from 'react';
import { CustomerOrderData, PrintJobConfig, PriceBreakdown, PdfFileInfo } from '../../types';
import { CityDeliveryInfo, PAKISTAN_CITIES } from '../../config/cities';
import { formatPKR } from '../../utils/formatters';
import { buildWhatsAppLinkFromOrder } from '../../utils/whatsapp';
import confetti from 'canvas-confetti';
import {
  X,
  CheckCircle2,
  User,
  MapPin,
  CreditCard,
  MessageCircle,
} from 'lucide-react';

interface CustomerCheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  pdfInfo: PdfFileInfo | null;
  config: PrintJobConfig;
  pricing: PriceBreakdown;
  selectedCity: CityDeliveryInfo;
  onOrderPlaced: (order: CustomerOrderData) => void;
}

export const CustomerCheckoutModal: React.FC<CustomerCheckoutModalProps> = ({
  isOpen,
  onClose,
  pdfInfo,
  config,
  pricing,
  selectedCity,
  onOrderPlaced,
}) => {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState(selectedCity.name);
  const [specialInstructions, setSpecialInstructions] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'bank_transfer' | 'easypaisa_jazzcash'>('cod');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [placedOrder, setPlacedOrder] = useState<CustomerOrderData | null>(null);

  if (!isOpen) return null;

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!fullName.trim()) errs.fullName = 'Please enter your full name';
    
    const cleanedPhone = phone.replace(/\D/g, '');
    if (!cleanedPhone || cleanedPhone.length < 10) {
      errs.phone = 'Please enter a valid Pakistani mobile number (e.g. 0300 1234567)';
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errs.email = 'Please enter a valid email address';
    }

    if (!address.trim() || address.length < 5) {
      errs.address = 'Please enter complete delivery address with house/street number';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    const generatedId = `POS-${Math.floor(100000 + Math.random() * 900000)}`;

    const newOrder: CustomerOrderData = {
      orderId: generatedId,
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim() || 'guest@printos.pk',
      city,
      deliveryAddress: address.trim(),
      specialInstructions: specialInstructions.trim() || undefined,
      paymentMethod,
      createdAt: new Date().toISOString(),
      pdfInfo: pdfInfo || {
        name: 'Custom Document',
        pageCount: pricing.totalPages,
        size: 0,
      },
      config,
      pricing,
      status: 'pending',
    };

    // Save to local storage for persistence
    try {
      const existing = JSON.parse(localStorage.getItem('printos_orders') || '[]');
      existing.unshift(newOrder);
      localStorage.setItem('printos_orders', JSON.stringify(existing));
    } catch (e) {
      console.warn('Could not save to localStorage', e);
    }

    // Trigger celebration confetti
    try {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 },
      });
    } catch {
      // ignore in test environments
    }

    setTimeout(() => {
      setIsSubmitting(false);
      setPlacedOrder(newOrder);
      onOrderPlaced(newOrder);
    }, 400);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-8 animate-in fade-in zoom-in-95 duration-200">
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-emerald-800 to-teal-900 text-white p-6 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider bg-emerald-700/60 text-emerald-200 px-2 py-0.5 rounded">
              Secure Checkout
            </span>
            <h3 className="text-xl font-bold mt-1">Complete Your Printing Order</h3>
            <p className="text-xs text-emerald-200/90 mt-0.5">
              Cash on delivery available across all Pakistani cities
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content: Form or Success */}
        {!placedOrder ? (
          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6">
            {/* Quick Summary Pill */}
            <div className="bg-slate-50 border border-slate-200/90 rounded-2xl p-4 flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-500">Order Total ({config.copies} {config.copies > 1 ? 'copies' : 'copy'}):</p>
                <p className="text-xl font-extrabold text-slate-900">{formatPKR(pricing.grandTotal)}</p>
              </div>
              <div className="text-right text-xs">
                <span className="font-semibold text-slate-800">{pricing.totalPages} Pages</span>
                <p className="text-emerald-700 font-medium">
                  {pricing.deliveryFee === 0 ? 'Free Shipping' : `Shipping ${formatPKR(pricing.deliveryFee)}`}
                </p>
              </div>
            </div>

            {/* Customer Contact Details */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2">
                <User className="w-4 h-4 text-emerald-600" />
                Customer Contact Information
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Full Name */}
                <div>
                  <label className="text-xs font-medium text-slate-700 block mb-1">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="e.g. Ali Ahmed"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className={`w-full text-xs py-2.5 px-3 rounded-xl border ${
                        errors.fullName ? 'border-red-400 bg-red-50/50' : 'border-slate-300 bg-white'
                      } focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600`}
                    />
                  </div>
                  {errors.fullName && <p className="text-[11px] text-red-600 mt-1">{errors.fullName}</p>}
                </div>

                {/* WhatsApp Phone */}
                <div>
                  <label className="text-xs font-medium text-slate-700 block mb-1">
                    WhatsApp / Mobile Number <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="tel"
                      placeholder="0300 1234567"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className={`w-full text-xs py-2.5 px-3 rounded-xl border ${
                        errors.phone ? 'border-red-400 bg-red-50/50' : 'border-slate-300 bg-white'
                      } focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600`}
                    />
                  </div>
                  {errors.phone && <p className="text-[11px] text-red-600 mt-1">{errors.phone}</p>}
                </div>

                {/* Email Address */}
                <div className="sm:col-span-2">
                  <label className="text-xs font-medium text-slate-700 block mb-1">
                    Email Address (for computerized PDF invoice)
                  </label>
                  <input
                    type="email"
                    placeholder="name@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={`w-full text-xs py-2.5 px-3 rounded-xl border ${
                      errors.email ? 'border-red-400 bg-red-50/50' : 'border-slate-300 bg-white'
                    } focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600`}
                  />
                  {errors.email && <p className="text-[11px] text-red-600 mt-1">{errors.email}</p>}
                </div>
              </div>
            </div>

            {/* Delivery Destination */}
            <div className="space-y-4 pt-2 border-t border-slate-100">
              <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2">
                <MapPin className="w-4 h-4 text-emerald-600" />
                Shipping Destination (Pakistan)
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-slate-700 block mb-1">City</label>
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full text-xs py-2.5 px-3 rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600"
                  >
                    {PAKISTAN_CITIES.map((c) => (
                      <option key={c.name} value={c.name}>
                        {c.name} ({c.province})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="text-xs font-medium text-slate-700 block mb-1">
                    Complete Street Address <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    rows={2}
                    placeholder="House / Office #, Street, Block, Phase / Sector, Landmark"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className={`w-full text-xs p-3 rounded-xl border ${
                      errors.address ? 'border-red-400 bg-red-50/50' : 'border-slate-300 bg-white'
                    } focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600`}
                  />
                  {errors.address && <p className="text-[11px] text-red-600 mt-1">{errors.address}</p>}
                </div>

                <div className="sm:col-span-2">
                  <label className="text-xs font-medium text-slate-700 block mb-1">
                    Special Notes or Printing Instructions (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Please put transparent sheet on front, call before delivery"
                    value={specialInstructions}
                    onChange={(e) => setSpecialInstructions(e.target.value)}
                    className="w-full text-xs py-2 px-3 rounded-xl border border-slate-300 bg-white focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Payment Options */}
            <div className="space-y-3 pt-2 border-t border-slate-100">
              <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-emerald-600" />
                Select Payment Method
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('cod')}
                  className={`p-3 rounded-2xl border text-left transition-all ${
                    paymentMethod === 'cod'
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-950 font-bold ring-2 ring-emerald-500/30'
                      : 'border-slate-200 bg-white text-slate-700'
                  }`}
                >
                  <span className="text-xs font-bold block">Cash on Delivery</span>
                  <span className="text-[10px] text-slate-500 mt-1 block">Pay courier at your doorstep</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('bank_transfer')}
                  className={`p-3 rounded-2xl border text-left transition-all ${
                    paymentMethod === 'bank_transfer'
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-950 font-bold ring-2 ring-emerald-500/30'
                      : 'border-slate-200 bg-white text-slate-700'
                  }`}
                >
                  <span className="text-xs font-bold block">Raast / Bank Transfer</span>
                  <span className="text-[10px] text-slate-500 mt-1 block">Meezan, HBL, Allied IBFT</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('easypaisa_jazzcash')}
                  className={`p-3 rounded-2xl border text-left transition-all ${
                    paymentMethod === 'easypaisa_jazzcash'
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-950 font-bold ring-2 ring-emerald-500/30'
                      : 'border-slate-200 bg-white text-slate-700'
                  }`}
                >
                  <span className="text-xs font-bold block">EasyPaisa / JazzCash</span>
                  <span className="text-[10px] text-slate-500 mt-1 block">Instant mobile wallet</span>
                </button>
              </div>
            </div>

            {/* Submit Action */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 px-6 rounded-2xl font-bold text-white bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-700 hover:to-teal-800 shadow-lg shadow-emerald-700/25 active:scale-[0.99] transition-all flex items-center justify-center gap-2 text-sm disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span>Generating Order...</span>
                ) : (
                  <>
                    <CheckCircle2 className="w-5 h-5" />
                    <span>Confirm Order ({formatPKR(pricing.grandTotal)})</span>
                  </>
                )}
              </button>
            </div>
          </form>
        ) : (
          /* Order Success Confirmation View */
          <div className="p-6 sm:p-8 space-y-6 text-center">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div>
              <span className="text-xs font-bold text-emerald-700 uppercase tracking-widest">
                Order Received Successfully!
              </span>
              <h3 className="text-2xl font-extrabold text-slate-900 mt-1">
                Order #{placedOrder.orderId}
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Assalam-o-Alaikum {placedOrder.fullName}, thank you for choosing PrintOS Pakistan.
              </p>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-left text-xs space-y-2 max-w-md mx-auto">
              <div className="flex justify-between">
                <span className="text-slate-500">Document:</span>
                <span className="font-semibold text-slate-900">{placedOrder.pdfInfo?.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Pages & Copies:</span>
                <span className="font-semibold text-slate-900">
                  {placedOrder.pricing.totalPages} pages × {placedOrder.config.copies} copies
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Destination:</span>
                <span className="font-semibold text-slate-900">{placedOrder.city}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Total Payable:</span>
                <span className="font-extrabold text-emerald-700 text-sm">
                  {formatPKR(placedOrder.pricing.grandTotal)}
                </span>
              </div>
            </div>

            <div className="p-4 bg-emerald-50/70 border border-emerald-200 rounded-2xl max-w-md mx-auto text-xs text-emerald-900 text-left">
              <p className="font-semibold flex items-center gap-1.5">
                <MessageCircle className="w-4 h-4 text-emerald-700 shrink-0" />
                Next Step: Confirm on WhatsApp
              </p>
              <p className="text-[11px] text-emerald-800 mt-1">
                Share your order directly to our WhatsApp support team to prioritize queue processing and verify your print proof.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto">
              <a
                href={buildWhatsAppLinkFromOrder(placedOrder)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3 px-4 rounded-xl font-bold text-white bg-emerald-600 hover:bg-emerald-700 shadow-md flex items-center justify-center gap-2 text-xs"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Confirm on WhatsApp</span>
              </a>

              <button
                onClick={onClose}
                className="py-3 px-4 rounded-xl font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 text-xs"
              >
                Close & Return
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
