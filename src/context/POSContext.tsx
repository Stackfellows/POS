import React, { createContext, useContext, useState, useReducer } from 'react';
import { Product, Customer, Sale, User } from '../types/index';
import { dummyProducts, dummyCustomers, dummySales } from '../data/dummyData';

interface POSState {
  products: Product[];
  customers: Customer[];
  sales: Sale[];
  currentUser: User | null;
  cart: Array<{ product: Product; quantity: number }>;
  selectedCustomer: Customer | null;
}

type POSAction = 
  | { type: 'ADD_TO_CART'; payload: { product: Product; quantity: number } }
  | { type: 'REMOVE_FROM_CART'; payload: number }
  | { type: 'UPDATE_QUANTITY'; payload: { index: number; quantity: number } }
  | { type: 'CLEAR_CART' }
  | { type: 'SET_CUSTOMER'; payload: Customer | null }
  | { type: 'ADD_SALE'; payload: Sale }
  | { type: 'UPDATE_STOCK'; payload: { productId: number; newStock: number } }
  | { type: 'LOGIN'; payload: User }
  | { type: 'LOGOUT' };

const initialState: POSState = {
  products: dummyProducts,
  customers: dummyCustomers,
  sales: dummySales,
  currentUser: null,
  cart: [],
  selectedCustomer: null,
};

function posReducer(state: POSState, action: POSAction): POSState {
  switch (action.type) {
    case 'ADD_TO_CART':
      const existingItem = state.cart.findIndex(item => item.product.id === action.payload.product.id);
      if (existingItem >= 0) {
        const updatedCart = [...state.cart];
        updatedCart[existingItem].quantity += action.payload.quantity;
        return { ...state, cart: updatedCart };
      }
      return { ...state, cart: [...state.cart, action.payload] };
    
    case 'REMOVE_FROM_CART':
      return { ...state, cart: state.cart.filter((_, index) => index !== action.payload) };
    
    case 'UPDATE_QUANTITY':
      const updatedCart = [...state.cart];
      updatedCart[action.payload.index].quantity = action.payload.quantity;
      return { ...state, cart: updatedCart };
    
    case 'CLEAR_CART':
      return { ...state, cart: [], selectedCustomer: null };
    
    case 'SET_CUSTOMER':
      return { ...state, selectedCustomer: action.payload };
    
    case 'ADD_SALE':
      return { ...state, sales: [action.payload, ...state.sales] };
    
    case 'UPDATE_STOCK':
      const updatedProducts = state.products.map(product =>
        product.id === action.payload.productId
          ? { ...product, stock: action.payload.newStock }
          : product
      );
      return { ...state, products: updatedProducts };
    
    case 'LOGIN':
      return { ...state, currentUser: action.payload };
    
    case 'LOGOUT':
      return { ...state, currentUser: null, cart: [], selectedCustomer: null };
    
    default:
      return state;
  }
}

interface POSContextType {
  state: POSState;
  dispatch: React.Dispatch<POSAction>;
}

const POSContext = createContext<POSContextType | undefined>(undefined);

export const POSProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(posReducer, initialState);

  return (
    <POSContext.Provider value={{ state, dispatch }}>
      {children}
    </POSContext.Provider>
  );
};

export const usePOS = () => {
  const context = useContext(POSContext);
  if (!context) {
    throw new Error('usePOS must be used within POSProvider');
  }
  return context;
};