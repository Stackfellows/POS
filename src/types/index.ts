export interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
  category: string;
  barcode?: string;
  image?: string;
  lowStockThreshold: number;
  supplier?: string;
}

export interface Customer {
  id: number;
  name: string;
  email: string;
  phone: string;
  loyaltyPoints: number;
  totalPurchases: number;
  lastPurchase?: string;
  tier: 'Bronze' | 'Silver' | 'Gold' | 'Platinum';
}

export interface Sale {
  id: number;
  date: string;
  customerId?: number;
  items: Array<{
    productId: number;
    productName: string;
    quantity: number;
    unitPrice: number;
    total: number;
  }>;
  subtotal: number;
  tax: number;
  discount: number;
  total: number;
  paymentMethod: string;
  employeeId: number;
  status: 'completed' | 'pending' | 'refunded';
}

export interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'manager' | 'cashier';
  permissions: string[];
}

export interface StockAlert {
  id: number;
  productId: number;
  productName: string;
  currentStock: number;
  threshold: number;
  severity: 'low' | 'critical' | 'out';
}