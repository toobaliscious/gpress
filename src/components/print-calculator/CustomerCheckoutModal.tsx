import React, { useState } from 'react';
import { CustomerOrderData, PrintJobConfig, PriceBreakdown, PdfFileInfo, PaymentMethod } from '../../types';
import { CityDeliveryInfo, PAKISTAN_CITIES } from '../../config/cities';
import { formatPKR } from '../../utils/formatters';
import { buildWhatsAppLinkFromOrder } from '../../utils/whatsapp';
import { OrderService } from '../../services/orderService';
import { openPrintableDocument } from '../../utils/invoiceGenerator';
import { GPRESS_BRAND } from '../../config/brand';
import confetti from 'canvas-confetti';
import {
  X,
  CheckCircle2,
  User,
  MapPin,
  CreditCard,
  MessageCircle,
  FileText,
  ShieldCheck,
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
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('easypaisa');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [placedOrder, setPlacedOrder] = useState<CustomerOrderData | null>(null);

  if (!isOpen) return null;

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!fullName.trim()) errs.fullName = 'Please enter your name';
    
    const cleanedPhone = phone.replace(/\D/g, '');
    if (!cleanedPhone || cleanedPhone.length < 10) {
      errs.phone = 'Please enter a valid Pakistani mobile number (e.g. 0300 1234567)';
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errs.email = 'Please enter a valid email address';
    }

    if (!address.trim() || address.length < 5) {
      errs.address = 'Please enter complete street or campus address';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    try {
      const newOrder = await OrderService.createOrder({
        fullName,
        phone,
        email,
        city,
        deliveryAddress: address,
        specialInstructions,
        paymentMethod,
        config,
        clientGrandTotal: pricing.grandTotal,
        pdfInfo: pdfInfo ? {
          ...pdfInfo,
          storagePath: `orders/pending/${Date.now()}_${pdfInfo.name.replace(/[^a-zA-Z0-9.-]/g, '_')}`,
        } : {
          name: 'Custom Document',
          pageCount: pricing.totalPages,
          size: 0,
        },
      });

      try {
        confetti({
          particleCount: 80,
          spread: 60,
          origin: { y: 0.6 },
        });
      } catch {
        // ignore in tests
      }

      setPlacedOrder(newOrder);
      onOrderPlaced(newOrder);
    } catch (err) {
      console.error('Failed to create order:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-charcoal-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="relative w-full max-w-2xl bg-ivory-50 rounded-3xl shadow-float border border-sage-200 overflow-hidden my-8 animate-in fade-in zoom-in-95 duration-200">
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-sage-800 via-charcoal-900 to-charcoal-950 text-white p-6 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider bg-sage-700/60 text-sage-200 px-2 py-0.5 rounded">
              {GPRESS_BRAND.fullName} • Checkout
            </span>
            <h3 className="text-xl font-serif font-bold mt-1 text-ivory-50">
              Confirm Your Printing Order
            </h3>
            <p className="text-xs text-sage-200 mt-0.5">
              Secure manual payment recording & confidential document handling
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Content: Form or Success */}
        {!placedOrder ? (
          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6">
            {/* Quick Summary Pill */}
            <div className="bg-white border border-sage-200/90 rounded-2xl p-4 flex items-center justify-between shadow-xs">
              <div>
                <p className="text-xs text-charcoal-500">Order Total ({config.copies} {config.copies > 1 ? 'copies' : 'copy'}):</p>
                <p className="text-2xl font-serif font-bold text-charcoal-900">{formatPKR(pricing.grandTotal)}</p>
              </div>
              <div className="text-right text-xs">
                <span className="font-semibold text-charcoal-800">{pricing.totalPages} Total Pages</span>
                <p className="text-sage-700 font-medium">
                  {pricing.deliveryFee === 0 ? 'Free Shipping Qualified' : `Delivery ${formatPKR(pricing.deliveryFee)}`}
                </p>
              </div>
            </div>

            {/* Customer Information */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold text-charcoal-800 uppercase tracking-wider flex items-center gap-2">
                <User className="w-4 h-4 text-sage-700" />
                Customer Contact Details
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-charcoal-700 block mb-1">
                    Full Name <span className="text-peach-600">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Ayesha Khan"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className={`w-full text-xs py-2.5 px-3 rounded-xl border ${
                      errors.fullName ? 'border-red-400 bg-red-50/50' : 'border-sage-200 bg-white'
                    } focus:outline-none focus:ring-2 focus:ring-sage-500/20`}
                  />
                  {errors.fullName && <p className="text-[11px] text-red-600 mt-1">{errors.fullName}</p>}
                </div>

                <div>
                  <label className="text-xs font-semibold text-charcoal-700 block mb-1">
                    WhatsApp / Phone Number <span className="text-peach-600">*</span>
                  </label>
                  <input
                    type="tel"
                    placeholder="0300 1234567"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className={`w-full text-xs py-2.5 px-3 rounded-xl border ${
                      errors.phone ? 'border-red-400 bg-red-50/50' : 'border-sage-200 bg-white'
                    } focus:outline-none focus:ring-2 focus:ring-sage-500/20`}
                  />
                  {errors.phone && <p className="text-[11px] text-red-600 mt-1">{errors.phone}</p>}
                </div>

                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-charcoal-700 block mb-1">
                    Email Address (for computerized PDF invoice)
                  </label>
                  <input
                    type="email"
                    placeholder="name@university.edu.pk"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={`w-full text-xs py-2.5 px-3 rounded-xl border ${
                      errors.email ? 'border-red-400 bg-red-50/50' : 'border-sage-200 bg-white'
                    } focus:outline-none focus:ring-2 focus:ring-sage-500/20`}
                  />
                  {errors.email && <p className="text-[11px] text-red-600 mt-1">{errors.email}</p>}
                </div>
              </div>
            </div>

            {/* Delivery Destination */}
            <div className="space-y-4 pt-2 border-t border-sage-200/60">
              <h4 className="text-xs font-bold text-charcoal-800 uppercase tracking-wider flex items-center gap-2">
                <MapPin className="w-4 h-4 text-sage-700" />
                Delivery Destination (Pakistan)
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-charcoal-700 block mb-1">City</label>
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full text-xs py-2.5 px-3 rounded-xl border border-sage-200 bg-white focus:outline-none focus:ring-2 focus:ring-sage-500/20"
                  >
                    {PAKISTAN_CITIES.map((c) => (
                      <option key={c.name} value={c.name}>
                        {c.name} ({c.province})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-charcoal-700 block mb-1">
                    Complete Street / Campus Address <span className="text-peach-600">*</span>
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Hostel / Office / House #, Street, Sector, Landmark"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className={`w-full text-xs p-3 rounded-xl border ${
                      errors.address ? 'border-red-400 bg-red-50/50' : 'border-sage-200 bg-white'
                    } focus:outline-none focus:ring-2 focus:ring-sage-500/20`}
                  />
                  {errors.address && <p className="text-[11px] text-red-600 mt-1">{errors.address}</p>}
                </div>

                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-charcoal-700 block mb-1">
                    Special Printing Instructions (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Leave margin for binder clip, frosted front cover"
                    value={specialInstructions}
                    onChange={(e) => setSpecialInstructions(e.target.value)}
                    className="w-full text-xs py-2 px-3 rounded-xl border border-sage-200 bg-white focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Manual Payment Method Selection */}
            <div className="space-y-3 pt-2 border-t border-sage-200/60">
              <h4 className="text-xs font-bold text-charcoal-800 uppercase tracking-wider flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-sage-700" />
                Payment Method (Manual Verification)
              </h4>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('easypaisa')}
                  className={`p-3 rounded-2xl border text-left transition-all ${
                    paymentMethod === 'easypaisa'
                      ? 'border-sage-700 bg-sage-50 text-charcoal-900 font-bold ring-2 ring-sage-500/30'
                      : 'border-sage-200 bg-white text-charcoal-700'
                  }`}
                >
                  <span className="text-xs font-bold block">Easypaisa</span>
                  <span className="text-[10px] text-charcoal-500 mt-0.5 block">Mobile Wallet</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('jazzcash')}
                  className={`p-3 rounded-2xl border text-left transition-all ${
                    paymentMethod === 'jazzcash'
                      ? 'border-sage-700 bg-sage-50 text-charcoal-900 font-bold ring-2 ring-sage-500/30'
                      : 'border-sage-200 bg-white text-charcoal-700'
                  }`}
                >
                  <span className="text-xs font-bold block">JazzCash</span>
                  <span className="text-[10px] text-charcoal-500 mt-0.5 block">Mobile Wallet</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('bank_transfer')}
                  className={`p-3 rounded-2xl border text-left transition-all ${
                    paymentMethod === 'bank_transfer'
                      ? 'border-sage-700 bg-sage-50 text-charcoal-900 font-bold ring-2 ring-sage-500/30'
                      : 'border-sage-200 bg-white text-charcoal-700'
                  }`}
                >
                  <span className="text-xs font-bold block">Bank Transfer</span>
                  <span className="text-[10px] text-charcoal-500 mt-0.5 block">IBFT / Raast</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('cash')}
                  className={`p-3 rounded-2xl border text-left transition-all ${
                    paymentMethod === 'cash'
                      ? 'border-sage-700 bg-sage-50 text-charcoal-900 font-bold ring-2 ring-sage-500/30'
                      : 'border-sage-200 bg-white text-charcoal-700'
                  }`}
                >
                  <span className="text-xs font-bold block">Cash Pickup</span>
                  <span className="text-[10px] text-charcoal-500 mt-0.5 block">Local Studio</span>
                </button>
              </div>

              <p className="text-[11px] text-charcoal-500">
                ℹ️ Note: Payment proof is submitted after order placement and verified by a studio manager before issuing an official paid receipt.
              </p>
            </div>

            {/* Submit Action */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 px-6 rounded-2xl font-bold text-white bg-gradient-to-r from-sage-700 via-charcoal-800 to-charcoal-950 hover:from-sage-800 hover:to-black shadow-soft hover:shadow-float active:scale-[0.99] transition-all flex items-center justify-center gap-2 text-xs tracking-wide disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span>Generating Order & Invoice...</span>
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-peach-300" />
                    <span>Place Order ({formatPKR(pricing.grandTotal)})</span>
                  </>
                )}
              </button>
            </div>
          </form>
        ) : (
          /* Order Placed Confirmation Screen */
          <div className="p-6 sm:p-8 space-y-6 text-center">
            <div className="w-14 h-14 rounded-full bg-sage-100 text-sage-700 flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div>
              <span className="text-xs font-serif font-bold text-sage-800 uppercase tracking-widest">
                Order Received • Payment Pending Review
              </span>
              <h3 className="text-2xl font-serif font-bold text-charcoal-900 mt-1">
                Order #{placedOrder.orderId}
              </h3>
              <p className="text-xs text-charcoal-600 mt-1">
                Thank you, {placedOrder.fullName}. Your order has been registered in the {GPRESS_BRAND.fullName} production database.
              </p>
            </div>

            {/* Itemized Snapshot */}
            <div className="bg-white border border-sage-200 rounded-2xl p-4 text-left text-xs space-y-2 max-w-md mx-auto shadow-xs">
              <div className="flex justify-between">
                <span className="text-charcoal-500">Document:</span>
                <span className="font-semibold text-charcoal-900">{placedOrder.pdfInfo?.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-charcoal-500">Pages & Copies:</span>
                <span className="font-semibold text-charcoal-900">
                  {placedOrder.pricing.totalPages} pgs × {placedOrder.config.copies} copies
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-charcoal-500">Destination:</span>
                <span className="font-semibold text-charcoal-900">{placedOrder.city}</span>
              </div>
              <div className="flex justify-between border-t border-sage-100 pt-2 font-serif">
                <span className="text-charcoal-600">Total Payable:</span>
                <span className="font-bold text-charcoal-900 text-sm">
                  {formatPKR(placedOrder.pricing.grandTotal)}
                </span>
              </div>
            </div>

            {/* Download Confirmation / Invoice Button */}
            <div className="flex flex-col sm:flex-row gap-2.5 justify-center max-w-md mx-auto">
              <button
                type="button"
                onClick={() => openPrintableDocument(placedOrder, 'invoice')}
                className="flex-1 py-3 px-4 rounded-xl font-bold text-xs text-charcoal-800 bg-ivory-200 hover:bg-ivory-300 border border-sage-300 flex items-center justify-center gap-2 shadow-xs"
              >
                <FileText className="w-4 h-4 text-sage-700" />
                <span>Download Invoice / Confirmation</span>
              </button>

              <a
                href={buildWhatsAppLinkFromOrder(placedOrder)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3 px-4 rounded-xl font-bold text-xs text-white bg-sage-700 hover:bg-sage-800 flex items-center justify-center gap-2 shadow-xs"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Submit Proof on WhatsApp</span>
              </a>
            </div>

            <button
              onClick={onClose}
              className="py-2 px-4 text-xs font-semibold text-charcoal-500 hover:text-charcoal-800"
            >
              Close & Return to Studio
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
