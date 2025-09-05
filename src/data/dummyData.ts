import { Product, Customer, Sale, User } from '../types';

export const dummyProducts: Product[] = [
  {
    id: 1,
    name: "Premium Coffee Beans",
    price: 24.99,
    stock: 150,
    category: "Beverages",
    barcode: "123456789012",
    lowStockThreshold: 20,
    supplier: "Coffee Co."
  },
  {
    id: 2,
    name: "Wireless Bluetooth Headphones",
    price: 89.99,
    stock: 5,
    category: "Electronics",
    barcode: "234567890123",
    lowStockThreshold: 10,
    supplier: "TechSupply Ltd"
  },
  {
    id: 3,
    name: "Organic Green Tea",
    price: 12.99,
    stock: 80,
    category: "Beverages",
    barcode: "345678901234",
    lowStockThreshold: 15,
    supplier: "Organic Farms"
  },
  {
    id: 4,
    name: "Smartphone Case",
    price: 19.99,
    stock: 2,
    category: "Accessories",
    barcode: "456789012345",
    lowStockThreshold: 5,
    supplier: "CaseMaster"
  },
  {
    id: 5,
    name: "Chocolate Cookies",
    price: 4.99,
    stock: 120,
    category: "Food",
    barcode: "567890123456",
    lowStockThreshold: 30,
    supplier: "Sweet Bakery"
  }
];

export const dummyCustomers: Customer[] = [
  {
    id: 1,
    name: "John Smith",
    email: "john@email.com",
    phone: "+1234567890",
    loyaltyPoints: 1250,
    totalPurchases: 2450.75,
    lastPurchase: "2025-01-15",
    tier: "Gold"
  },
  {
    id: 2,
    name: "Sarah Johnson",
    email: "sarah@email.com",
    phone: "+1234567891",
    loyaltyPoints: 850,
    totalPurchases: 1680.50,
    lastPurchase: "2025-01-14",
    tier: "Silver"
  },
  {
    id: 3,
    name: "Mike Davis",
    email: "mike@email.com",
    phone: "+1234567892",
    loyaltyPoints: 320,
    totalPurchases: 650.25,
    lastPurchase: "2025-01-13",
    tier: "Bronze"
  }
];

export const dummySales: Sale[] = [
  {
    id: 1,
    date: "2025-01-15T14:30:00Z",
    customerId: 1,
    items: [
      {
        productId: 1,
        productName: "Premium Coffee Beans",
        quantity: 2,
        unitPrice: 24.99,
        total: 49.98
      }
    ],
    subtotal: 49.98,
    tax: 4.99,
    discount: 0,
    total: 54.97,
    paymentMethod: "Credit Card",
    employeeId: 1,
    status: "completed"
  },
  {
    id: 2,
    date: "2025-01-15T11:15:00Z",
    customerId: 2,
    items: [
      {
        productId: 2,
        productName: "Wireless Bluetooth Headphones",
        quantity: 1,
        unitPrice: 89.99,
        total: 89.99
      },
      {
        productId: 4,
        productName: "Smartphone Case",
        quantity: 1,
        unitPrice: 19.99,
        total: 19.99
      }
    ],
    subtotal: 109.98,
    tax: 10.99,
    discount: 5.00,
    total: 115.97,
    paymentMethod: "JazzCash",
    employeeId: 2,
    status: "completed"
  }
];

export const dummyUsers: User[] = [
  {
    id: 1,
    name: "Admin User",
    email: "admin@pos.com",
    role: "admin",
    permissions: ["all"]
  },
  {
    id: 2,
    name: "Store Manager",
    email: "manager@pos.com",
    role: "manager",
    permissions: ["sales", "inventory", "reports", "customers"]
  },
  {
    id: 3,
    name: "Cashier One",
    email: "cashier@pos.com",
    role: "cashier",
    permissions: ["sales", "customers"]
  }
];