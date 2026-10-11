# PrintOS 🖨️🇵🇰

**PrintOS** is an automated web platform and printing engine for digital/offset printing and personalized products in Pakistan.

---

## Key Features

- **⚡ Instant PDF Page Counting**: Parses uploaded PDF files directly in the browser using `pdf-lib` in milliseconds. Zero server leaks during calculation.
- **💰 Live Pakistani Rupee (PKR) Quoting**: Transparent real-time pricing breakdown including page rates, paper stock GSM surcharges, binding, lamination, and delivery fees.
- **🎓 HEC-Compliant Thesis Hardcover Binding**: Custom gold/silver hot foil stamping on leatherette covers following Pakistani university specifications (NUST, LUMS, FAST, IBA, COMSATS, UET, etc.).
- **📦 City-Specific Pakistani Shipping**: Dynamic rates for Lahore, Karachi, Islamabad, Rawalpindi, Peshawar, Quetta, Faisalabad, and nationwide courier delivery via TCS, Leopards, and Trax.
- **💬 Direct WhatsApp Order Integration**: Instant one-click order handover with pre-formatted specs, breakdown, and unique reference ID (`#POS-XXXXXX`).
- **🚚 Cash on Delivery (COD) & Raast**: Built for the Pakistani ecommerce ecosystem, supporting COD, Direct Bank Transfer (IBFT/Raast), and mobile wallets (EasyPaisa & JazzCash).

---

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite 6
- **Styling**: Tailwind CSS 3.4 with custom glassmorphism and modern color palette
- **PDF Engine**: `pdf-lib` (pure browser-side ArrayBuffer parsing)
- **Icons**: Lucide React
- **Testing**: Vitest
- **Backend / Storage Architecture**: Supabase PostgreSQL & Private Storage ready
- **Hosting Target**: Cloudflare Pages / Vercel

---

## Getting Started

### Prerequisites

- Node.js (v18+)
- npm (v9+)

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd printos

# Install dependencies
npm install

# Start local development server
npm run dev
```

The app will start at `http://localhost:3000`.

### Running Tests

```bash
# Run unit test suite
npm run test
```

### Production Build

```bash
# Type check and build bundle
npm run build

# Preview production build locally
npm run preview
```

---

## Configuration

Pricing rates and Pakistani city delivery options are configurable in:
- `src/config/pricing.ts` - Page rates, binding costs, paper GSM surcharges, bulk discount tiers.
- `src/config/cities.ts` - Major Pakistani cities and courier shipping rates.
- `src/config/products.ts` - Product catalog categories and specifications.

Environment variables can be configured in `.env`:
```env
VITE_APP_NAME=PrintOS
VITE_SUPPORT_WHATSAPP=+923001234567
VITE_SUPPORT_EMAIL=support@printos.pk
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
```

---

## License

Private & Confidential — Built for PrintOS Pakistan.
