import React, { useState } from 'react';
import { Smartphone, QrCode, CreditCard, DollarSign, Check } from 'lucide-react';
import { usePOS } from '../../context/POSContext';

const MobileCheckout: React.FC = () => {
  const { state, dispatch } = usePOS();
  const [paymentMethod, setPaymentMethod] = useState('');
  const [processing, setProcessing] = useState(false);

  const subtotal = state.cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const tax = subtotal * 0.1;
  const total = subtotal + tax;

  const handlePayment = () => {
    setProcessing(true);
    setTimeout(() => {
      // Simulate successful payment
      const sale = {
        id: Date.now(),
        date: new Date().toISOString(),
        customerId: state.selectedCustomer?.id,
        items: state.cart.map(item => ({
          productId: item.product.id,
          productName: item.product.name,
          quantity: item.quantity,
          unitPrice: item.product.price,
          total: item.product.price * item.quantity
        })),
        subtotal,
        tax,
        discount: 0,
        total,
        paymentMethod,
        employeeId: state.currentUser?.id || 1,
        status: 'completed' as const
      };
      
      dispatch({ type: 'ADD_SALE', payload: sale });
      dispatch({ type: 'CLEAR_CART' });
      setProcessing(false);
      alert('Payment successful!');
    }, 2000);
  };

  return (
    <div className="animation-fade-in">
      <h2 className="h4 mb-4">
        <Smartphone size={24} className="me-2 text-success" />
        Mobile Checkout
      </h2>

      {/* Cart Summary - Mobile Optimized */}
      <div className="card border-0 shadow-sm mb-4">
        <div className="card-header bg-transparent">
          <h5 className="card-title mb-0">Order Summary</h5>
        </div>
        <div className="card-body">
          {state.cart.map((item, index) => (
            <div key={index} className="d-flex justify-content-between align-items-center py-2 border-bottom">
              <div>
                <h6 className="mb-0">{item.product.name}</h6>
                <small className="text-muted">Qty: {item.quantity}</small>
              </div>
              <span className="fw-bold">${(item.product.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
          
          <div className="mt-3 pt-3">
            <div className="d-flex justify-content-between">
              <span>Subtotal:</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="d-flex justify-content-between">
              <span>Tax:</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <hr />
            <div className="d-flex justify-content-between h5">
              <span>Total:</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Payment Options */}
      <div className="card border-0 shadow-sm mb-4">
        <div className="card-header bg-transparent">
          <h5 className="card-title mb-0">Payment Method</h5>
        </div>
        <div className="card-body">
          <div className="d-grid gap-2">
            <button
              className={`btn btn-outline-primary ${paymentMethod === 'cash' ? 'active' : ''}`}
              onClick={() => setPaymentMethod('cash')}
            >
              <DollarSign size={20} className="me-2" />
              Cash Payment
            </button>
            
            <button
              className={`btn btn-outline-primary ${paymentMethod === 'card' ? 'active' : ''}`}
              onClick={() => setPaymentMethod('card')}
            >
              <CreditCard size={20} className="me-2" />
              Card Payment
            </button>
            
            <button
              className={`btn btn-outline-primary ${paymentMethod === 'jazzcash' ? 'active' : ''}`}
              onClick={() => setPaymentMethod('jazzcash')}
            >
              <Smartphone size={20} className="me-2" />
              JazzCash
            </button>
            
            <button
              className={`btn btn-outline-primary ${paymentMethod === 'easypaisa' ? 'active' : ''}`}
              onClick={() => setPaymentMethod('easypaisa')}
            >
              <Smartphone size={20} className="me-2" />
              EasyPaisa
            </button>
            
            <button
              className={`btn btn-outline-primary ${paymentMethod === 'qr' ? 'active' : ''}`}
              onClick={() => setPaymentMethod('qr')}
            >
              <QrCode size={20} className="me-2" />
              QR Code Payment
            </button>
          </div>
        </div>
      </div>

      {/* Customer Info */}
      {state.selectedCustomer && (
        <div className="card border-0 shadow-sm mb-4">
          <div className="card-body">
            <h6 className="card-title">Customer Information</h6>
            <p className="mb-1"><strong>{state.selectedCustomer.name}</strong></p>
            <p className="mb-1 small text-muted">{state.selectedCustomer.email}</p>
            <div className="d-flex justify-content-between">
              <span className={`badge bg-${state.selectedCustomer.tier === 'Gold' ? 'warning' : 'secondary'}`}>
                {state.selectedCustomer.tier} Member
              </span>
              <span className="text-warning fw-bold">{state.selectedCustomer.loyaltyPoints} points</span>
            </div>
          </div>
        </div>
      )}

      {/* Process Payment */}
      <div className="d-grid gap-2">
        <button
          className="btn btn-success btn-lg"
          onClick={handlePayment}
          disabled={!paymentMethod || processing || state.cart.length === 0}
        >
          {processing ? (
            <>
              <span className="spinner-border spinner-border-sm me-2" />
              Processing...
            </>
          ) : (
            <>
              <Check size={20} className="me-2" />
              Complete Payment - ${total.toFixed(2)}
            </>
          )}
        </button>
        
        <button className="btn btn-outline-secondary">
          Cancel Transaction
        </button>
      </div>

      {/* Quick Actions */}
      <div className="row mt-4">
        <div className="col-6">
          <button className="btn btn-warning w-100">
            <QrCode size={16} className="me-2" />
            Show QR
          </button>
        </div>
        <div className="col-6">
          <button className="btn btn-info w-100">
            Print Receipt
          </button>
        </div>
      </div>
    </div>
  );
};

export default MobileCheckout;