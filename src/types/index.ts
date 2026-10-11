export type PaperSize = 'a4' | 'a3' | 'a5' | 'legal' | 'letter';

export type ColorMode = 'bw' | 'color' | 'custom_color';

export type PaperGsm = '75gsm_standard' | '80gsm_premium' | '100gsm_executive' | '120gsm_heavy' | '250gsm_card' | '300gsm_art_card';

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
  customColorPagesCount?: number; // if user specifies exact color pages
  urgentOrder?: boolean;
}

export interface PricingRates {
  paperSizeMultiplier: Record<PaperSize, number>;
  basePageRate: {
    bw: number; // PKR per side
    color: number; // PKR per side
  };
  gsmSurcharge: Record<PaperGsm, number>; // PKR surcharge per sheet
  doubleSidedDiscountMultiplier: number; // e.g. 0.95 (saving on sheets)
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
}

export interface CustomerOrderData {
  orderId: string;
  fullName: string;
  phone: string;
  email: string;
  city: string;
  deliveryAddress: string;
  specialInstructions?: string;
  paymentMethod: 'cod' | 'bank_transfer' | 'easypaisa_jazzcash';
  createdAt: string;
  pdfInfo?: PdfFileInfo;
  config: PrintJobConfig;
  pricing: PriceBreakdown;
  status: 'pending' | 'verified' | 'printing' | 'dispatched' | 'delivered';
}

export interface ProductCategory {
  id: string;
  name: string;
  tagline: string;
  iconName: string;
  startingPricePkr: number;
  description: string;
  features: string[];
  badge?: string;
}
