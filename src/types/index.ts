export type PaperSize = 'a4' | 'a3' | 'a5' | 'legal' | 'letter';

export type ColorMode = 'bw' | 'color' | 'custom_color';

export type PaperGsm = 
  | '75gsm_standard' 
  | '80gsm_premium' 
  | '100gsm_executive' 
  | '120gsm_heavy' 
  | '250gsm_card' 
  | '300gsm_art_card';

export type PrintSides = 'single' | 'double';

export type BindingType = 
  | 'none'
  | 'staple_corner'
  | 'staple_side'
  | 'spiral'
  | 'wire_o'
  | 'tape'
  | 'hardcover_thesis'
  | 'thermal_soft';

export type LaminationType = 'none' | 'gloss' | 'matte' | 'soft_touch';

export interface PrintJobConfig {
  paperSize: PaperSize;
  colorMode: ColorMode;
  paperGsm: PaperGsm;
  printSides: PrintSides;
  bindingType: BindingType;
  lamination: LaminationType;
  copies: number;
  customColorPagesCount?: number;
  urgentOrder?: boolean;
}

export interface PricingRates {
  paperSizeMultiplier: Record<PaperSize, number>;
  basePageRate: {
    bw: number; // PKR per side
    color: number; // PKR per side
  };
  gsmSurcharge: Record<PaperGsm, number>; // PKR surcharge per sheet
  doubleSidedDiscountMultiplier: number;
  bindingRates: Record<BindingType, { basePrice: number; name: string; description: string }>;
  laminationRates: Record<LaminationType, { pricePerCover: number; name: string }>;
  bulkDiscounts: { minCopies: number; discountPercent: number }[];
  urgentSurchargePercent: number;
}

export interface PriceBreakdown {
  totalPages: number;
  sheetsNeeded: number;
  copies: number;
  printCostPerCopy: number;
  totalPrintCost: number;
  bindingCostPerCopy: number;
  totalBindingCost: number;
  laminationCostPerCopy: number;
  totalLaminationCost: number;
  urgentFee: number;
  discountPercent: number;
  discountAmount: number;
  subtotal: number;
  deliveryFee: number;
  grandTotal: number;
}

export interface PdfFileInfo {
  name: string;
  size: number;
  pageCount: number;
  rawFile?: File;
  previewUrl?: string;
  storagePath?: string;
}

// Fulfillment and Pricing Modes
export type FulfillmentCategory = 'in_house' | 'outsourced' | 'hybrid';
export type PricingMode = 'instant' | 'starting_from' | 'quote_only';

export type InspirationSection = 
  | 'students' 
  | 'journals' 
  | 'wall_art' 
  | 'gifts' 
  | 'business' 
  | 'creative';

export interface ProductCategory {
  id: string;
  name: string;
  tagline: string;
  iconName: string;
  fulfillmentCategory: FulfillmentCategory;
  pricingMode: PricingMode;
  startingPricePkr?: number;
  hasInstantCalculator: boolean;
  inspirationSection: InspirationSection;
  badge?: string;
  description: string;
  features: string[];
  productionNote?: string;
  popular?: boolean;
}

// Order Status Lifecycle
export type OrderStatus =
  | 'order_received'
  | 'payment_pending'
  | 'payment_submitted'
  | 'payment_verified'
  | 'in_production'
  | 'ready'
  | 'dispatched'
  | 'delivered'
  | 'completed';

export type PaymentMethod = 'easypaisa' | 'jazzcash' | 'bank_transfer' | 'cash';
export type PaymentStatus = 'pending' | 'submitted' | 'verified' | 'refunded';

export interface OutsourcedSupplierRecord {
  supplierName: string;
  supplierQuotePkr: number;
  productionCostPkr: number;
  deliveryExpensePkr: number;
  expectedCompletionDate?: string;
  fulfillmentStatus: 'pending' | 'in_production' | 'received' | 'quality_checked';
  notes?: string;
}

export interface CustomerOrderData {
  orderId: string;
  trackingToken: string;
  fullName: string;
  phone: string;
  email: string;
  city: string;
  deliveryAddress: string;
  specialInstructions?: string;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  paymentReference?: string;
  paymentProofUrl?: string;
  createdAt: string;
  updatedAt?: string;
  pdfInfo?: PdfFileInfo;
  config: PrintJobConfig;
  pricing: PriceBreakdown;
  status: OrderStatus;
  fulfillmentType: FulfillmentCategory;
  outsourcing?: OutsourcedSupplierRecord;
  statusHistory?: { status: OrderStatus; timestamp: string; note?: string }[];
  invoiceNumber?: string;
  receiptNumber?: string;
}

export interface CustomQuoteRequest {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  productType: string;
  quantity: string;
  dimensionsOrSpecs?: string;
  description: string;
  createdAt: string;
  status: 'new' | 'quoted' | 'converted' | 'archived';
  budgetPkr?: string;
}
