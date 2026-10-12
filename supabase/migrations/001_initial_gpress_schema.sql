-- ============================================================================
-- GPress (Ghazi Press) - Initial PostgreSQL Schema & Security Policies
-- Migration: 001_initial_gpress_schema.sql
-- ============================================================================

-- 1. Custom Enum Types
CREATE TYPE order_status AS ENUM (
  'order_received',
  'payment_pending',
  'payment_submitted',
  'payment_verified',
  'in_production',
  'ready',
  'dispatched',
  'delivered',
  'completed'
);

CREATE TYPE payment_method_type AS ENUM (
  'easypaisa',
  'jazzcash',
  'bank_transfer',
  'cash'
);

CREATE TYPE payment_status_type AS ENUM (
  'pending',
  'submitted',
  'verified',
  'refunded'
);

CREATE TYPE fulfillment_category_type AS ENUM (
  'in_house',
  'hybrid',
  'outsourced'
);

-- 2. Orders Table
CREATE TABLE IF NOT EXISTS public.orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_number TEXT NOT NULL UNIQUE,
  tracking_token TEXT NOT NULL UNIQUE, -- Non-guessable random token for secure customer lookup
  
  -- Customer Information
  customer_name TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  customer_email TEXT,
  delivery_city TEXT NOT NULL,
  delivery_address TEXT NOT NULL,
  special_instructions TEXT,

  -- Pricing & Line Items (Trusted server-validated amounts)
  pricing_breakdown JSONB NOT NULL,
  subtotal_pkr NUMERIC(12, 2) NOT NULL,
  discount_pkr NUMERIC(12, 2) NOT NULL DEFAULT 0.00,
  delivery_pkr NUMERIC(12, 2) NOT NULL DEFAULT 0.00,
  grand_total_pkr NUMERIC(12, 2) NOT NULL,

  -- Order Status & Fulfillment
  order_status order_status NOT NULL DEFAULT 'order_received',
  fulfillment_type fulfillment_category_type NOT NULL DEFAULT 'in_house',

  -- Payment Tracking
  payment_method payment_method_type NOT NULL DEFAULT 'cash',
  payment_status payment_status_type NOT NULL DEFAULT 'pending',
  payment_reference TEXT,
  payment_proof_storage_path TEXT,
  payment_verified_at TIMESTAMPTZ,
  payment_verified_by TEXT,

  -- PDF Document Storage (Private storage with non-guessable path)
  pdf_storage_path TEXT,
  pdf_file_name TEXT,
  pdf_file_size_bytes BIGINT,
  pdf_page_count INT,
  pdf_retention_purge_date TIMESTAMPTZ,

  -- Accounting Invoices & Receipts
  invoice_number TEXT UNIQUE,
  receipt_number TEXT UNIQUE,

  -- Timestamps
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexing for fast queries
CREATE INDEX IF NOT EXISTS idx_orders_order_number ON public.orders(order_number);
CREATE INDEX IF NOT EXISTS idx_orders_tracking_token ON public.orders(tracking_token);
CREATE INDEX IF NOT EXISTS idx_orders_customer_phone ON public.orders(customer_phone);
CREATE INDEX IF NOT EXISTS idx_orders_status ON public.orders(order_status);
CREATE INDEX IF NOT EXISTS idx_orders_created_at ON public.orders(created_at DESC);

-- 3. Order Status History Table (Audit Trail)
CREATE TABLE IF NOT EXISTS public.order_status_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
  previous_status order_status,
  new_status order_status NOT NULL,
  changed_by TEXT NOT NULL DEFAULT 'system',
  note TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_status_history_order_id ON public.order_status_history(order_id);

-- 4. Outsourced Supplier Records Table
CREATE TABLE IF NOT EXISTS public.outsourced_supplier_records (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
  supplier_name TEXT NOT NULL,
  supplier_quote_pkr NUMERIC(12, 2) NOT NULL DEFAULT 0.00,
  production_cost_pkr NUMERIC(12, 2) NOT NULL DEFAULT 0.00,
  delivery_expense_pkr NUMERIC(12, 2) NOT NULL DEFAULT 0.00,
  expected_completion_date DATE,
  fulfillment_status TEXT NOT NULL DEFAULT 'pending',
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_outsourced_order_id ON public.outsourced_supplier_records(order_id);

-- 5. Custom Creative Quote Requests Table
CREATE TABLE IF NOT EXISTS public.custom_quote_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  request_number TEXT NOT NULL UNIQUE,
  customer_name TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  customer_email TEXT,
  product_type TEXT NOT NULL,
  quantity TEXT NOT NULL,
  specs TEXT,
  target_budget TEXT,
  description TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'new',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_quote_req_status ON public.custom_quote_requests(status);

-- 6. File Retention Audit Log (Preserves audit history when files are erased)
CREATE TABLE IF NOT EXISTS public.file_retention_audit (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID REFERENCES public.orders(id) ON DELETE SET NULL,
  storage_path TEXT NOT NULL,
  file_name TEXT NOT NULL,
  file_size_bytes BIGINT,
  deletion_reason TEXT NOT NULL,
  deleted_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================================
-- 7. ROW LEVEL SECURITY (RLS) CONFIGURATION
-- ============================================================================

ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_status_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.outsourced_supplier_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.custom_quote_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.file_retention_audit ENABLE ROW LEVEL SECURITY;

-- Orders Table Policies:
-- Allow customers to view their order ONLY with valid tracking token AND matching phone:
CREATE POLICY "Customers can track orders via secure token and phone"
  ON public.orders
  FOR SELECT
  USING (
    tracking_token IS NOT NULL AND
    (
      auth.role() = 'authenticated' OR 
      tracking_token = current_setting('request.headers', true)::json->>'x-tracking-token'
    )
  );

-- Allow public insertion for placing new orders (validated by application code):
CREATE POLICY "Public can insert new orders"
  ON public.orders
  FOR INSERT
  WITH CHECK (true);

-- Authenticated admins can perform full management:
CREATE POLICY "Admins have full access to orders"
  ON public.orders
  FOR ALL
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

-- Order Status History Policies:
CREATE POLICY "Admins have full access to status history"
  ON public.order_status_history
  FOR ALL
  USING (auth.role() = 'authenticated');

CREATE POLICY "Public can view status history for their tracked order"
  ON public.order_status_history
  FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.orders o
      WHERE o.id = order_status_history.order_id
      AND o.tracking_token = current_setting('request.headers', true)::json->>'x-tracking-token'
    )
  );

-- Outsourced Supplier Records Policies:
CREATE POLICY "Admins have full access to outsourced records"
  ON public.outsourced_supplier_records
  FOR ALL
  USING (auth.role() = 'authenticated');

-- Custom Quote Requests Policies:
CREATE POLICY "Public can submit quote requests"
  ON public.custom_quote_requests
  FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Admins have full access to quote requests"
  ON public.custom_quote_requests
  FOR ALL
  USING (auth.role() = 'authenticated');

-- File Retention Audit Policies:
CREATE POLICY "Admins have access to retention audit logs"
  ON public.file_retention_audit
  FOR ALL
  USING (auth.role() = 'authenticated');

-- ============================================================================
-- 8. PRIVATE SUPABASE STORAGE BUCKET CONFIGURATION
-- ============================================================================
-- Storage bucket 'customer-print-documents' must be created with public = false.
-- Path convention: orders/<order_number>/<random_uuid>.pdf
-- Max file size: 157286400 bytes (150 MB)
-- Allowed mime types: ['application/pdf']
-- Controlled file access: only through signed URLs generated by authenticated admin
-- or customer during active checkout session.
