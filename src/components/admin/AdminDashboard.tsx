import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  CheckCircle2,
  FileText,
  Download,
  Search,
  PlusCircle,
  Settings,
  X,
  RefreshCw,
} from 'lucide-react';
import { CustomerOrderData, OrderStatus, OutsourcedSupplierRecord } from '../../types';
import { OrderService } from '../../services/orderService';
import { formatPKR } from '../../utils/formatters';
import { openPrintableDocument } from '../../utils/invoiceGenerator';
import { getActiveWhatsAppNumber, saveActiveWhatsAppNumber } from '../../config/brand';

export const AdminDashboard: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [orders, setOrders] = useState<CustomerOrderData[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [selectedOrder, setSelectedOrder] = useState<CustomerOrderData | null>(null);

  // Settings state
  const [whatsAppNumber, setWhatsAppNumber] = useState(getActiveWhatsAppNumber());
  const [settingsSaved, setSettingsSaved] = useState(false);

  // Outsourcing modal state
  const [showOutsourceModal, setShowOutsourceModal] = useState(false);
  const [supplierName, setSupplierName] = useState('');
  const [supplierQuote, setSupplierQuote] = useState('0');
  const [productionCost, setProductionCost] = useState('0');
  const [deliveryExpense, setDeliveryExpense] = useState('0');
  const [completionDate, setCompletionDate] = useState('');
  const [supplierNotes, setSupplierNotes] = useState('');

  // Local walk-in quick order state
  const [showWalkInModal, setShowWalkInModal] = useState(false);
  const [walkInCustomer, setWalkInCustomer] = useState('');
  const [walkInPhone, setWalkInPhone] = useState('');
  const [walkInPages, setWalkInPages] = useState(20);
  const [walkInCopies, setWalkInCopies] = useState(1);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = () => {
    const list = OrderService.getAllOrders();
    setOrders(list);
  };

  const handleVerifyPayment = async (orderId: string) => {
    const updated = await OrderService.verifyPayment(orderId, 'Ghazi Admin');
    if (updated) {
      loadOrders();
      if (selectedOrder?.orderId === orderId) {
        setSelectedOrder(updated);
      }
    }
  };

  const handleUpdateStatus = async (orderId: string, status: OrderStatus) => {
    const updated = await OrderService.updateOrderStatus(orderId, status, `Updated in studio dashboard`, 'Ghazi Admin');
    if (updated) {
      loadOrders();
      if (selectedOrder?.orderId === orderId) {
        setSelectedOrder(updated);
      }
    }
  };

  const handleSaveOutsourcing = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOrder) return;

    const record: OutsourcedSupplierRecord = {
      supplierName: supplierName.trim(),
      supplierQuotePkr: parseFloat(supplierQuote) || 0,
      productionCostPkr: parseFloat(productionCost) || 0,
      deliveryExpensePkr: parseFloat(deliveryExpense) || 0,
      expectedCompletionDate: completionDate || undefined,
      fulfillmentStatus: 'in_production',
      notes: supplierNotes.trim() || undefined,
    };

    const updated = await OrderService.recordOutsourcedSupplier(selectedOrder.orderId, record);
    if (updated) {
      loadOrders();
      setSelectedOrder(updated);
      setShowOutsourceModal(false);
    }
  };

  const handleCreateWalkInOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!walkInCustomer || !walkInPhone) return;

    await OrderService.createOrder({
      fullName: walkInCustomer,
      phone: walkInPhone,
      email: 'walkin@ghazipress.pk',
      city: 'Lahore',
      deliveryAddress: 'Walk-In Studio Counter (Self Pickup)',
      paymentMethod: 'cash',
      config: {
        paperSize: 'a4',
        colorMode: 'bw',
        paperGsm: '80gsm_premium',
        printSides: 'double',
        bindingType: 'spiral',
        lamination: 'none',
        copies: walkInCopies,
      },
      pdfInfo: {
        name: 'Walk_In_Document.pdf',
        pageCount: walkInPages,
        size: 1024,
      },
    });

    loadOrders();
    setShowWalkInModal(false);
    setWalkInCustomer('');
    setWalkInPhone('');
  };

  const handleSaveWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    saveActiveWhatsAppNumber(whatsAppNumber);
    setSettingsSaved(true);
    setTimeout(() => setSettingsSaved(false), 2000);
  };

  const handleExportCSV = () => {
    const csv = OrderService.exportOrdersToCSV();
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `GPress_Orders_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Filtered orders
  const filteredOrders = orders.filter((o) => {
    const matchesSearch =
      o.orderId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      o.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      o.phone.includes(searchTerm) ||
      o.city.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = filterStatus === 'all' || o.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-charcoal-900/80 backdrop-blur-md flex p-3 sm:p-6">
      <div className="bg-white rounded-3xl shadow-2xl border border-sage-300 w-full max-w-7xl mx-auto my-auto overflow-hidden flex flex-col max-h-[92vh]">
        {/* Top Navbar */}
        <div className="bg-gradient-to-r from-sage-800 via-charcoal-900 to-charcoal-950 text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-sage-700/60 border border-sage-500/40 flex items-center justify-center font-serif font-bold text-lg">
              G
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-serif font-bold text-lg text-white">GPress Studio Admin</h3>
                <span className="text-[10px] font-sans font-bold px-2 py-0.5 rounded bg-sage-500/30 text-sage-200 border border-sage-400/30">
                  Protected Interface
                </span>
              </div>
              <p className="text-xs text-sage-200/80 mt-0.5">
                Order fulfillment, payment verifications, outsourced supplier costs & invoices
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowWalkInModal(true)}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-white bg-peach-600 hover:bg-peach-700 shadow-sm"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span>Walk-in Order</span>
            </button>
            <button
              onClick={handleExportCSV}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-charcoal-200 bg-white/10 hover:bg-white/20"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export CSV</span>
            </button>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Studio Admin Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 bg-ivory-50/50">
          {/* Left Column (8 cols): Orders List & Filters */}
          <div className="lg:col-span-8 space-y-4">
            {/* Filter Bar */}
            <div className="bg-white p-4 rounded-2xl border border-sage-200/90 shadow-xs flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-charcoal-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search order #, customer, phone, city..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full text-xs py-2 pl-9 pr-3 rounded-xl border border-sage-200 bg-ivory-50 focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-2">
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="text-xs py-2 px-3 rounded-xl border border-sage-200 bg-white focus:outline-none"
                >
                  <option value="all">All Statuses ({orders.length})</option>
                  <option value="order_received">Order Received</option>
                  <option value="payment_submitted">Payment Submitted (Review Needed)</option>
                  <option value="payment_verified">Payment Verified</option>
                  <option value="in_production">In Production</option>
                  <option value="ready">Ready</option>
                  <option value="dispatched">Dispatched</option>
                  <option value="delivered">Delivered</option>
                </select>

                <button
                  onClick={loadOrders}
                  className="p-2 rounded-xl text-charcoal-600 hover:bg-sage-100 border border-sage-200"
                  title="Refresh"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Orders Table */}
            <div className="bg-white rounded-2xl border border-sage-200/90 shadow-xs overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-ivory-100/80 border-b border-sage-200/80 text-charcoal-600 font-bold uppercase text-[10px]">
                    <tr>
                      <th className="p-3">Order</th>
                      <th className="p-3">Customer</th>
                      <th className="p-3">City</th>
                      <th className="p-3">Amount</th>
                      <th className="p-3">Payment</th>
                      <th className="p-3">Status</th>
                      <th className="p-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-sage-100">
                    {filteredOrders.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="p-8 text-center text-charcoal-400">
                          No orders found matching criteria.
                        </td>
                      </tr>
                    ) : (
                      filteredOrders.map((o) => (
                        <tr
                          key={o.orderId}
                          onClick={() => setSelectedOrder(o)}
                          className={`hover:bg-sage-50/60 cursor-pointer transition-colors ${
                            selectedOrder?.orderId === o.orderId ? 'bg-sage-50' : ''
                          }`}
                        >
                          <td className="p-3 font-bold text-charcoal-900">
                            #{o.orderId}
                            <div className="text-[10px] text-charcoal-400 font-normal">
                              {new Date(o.createdAt).toLocaleDateString('en-PK', { month: 'short', day: 'numeric' })}
                            </div>
                          </td>
                          <td className="p-3">
                            <div className="font-semibold text-charcoal-800">{o.fullName}</div>
                            <div className="text-[10px] text-charcoal-500">{o.phone}</div>
                          </td>
                          <td className="p-3 text-charcoal-600">{o.city}</td>
                          <td className="p-3 font-serif font-bold text-charcoal-900">
                            {formatPKR(o.pricing.grandTotal)}
                          </td>
                          <td className="p-3">
                            <span
                              className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                o.paymentStatus === 'verified'
                                  ? 'bg-sage-100 text-sage-800'
                                  : o.paymentStatus === 'submitted'
                                  ? 'bg-peach-100 text-peach-800 font-black animate-pulse'
                                  : 'bg-ivory-200 text-charcoal-600'
                              }`}
                            >
                              {o.paymentStatus}
                            </span>
                          </td>
                          <td className="p-3">
                            <span className="text-[10px] font-medium text-charcoal-700 capitalize bg-white px-2 py-0.5 rounded border border-sage-200">
                              {o.status.replace('_', ' ')}
                            </span>
                          </td>
                          <td className="p-3 text-right">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedOrder(o);
                              }}
                              className="text-xs font-bold text-sage-700 hover:text-sage-900"
                            >
                              Manage →
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Configurable WhatsApp Settings Banner */}
            <div className="bg-white p-5 rounded-2xl border border-sage-200/90 shadow-xs">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-charcoal-700 flex items-center gap-1.5">
                  <Settings className="w-3.5 h-3.5 text-sage-600" />
                  Studio WhatsApp Settings
                </span>
                {settingsSaved && (
                  <span className="text-xs text-sage-700 font-bold bg-sage-100 px-2 py-0.5 rounded">
                    ✓ Updated!
                  </span>
                )}
              </div>
              <form onSubmit={handleSaveWhatsApp} className="flex gap-2">
                <input
                  type="text"
                  value={whatsAppNumber}
                  onChange={(e) => setWhatsAppNumber(e.target.value)}
                  placeholder="+923001234567"
                  className="flex-1 text-xs py-2 px-3 rounded-xl border border-sage-200 bg-ivory-50 focus:outline-none"
                />
                <button
                  type="submit"
                  className="py-2 px-4 rounded-xl font-bold text-xs text-white bg-sage-800 hover:bg-charcoal-900"
                >
                  Save Number
                </button>
              </form>
            </div>
          </div>

          {/* Right Column (4 cols): Selected Order Detail Panel */}
          <div className="lg:col-span-4">
            {selectedOrder ? (
              <div className="bg-white p-5 sm:p-6 rounded-2xl border border-sage-200 shadow-soft space-y-5 sticky top-4">
                <div className="flex items-center justify-between border-b border-sage-100 pb-3">
                  <div>
                    <h4 className="font-serif font-bold text-lg text-charcoal-900">
                      #{selectedOrder.orderId}
                    </h4>
                    <p className="text-[11px] text-charcoal-500">
                      Tracking Token: <code className="text-sage-700">{selectedOrder.trackingToken}</code>
                    </p>
                  </div>
                  <button
                    onClick={() => setSelectedOrder(null)}
                    className="text-xs text-charcoal-400 hover:text-charcoal-600"
                  >
                    Close
                  </button>
                </div>

                {/* Customer Snapshot */}
                <div className="text-xs space-y-1">
                  <span className="font-bold uppercase tracking-wider text-charcoal-400 block text-[10px]">
                    Customer & Destination
                  </span>
                  <p className="font-semibold text-charcoal-900">{selectedOrder.fullName}</p>
                  <p className="text-charcoal-600">{selectedOrder.phone} • {selectedOrder.city}</p>
                  <p className="text-charcoal-500 text-[11px]">{selectedOrder.deliveryAddress}</p>
                </div>

                {/* Quick Action: Payment Verification */}
                <div className="p-3.5 bg-ivory-100 rounded-xl border border-sage-200/80 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-charcoal-700">Payment:</span>
                    <span className="font-bold capitalize text-sage-800">
                      {selectedOrder.paymentMethod} • {selectedOrder.paymentStatus}
                    </span>
                  </div>
                  {selectedOrder.paymentReference && (
                    <div className="text-[11px] text-charcoal-700 bg-white p-2 rounded-lg border border-sage-200">
                      <strong>Submitted Proof Ref:</strong> {selectedOrder.paymentReference}
                    </div>
                  )}

                  {selectedOrder.paymentStatus !== 'verified' ? (
                    <button
                      type="button"
                      onClick={() => handleVerifyPayment(selectedOrder.orderId)}
                      className="w-full py-2 px-3 rounded-lg font-bold text-xs text-white bg-sage-700 hover:bg-sage-800 flex items-center justify-center gap-1.5 shadow-xs"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Approve & Verify Payment</span>
                    </button>
                  ) : (
                    <div className="text-[11px] text-sage-700 font-semibold flex items-center gap-1">
                      <ShieldCheck className="w-4 h-4" />
                      <span>Receipt: {selectedOrder.receiptNumber}</span>
                    </div>
                  )}
                </div>

                {/* Status Advancement */}
                <div className="space-y-1.5 text-xs">
                  <label className="font-bold uppercase tracking-wider text-charcoal-400 block text-[10px]">
                    Advance Production Status
                  </label>
                  <select
                    value={selectedOrder.status}
                    onChange={(e) => handleUpdateStatus(selectedOrder.orderId, e.target.value as OrderStatus)}
                    className="w-full py-2 px-2.5 rounded-xl border border-sage-200 bg-white font-medium"
                  >
                    <option value="order_received">Order Received</option>
                    <option value="payment_submitted">Payment Submitted</option>
                    <option value="payment_verified">Payment Verified</option>
                    <option value="in_production">In Production</option>
                    <option value="ready">Ready (Quality Checked)</option>
                    <option value="dispatched">Dispatched to Courier</option>
                    <option value="delivered">Delivered</option>
                    <option value="completed">Completed</option>
                  </select>
                </div>

                {/* Outsourcing Supplier Cost Recording */}
                <div className="p-3.5 bg-peach-50/70 rounded-xl border border-peach-200 space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-peach-900">Fulfillment Craft</span>
                    <span className="capitalize font-bold text-peach-800">
                      {selectedOrder.fulfillmentType}
                    </span>
                  </div>

                  {selectedOrder.outsourcing ? (
                    <div className="text-[11px] space-y-1 text-peach-950 bg-white p-2 rounded-lg border border-peach-200">
                      <p><strong>Supplier:</strong> {selectedOrder.outsourcing.supplierName}</p>
                      <p><strong>Cost:</strong> {formatPKR(selectedOrder.outsourcing.productionCostPkr)}</p>
                      <p><strong>Delivery Expense:</strong> {formatPKR(selectedOrder.outsourcing.deliveryExpensePkr)}</p>
                      <p><strong>Est. Contribution:</strong> {formatPKR(selectedOrder.pricing.grandTotal - selectedOrder.outsourcing.productionCostPkr - selectedOrder.outsourcing.deliveryExpensePkr)}</p>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setShowOutsourceModal(true);
                      }}
                      className="w-full py-1.5 px-2 rounded-lg font-semibold text-[11px] text-peach-800 bg-white hover:bg-peach-100 border border-peach-300"
                    >
                      Record Outsourced Supplier Cost
                    </button>
                  )}
                </div>

                {/* Invoices & Receipts Buttons */}
                <div className="pt-2 border-t border-sage-100 flex gap-2">
                  <button
                    type="button"
                    onClick={() => openPrintableDocument(selectedOrder, 'invoice')}
                    className="flex-1 py-2 px-3 rounded-xl font-bold text-xs text-charcoal-800 bg-ivory-100 hover:bg-ivory-200 border border-sage-200 flex items-center justify-center gap-1"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>Print Invoice</span>
                  </button>

                  {selectedOrder.paymentStatus === 'verified' && (
                    <button
                      type="button"
                      onClick={() => openPrintableDocument(selectedOrder, 'receipt')}
                      className="flex-1 py-2 px-3 rounded-xl font-bold text-xs text-sage-800 bg-sage-100 hover:bg-sage-200 border border-sage-300 flex items-center justify-center gap-1"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Print Receipt</span>
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <div className="bg-white p-8 rounded-2xl border border-sage-200 text-center text-charcoal-400 text-xs">
                Select an order from the list to view specifications, verify payments, and manage fulfillment.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Outsource Supplier Cost Modal */}
      {showOutsourceModal && selectedOrder && (
        <div className="fixed inset-0 z-60 bg-charcoal-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl border border-sage-200 space-y-4">
            <div className="flex justify-between items-center border-b pb-3">
              <h4 className="font-serif font-bold text-base text-charcoal-900">
                Record Outsourced Supplier for #{selectedOrder.orderId}
              </h4>
              <button onClick={() => setShowOutsourceModal(false)}>
                <X className="w-4 h-4 text-charcoal-400" />
              </button>
            </div>

            <form onSubmit={handleSaveOutsourcing} className="space-y-3 text-xs">
              <div>
                <label className="font-bold block mb-1">Supplier / Specialty Workshop Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Royal Laser Studio Lahore"
                  value={supplierName}
                  onChange={(e) => setSupplierName(e.target.value)}
                  className="w-full p-2 border rounded-xl"
                />
              </div>

              <div>
                <label className="font-bold block mb-1">Supplier Quote (PKR)</label>
                <input
                  type="number"
                  value={supplierQuote}
                  onChange={(e) => setSupplierQuote(e.target.value)}
                  className="w-full p-2 border rounded-xl"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-bold block mb-1">Production Cost (PKR)</label>
                  <input
                    type="number"
                    value={productionCost}
                    onChange={(e) => setProductionCost(e.target.value)}
                    className="w-full p-2 border rounded-xl"
                  />
                </div>
                <div>
                  <label className="font-bold block mb-1">Delivery Expense (PKR)</label>
                  <input
                    type="number"
                    value={deliveryExpense}
                    onChange={(e) => setDeliveryExpense(e.target.value)}
                    className="w-full p-2 border rounded-xl"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold block mb-1">Expected Completion Date</label>
                <input
                  type="date"
                  value={completionDate}
                  onChange={(e) => setCompletionDate(e.target.value)}
                  className="w-full p-2 border rounded-xl"
                />
              </div>

              <div>
                <label className="font-bold block mb-1">Notes</label>
                <textarea
                  rows={2}
                  value={supplierNotes}
                  onChange={(e) => setSupplierNotes(e.target.value)}
                  placeholder="Specialty material details, contact name..."
                  className="w-full p-2 border rounded-xl"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowOutsourceModal(false)}
                  className="px-3 py-1.5 rounded-xl text-charcoal-600 bg-ivory-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-xl font-bold text-white bg-sage-800"
                >
                  Save Supplier Record
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Walk-in Order Quick Modal */}
      {showWalkInModal && (
        <div className="fixed inset-0 z-60 bg-charcoal-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl border border-sage-200 space-y-4">
            <div className="flex justify-between items-center border-b pb-3">
              <h4 className="font-serif font-bold text-base text-charcoal-900">
                Log Local Walk-In / Counter Order
              </h4>
              <button onClick={() => setShowWalkInModal(false)}>
                <X className="w-4 h-4 text-charcoal-400" />
              </button>
            </div>

            <form onSubmit={handleCreateWalkInOrder} className="space-y-3 text-xs">
              <div>
                <label className="font-bold block mb-1">Customer Name</label>
                <input
                  type="text"
                  required
                  placeholder="Walk-in Student / Client Name"
                  value={walkInCustomer}
                  onChange={(e) => setWalkInCustomer(e.target.value)}
                  className="w-full p-2 border rounded-xl"
                />
              </div>

              <div>
                <label className="font-bold block mb-1">Contact Phone</label>
                <input
                  type="text"
                  required
                  placeholder="0300 1234567"
                  value={walkInPhone}
                  onChange={(e) => setWalkInPhone(e.target.value)}
                  className="w-full p-2 border rounded-xl"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-bold block mb-1">Pages</label>
                  <input
                    type="number"
                    min="1"
                    value={walkInPages}
                    onChange={(e) => setWalkInPages(parseInt(e.target.value) || 1)}
                    className="w-full p-2 border rounded-xl"
                  />
                </div>
                <div>
                  <label className="font-bold block mb-1">Copies</label>
                  <input
                    type="number"
                    min="1"
                    value={walkInCopies}
                    onChange={(e) => setWalkInCopies(parseInt(e.target.value) || 1)}
                    className="w-full p-2 border rounded-xl"
                  />
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowWalkInModal(false)}
                  className="px-3 py-1.5 rounded-xl text-charcoal-600 bg-ivory-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-xl font-bold text-white bg-sage-800"
                >
                  Create & Record
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
