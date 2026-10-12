import React, { useState } from 'react';
import {
  Search,
  CheckCircle2,
  Clock,
  Printer,
  Truck,
  Package,
  ShieldCheck,
  FileText,
  MessageCircle,
  AlertCircle,
  Upload,
  ArrowRight,
} from 'lucide-react';
import { CustomerOrderData, OrderStatus } from '../../types';
import { OrderService } from '../../services/orderService';
import { formatPKR } from '../../utils/formatters';
import { openPrintableDocument } from '../../utils/invoiceGenerator';
import { buildWhatsAppLinkFromOrder } from '../../utils/whatsapp';

export const OrderTrackingView: React.FC<{ initialOrderNumber?: string; onClose?: () => void }> = ({
  initialOrderNumber = '',
  onClose,
}) => {
  const [orderNumber, setOrderNumber] = useState(initialOrderNumber);
  const [phoneOrToken, setPhoneOrToken] = useState('');
  const [searchedOrder, setSearchedOrder] = useState<CustomerOrderData | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Payment proof submission state
  const [paymentRef, setPaymentRef] = useState('');
  const [proofSubmitted, setProofSubmitted] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderNumber || !phoneOrToken) return;

    setIsLoading(true);
    setNotFound(false);

    try {
      const result = await OrderService.getOrderByTracking(orderNumber, phoneOrToken);
      if (result) {
        setSearchedOrder(result);
      } else {
        setSearchedOrder(null);
        setNotFound(true);
      }
    } catch {
      setNotFound(true);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePaymentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchedOrder || !paymentRef) return;

    const updated = await OrderService.submitPaymentProof(searchedOrder.orderId, paymentRef);
    if (updated) {
      setSearchedOrder(updated);
      setProofSubmitted(true);
    }
  };

  const lifecycleStages: { status: OrderStatus; label: string; icon: React.ReactNode }[] = [
    { status: 'order_received', label: 'Order Received', icon: <Clock className="w-4 h-4" /> },
    { status: 'payment_submitted', label: 'Payment Submitted', icon: <Upload className="w-4 h-4" /> },
    { status: 'payment_verified', label: 'Payment Verified', icon: <CheckCircle2 className="w-4 h-4" /> },
    { status: 'in_production', label: 'In Production', icon: <Printer className="w-4 h-4" /> },
    { status: 'ready', label: 'Ready', icon: <Package className="w-4 h-4" /> },
    { status: 'dispatched', label: 'Dispatched', icon: <Truck className="w-4 h-4" /> },
    { status: 'delivered', label: 'Delivered', icon: <ShieldCheck className="w-4 h-4" /> },
  ];

  const getStageIndex = (status: OrderStatus) => {
    const idx = lifecycleStages.findIndex((s) => s.status === status);
    if (idx !== -1) return idx;
    if (status === 'completed') return 6;
    if (status === 'payment_pending') return 0;
    return 0;
  };

  const currentStageIndex = searchedOrder ? getStageIndex(searchedOrder.status) : 0;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Search Header */}
      <div className="bg-white rounded-3xl border border-sage-200/90 p-6 sm:p-8 shadow-soft">
        <div className="flex items-center justify-between border-b border-sage-100 pb-4 mb-6">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-sage-800 bg-sage-100 px-2.5 py-1 rounded-full">
              Live Order Status
            </span>
            <h2 className="text-2xl font-serif font-bold text-charcoal-900 mt-2">
              Track Your Printing Order
            </h2>
            <p className="text-xs text-charcoal-500 mt-0.5">
              Enter your Order Number and phone number or secure tracking token.
            </p>
          </div>
          {onClose && (
            <button
              onClick={onClose}
              className="text-xs font-semibold text-charcoal-600 hover:text-charcoal-900 bg-ivory-100 px-3 py-1.5 rounded-xl border border-sage-200"
            >
              Back to Home
            </button>
          )}
        </div>

        <form onSubmit={handleSearch} className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
          <div className="sm:col-span-5">
            <label className="text-xs font-semibold text-charcoal-700 block mb-1">
              Order Number
            </label>
            <input
              type="text"
              placeholder="e.g. GP-123456"
              value={orderNumber}
              onChange={(e) => setOrderNumber(e.target.value)}
              className="w-full text-xs py-2.5 px-3 rounded-xl border border-sage-200 bg-ivory-50 focus:outline-none focus:ring-2 focus:ring-sage-500/30"
              required
            />
          </div>

          <div className="sm:col-span-5">
            <label className="text-xs font-semibold text-charcoal-700 block mb-1">
              Contact Phone (or Tracking Token)
            </label>
            <input
              type="text"
              placeholder="e.g. 0300 1234567 or tk_..."
              value={phoneOrToken}
              onChange={(e) => setPhoneOrToken(e.target.value)}
              className="w-full text-xs py-2.5 px-3 rounded-xl border border-sage-200 bg-ivory-50 focus:outline-none focus:ring-2 focus:ring-sage-500/30"
              required
            />
          </div>

          <div className="sm:col-span-2">
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-2.5 px-4 rounded-xl font-bold text-xs text-white bg-sage-700 hover:bg-sage-800 flex items-center justify-center gap-1.5 shadow-sm disabled:opacity-50"
            >
              <Search className="w-3.5 h-3.5" />
              <span>{isLoading ? 'Checking...' : 'Track'}</span>
            </button>
          </div>
        </form>

        {notFound && (
          <div className="mt-4 p-3 bg-peach-50 border border-peach-200 rounded-xl text-xs text-peach-900 flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-peach-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold">Order Not Found.</span> Please verify that your Order Number and registered phone number match the details provided during checkout.
            </div>
          </div>
        )}
      </div>

      {/* Order Results Card */}
      {searchedOrder && (
        <div className="mt-8 bg-white rounded-3xl border border-sage-200/90 p-6 sm:p-8 shadow-float space-y-8 animate-in fade-in duration-300">
          {/* Top Info Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-sage-100 pb-5">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-serif font-bold text-charcoal-900">
                  Order #{searchedOrder.orderId}
                </h3>
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-sage-100 text-sage-800 capitalize">
                  {searchedOrder.status.replace('_', ' ')}
                </span>
              </div>
              <p className="text-xs text-charcoal-500 mt-1">
                Placed on {new Date(searchedOrder.createdAt).toLocaleDateString('en-PK', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => openPrintableDocument(searchedOrder, 'invoice')}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-charcoal-700 bg-ivory-100 hover:bg-ivory-200 border border-sage-200 shadow-xs"
              >
                <FileText className="w-3.5 h-3.5 text-sage-700" />
                <span>Download Invoice</span>
              </button>

              {searchedOrder.paymentStatus === 'verified' && (
                <button
                  type="button"
                  onClick={() => openPrintableDocument(searchedOrder, 'receipt')}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-sage-800 bg-sage-100 hover:bg-sage-200 border border-sage-300 shadow-xs"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-sage-700" />
                  <span>Paid Receipt</span>
                </button>
              )}
            </div>
          </div>

          {/* Visual Milestone Progress */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-charcoal-500 mb-4">
              Production Lifecycle Progress
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-7 gap-2">
              {lifecycleStages.map((stage, idx) => {
                const isPassed = idx <= currentStageIndex;
                const isCurrent = idx === currentStageIndex;

                return (
                  <div
                    key={stage.status}
                    className={`p-3 rounded-2xl border text-center transition-all ${
                      isCurrent
                        ? 'border-sage-600 bg-sage-50 ring-2 ring-sage-500/20 shadow-xs'
                        : isPassed
                        ? 'border-sage-200 bg-white text-sage-800'
                        : 'border-charcoal-100 bg-ivory-50/50 text-charcoal-400 opacity-60'
                    }`}
                  >
                    <div className="w-8 h-8 rounded-full mx-auto flex items-center justify-center mb-1.5 bg-white border border-sage-200 shadow-xs">
                      {stage.icon}
                    </div>
                    <span className="text-[10px] font-bold block leading-tight">
                      {stage.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Payment Status & Submission Card */}
          <div className="p-5 rounded-2xl bg-ivory-50 border border-sage-200/80 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h5 className="text-xs font-bold uppercase tracking-wider text-charcoal-700">
                  Payment Verification Status
                </h5>
                <p className="text-sm font-semibold text-charcoal-900 mt-0.5">
                  Method: <span className="capitalize">{searchedOrder.paymentMethod.replace('_', ' ')}</span> • Total: {formatPKR(searchedOrder.pricing.grandTotal)}
                </p>
              </div>

              <div>
                <span
                  className={`text-xs font-bold px-3 py-1 rounded-full ${
                    searchedOrder.paymentStatus === 'verified'
                      ? 'bg-sage-100 text-sage-800 border border-sage-300'
                      : searchedOrder.paymentStatus === 'submitted'
                      ? 'bg-peach-100 text-peach-800 border border-peach-300'
                      : 'bg-lavender-100 text-lavender-800 border border-lavender-300'
                  }`}
                >
                  {searchedOrder.paymentStatus === 'verified'
                    ? '✓ Official Payment Verified'
                    : searchedOrder.paymentStatus === 'submitted'
                    ? '⏳ Proof Under Admin Review'
                    : 'Payment Pending Submission'}
                </span>
              </div>
            </div>

            {/* If payment is pending or needs update, show submission form */}
            {searchedOrder.paymentStatus !== 'verified' && (
              <form onSubmit={handlePaymentSubmit} className="pt-3 border-t border-sage-200/60 space-y-3">
                <p className="text-xs text-charcoal-600">
                  Please submit your Easypaisa / JazzCash / Bank Transfer Transaction ID or Reference number below so our accounting team can verify your payment:
                </p>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    required
                    placeholder="e.g. TRX-984712039 or IBFT Ref #"
                    value={paymentRef}
                    onChange={(e) => setPaymentRef(e.target.value)}
                    className="flex-1 text-xs py-2 px-3 rounded-xl border border-sage-300 bg-white focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="py-2 px-4 rounded-xl font-bold text-xs text-white bg-sage-700 hover:bg-sage-800 shrink-0"
                  >
                    Submit Proof
                  </button>
                </div>
                {proofSubmitted && (
                  <p className="text-[11px] text-sage-700 font-semibold">
                    ✓ Proof reference recorded! Awaiting admin verification.
                  </p>
                )}
              </form>
            )}
          </div>

          {/* Details Overview */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs text-charcoal-700 pt-2">
            <div className="space-y-1.5">
              <span className="font-bold uppercase tracking-wider text-charcoal-500 block">
                Destination
              </span>
              <p className="font-semibold text-charcoal-900">{searchedOrder.fullName}</p>
              <p>{searchedOrder.deliveryAddress}, {searchedOrder.city}</p>
              <p>Phone: {searchedOrder.phone}</p>
            </div>

            <div className="space-y-1.5">
              <span className="font-bold uppercase tracking-wider text-charcoal-500 block">
                Document Specs
              </span>
              <p className="font-semibold text-charcoal-900">
                {searchedOrder.pdfInfo?.name || 'Custom Document'}
              </p>
              <p>
                {searchedOrder.pricing.totalPages} pages • {searchedOrder.config.paperSize.toUpperCase()} ({searchedOrder.config.paperGsm.replace('_', ' ')}) • {searchedOrder.config.copies} copies
              </p>
              <p>Binding: {searchedOrder.config.bindingType.replace('_', ' ')}</p>
            </div>
          </div>

          {/* Studio WhatsApp Chat button */}
          <div className="pt-4 border-t border-sage-100 flex justify-end">
            <a
              href={buildWhatsAppLinkFromOrder(searchedOrder)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-xs text-sage-900 bg-sage-100 hover:bg-sage-200 border border-sage-300"
            >
              <MessageCircle className="w-4 h-4 text-sage-700" />
              <span>Questions? Chat with Studio regarding #{searchedOrder.orderId}</span>
            </a>
          </div>
        </div>
      )}
    </div>
  );
};
