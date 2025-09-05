import React, { useState } from 'react';
import { ShoppingCart, Plus, Minus, Trash2, User, CreditCard } from 'lucide-react';
import { usePOS } from '../../context/POSContext';
import PaymentOptions from '../payments/PaymentOptions';

const POSCheckout: React.FC = () => {
  const { state, dispatch } = usePOS();
  const [searchTerm, setSearchTerm] = useState('');
  const [showPayment, setShowPayment] = useState(false);

  const filteredProducts = state.products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const addToCart = (product: any) => {
    dispatch({ type: 'ADD_TO_CART', payload: { product, quantity: 1 } });
  };

  const updateQuantity = (index: number, quantity: number) => {
    if (quantity <= 0) {
      dispatch({ type: 'REMOVE_FROM_CART', payload: index });
    } else {
      dispatch({ type: 'UPDATE_QUANTITY', payload: { index, quantity } });
    }
  };

  const removeFromCart = (index: number) => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: index });
  };

  const subtotal = state.cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const tax = subtotal * 0.1;
  const total = subtotal + tax;

  if (showPayment) {
    return (
      <PaymentOptions
        total={total}
        onBack={() => setShowPayment(false)}
        onComplete={() => {
          dispatch({ type: 'CLEAR_CART' });
          setShowPayment(false);
        }}
      />
    );
  }

  return (
    <div className="animation-fade-in">
      <h2 className="h3 mb-4">
        <ShoppingCart size={24} className="me-2 text-primary" />
        POS Checkout
      </h2>

      <div className="row">
        {/* Product Selection */}
        <div className="col-lg-8">
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-transparent">
              <div className="row">
                <div className="col-md-8">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Search products..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <div className="col-md-4">
                  <select className="form-select">
                    <option>All Categories</option>
                    <option>Electronics</option>
                    <option>Beverages</option>
                    <option>Food</option>
                    <option>Accessories</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="card-body">
              <div className="product-grid">
                {filteredProducts.map((product) => (
                  <div key={product.id} className="card border h-100">
                    <div className="card-body text-center p-3">
                      <div className="bg-light rounded-circle d-inline-flex align-items-center justify-content-center mb-2" 
                           style={{ width: '50px', height: '50px' }}>
                        📦
                      </div>
                      <h6 className="card-title mb-1 small">{product.name}</h6>
                      <p className="text-muted small mb-2">{product.category}</p>
                      <p className="fw-bold mb-2">${product.price.toFixed(2)}</p>
                      <p className="small text-muted mb-2">Stock: {product.stock}</p>
                      <button
                        className="btn btn-sm btn-primary w-100"
                        onClick={() => addToCart(product)}
                        disabled={product.stock === 0}
                      >
                        {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Cart & Checkout */}
        <div className="col-lg-4">
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-transparent">
              <h5 className="card-title mb-0">
                <ShoppingCart size={20} className="me-2" />
                Cart ({state.cart.length} items)
              </h5>
            </div>
            <div className="card-body">
              {/* Customer Selection */}
              <div className="mb-3">
                <label className="form-label small">Customer</label>
                <div className="input-group">
                  <span className="input-group-text">
                    <User size={16} />
                  </span>
                  <select 
                    className="form-select"
                    value={state.selectedCustomer?.id || ''}
                    onChange={(e) => {
                      const customer = e.target.value ? 
                        state.customers.find(c => c.id === parseInt(e.target.value)) : null;
                      dispatch({ type: 'SET_CUSTOMER', payload: customer || null });
                    }}
                  >
                    <option value="">Walk-in Customer</option>
                    {state.customers.map(customer => (
                      <option key={customer.id} value={customer.id}>
                        {customer.name} ({customer.tier})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Cart Items */}
              <div className="mb-3" style={{ maxHeight: '300px', overflowY: 'auto' }}>
                {state.cart.length === 0 ? (
                  <div className="text-center py-4">
                    <ShoppingCart size={32} className="text-muted mb-2" />
                    <p className="text-muted">Cart is empty</p>
                  </div>
                ) : (
                  state.cart.map((item, index) => (
                    <div key={index} className="card mb-2">
                      <div className="card-body p-3">
                        <div className="d-flex justify-content-between align-items-center mb-2">
                          <h6 className="mb-0 small">{item.product.name}</h6>
                          <button
                            className="btn btn-sm btn-outline-danger"
                            onClick={() => removeFromCart(index)}
                          >
                            <Trash2 size={12} />
                          </button>
                        </div>
                        <div className="d-flex justify-content-between align-items-center">
                          <div className="btn-group">
                            <button
                              className="btn btn-sm btn-outline-secondary"
                              onClick={() => updateQuantity(index, item.quantity - 1)}
                            >
                              <Minus size={12} />
                            </button>
                            <span className="btn btn-sm btn-outline-secondary">{item.quantity}</span>
                            <button
                              className="btn btn-sm btn-outline-secondary"
                              onClick={() => updateQuantity(index, item.quantity + 1)}
                            >
                              <Plus size={12} />
                            </button>
                          </div>
                          <p className="mb-0 fw-bold">${(item.product.price * item.quantity).toFixed(2)}</p>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Totals */}
              {state.cart.length > 0 && (
                <>
                  <hr />
                  <div className="mb-3">
                    <div className="d-flex justify-content-between">
                      <span>Subtotal:</span>
                      <span>${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="d-flex justify-content-between">
                      <span>Tax (10%):</span>
                      <span>${tax.toFixed(2)}</span>
                    </div>
                    <hr />
                    <div className="d-flex justify-content-between h5">
                      <span>Total:</span>
                      <span>${total.toFixed(2)}</span>
                    </div>
                  </div>

                  <div className="d-grid gap-2">
                    <button
                      className="btn btn-primary"
                      onClick={() => setShowPayment(true)}
                    >
                      <CreditCard size={16} className="me-2" />
                      Proceed to Payment
                    </button>
                    <button
                      className="btn btn-outline-secondary"
                      onClick={() => dispatch({ type: 'CLEAR_CART' })}
                    >
                      Clear Cart
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default POSCheckout;