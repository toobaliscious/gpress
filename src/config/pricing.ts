import { PricingRates, PaperSize, PaperGsm } from '../types';

export const DEFAULT_PRICING_RATES: PricingRates = {
  paperSizeMultiplier: {
    a4: 1.0,
    a5: 0.65,
    a3: 2.1,
    legal: 1.15,
    letter: 1.0,
  },
  basePageRate: {
    bw: 4.5, // Rs. 4.50 per B&W side
    color: 18.0, // Rs. 18.00 per full-color side
  },
  gsmSurcharge: {
    '75gsm_standard': 0.0,
    '80gsm_premium': 1.2,
    '100gsm_executive': 3.5,
    '120gsm_heavy': 6.0,
    '250gsm_card': 12.0,
    '300gsm_art_card': 16.0,
  },
  doubleSidedDiscountMultiplier: 0.95, // 5% discount per side for double-sided print
  bindingRates: {
    none: {
      basePrice: 0,
      name: 'No Binding (Loose Sheets)',
      description: 'Packed neatly in protective plastic envelope',
    },
    staple_corner: {
      basePrice: 20,
      name: 'Corner Staple',
      description: 'Single heavy-duty corner staple for handouts & tests',
    },
    staple_side: {
      basePrice: 50,
      name: 'Side Stitch / Booklet',
      description: 'Clean booklet saddle-stitch for pamphlets & manuals',
    },
    spiral: {
      basePrice: 120,
      name: 'Plastic Spiral Coil',
      description: 'Includes clear PVC front & black frosted back covers',
    },
    wire_o: {
      basePrice: 220,
      name: 'Metal Wire-O Binding',
      description: 'Premium dual-loop wire binding for client presentations',
    },
    tape: {
      basePrice: 90,
      name: 'Cloth Strip / Tape Binding',
      description: 'Durable taped spine with transparent front cover',
    },
    hardcover_thesis: {
      basePrice: 750,
      name: 'Hardcover Thesis Binding (HEC Approved)',
      description: 'Gold/silver embossed lettering on leatherette cover (Standard university format)',
    },
    thermal_soft: {
      basePrice: 350,
      name: 'Thermal Softcover (Perfect Bound)',
      description: 'Book-style glued square spine with full-color card cover',
    },
  },
  laminationRates: {
    none: {
      pricePerCover: 0,
      name: 'No Lamination',
    },
    gloss: {
      pricePerCover: 60,
      name: 'Gloss Lamination',
    },
    matte: {
      pricePerCover: 80,
      name: 'Matte Lamination (Anti-glare)',
    },
    soft_touch: {
      pricePerCover: 140,
      name: 'Soft-Touch Velvet Touch',
    },
  },
  bulkDiscounts: [
    { minCopies: 10, discountPercent: 15 },
    { minCopies: 5, discountPercent: 10 },
    { minCopies: 3, discountPercent: 5 },
  ],
  urgentSurchargePercent: 20,
};

export const PAPER_SIZE_OPTIONS: { id: PaperSize; label: string; dimensions: string; popular?: boolean }[] = [
  { id: 'a4', label: 'A4', dimensions: '210 x 297 mm (Standard Document)', popular: true },
  { id: 'letter', label: 'Letter', dimensions: '8.5 x 11 in (US Standard)' },
  { id: 'legal', label: 'Legal', dimensions: '8.5 x 14 in (Official Stamp & Deeds)' },
  { id: 'a5', label: 'A5', dimensions: '148 x 210 mm (Pocket Notebook / Booklet)' },
  { id: 'a3', label: 'A3', dimensions: '297 x 420 mm (Architectural / Posters)' },
];

export const PAPER_GSM_OPTIONS: { id: PaperGsm; label: string; description: string; bestFor: string }[] = [
  {
    id: '75gsm_standard',
    label: '75 GSM Standard Paper',
    description: 'High quality multi-purpose white paper',
    bestFor: 'Daily documents, school notes, official letters',
  },
  {
    id: '80gsm_premium',
    label: '80 GSM Premium Paper (Double A / HP)',
    description: 'Extra bright white, zero bleed-through',
    bestFor: 'Reports, business presentations, double-sided prints',
  },
  {
    id: '100gsm_executive',
    label: '100 GSM Executive Bond',
    description: 'Luxurious smooth texture, heavy feel',
    bestFor: 'Final thesis copies, corporate proposals, certificates',
  },
  {
    id: '120gsm_heavy',
    label: '120 GSM Heavy Smooth',
    description: 'Crisp opaque stock, vibrant color hold',
    bestFor: 'Flyers, portfolios, photo-heavy presentations',
  },
  {
    id: '250gsm_card',
    label: '250 GSM Cardstock',
    description: 'Sturdy card sheet with solid rigidity',
    bestFor: 'Report cover pages, invitation cards, flashcards',
  },
  {
    id: '300gsm_art_card',
    label: '300 GSM Heavy Art Card',
    description: 'Ultra-stiff premium cardstock',
    bestFor: 'Covers, business cards, table tents',
  },
];
