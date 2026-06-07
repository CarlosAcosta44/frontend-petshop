// ── Auth ─────────────────────────────────────────────────────────────────────

export interface User {
  id: number;
  username: string;
  email: string;
  first_name: string;
  last_name: string;
  role: "admin" | "employee";
  is_active: boolean;
}

export interface AuthTokens {
  access: string;
  refresh: string;
}

export interface LoginCredentials {
  username: string;
  password: string;
}

// ── Category ──────────────────────────────────────────────────────────────────

export interface Category {
  id: number;
  name: string;
  description: string;
  icon: string;
  created_at: string;
  products_count?: number;
}

// ── Supplier ──────────────────────────────────────────────────────────────────

export interface Supplier {
  id: number;
  name: string;
  contact_name: string;
  phone: string;
  email: string;
  address: string;
  created_at: string;
}

// ── Product ───────────────────────────────────────────────────────────────────

export type StockStatus = "available" | "low_stock" | "out_of_stock";

export interface Product {
  id: number;
  name: string;
  description: string;
  sku: string;
  category: Category;
  supplier: Supplier;
  price: string;
  cost: string;
  stock: number;
  min_stock: number;
  image: string | null;
  is_active: boolean;
  stock_status: StockStatus;
  created_at: string;
  updated_at: string;
}

// ── Stock Movement ────────────────────────────────────────────────────────────

export type MovementType = "entrada" | "salida" | "ajuste";

export interface StockMovement {
  id: number;
  product: number;
  product_name: string;
  type: MovementType;
  quantity: number;
  reason: string;
  notes: string;
  created_at: string;
  created_by: number;
  created_by_name: string;
}

// ── Sale ──────────────────────────────────────────────────────────────────────

export interface SaleItem {
  id: number;
  product: number;
  product_name: string;
  quantity: number;
  unit_price: string;
  subtotal: string;
}

export interface Sale {
  id: number;
  date: string;
  total: string;
  notes: string;
  created_by: number;
  created_by_name: string;
  items: SaleItem[];
  created_at: string;
}

// ── Dashboard / Reports ───────────────────────────────────────────────────────

export interface DashboardStats {
  total_products: number;
  total_categories: number;
  total_suppliers: number;
  total_sales_month: number;
  revenue_month: string;
  inventory_value: string;
  low_stock_count: number;
  out_of_stock_count: number;
}

export interface SalesByMonth {
  month: string;
  total: number;
  count: number;
}

export interface TopProduct {
  product__name: string;
  total_sold: number;
  revenue: number;
}

// ── Pagination ────────────────────────────────────────────────────────────────

export interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}
