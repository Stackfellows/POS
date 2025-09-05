import React, { useState } from 'react';
import { CreditCard, Smartphone, QrCode, DollarSign, ArrowLeft } from 'lucide-react';

interface PaymentOptionsProps {
  total: number;
  onBack: () => void;
  onComplete: () => void;
}

const PaymentOptions: React.FC<PaymentOptionsProps> = ({ total, onBack, onComplete }) => {
  const [selectedMethod, setSelectedMethod] = useState('');
  const [processing, setProcessing] = useState(false);
  const [showContactless, setShowContactless] = useState(false);

  const paymentMethods = [
    { id: 'cash', name: 'Cash', icon: DollarSign, color: 'success' },
    { id: 'card', name: 'Credit/Debit Card', icon: CreditCard, color: 'primary' },
    { id: 'jazzcash', name: 'JazzCash', icon: Smartphone, color: 'danger' },
    { id: 'easypaisa', name: 'EasyPaisa', icon: Smartphone, color: 'info' },
    { id: 'qr', name: 'QR Code', icon: QrCode, color: 'warning' },
  ];

  const handlePayment = () => {
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      onComplete();
    }, 2000);
  };

  const handleContactlessPayment = () => {
    setShowContactless(true);
  };

  if (showContactless) {
    return (
      <div className="animation-fade-in">
        <div className="card border-0 shadow-sm">
          <div className="card-header bg-transparent">
            <div className="d-flex align-items-center">
              <button className="btn btn-sm btn-outline-secondary me-3" onClick={() => setShowContactless(false)}>
                <ArrowLeft size={16} />
              </button>
              <h5 className="card-title mb-0">Contactless Payment</h5>
            </div>
          </div>
          <div className="card-body text-center">
            <div className="mb-4">
              <div className="bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                   style={{ width: '120px', height: '120px' }}>
                <QrCode size={60} />
              </div>
              <h4>Scan QR Code</h4>
              <p className="text-muted">Customer can scan this QR code to pay ${total.toFixed(2)}</p>
            </div>
            
            <div className="border rounded p-4 mb-4" style={{ backgroundColor: '#f8f9fa' }}>
              <div className="display-1 text-center mb-3">📱</div>
              <p className="small text-muted">
                QR Code will appear here<br />
                Payment ID: POS-{Date.now()}
              </p>
            </div>

            <div className="d-grid gap-2">
              <button className="btn btn-success" onClick={handlePayment}>
                Payment Received
              </button>
              <button className="btn btn-outline-secondary" onClick={() => setShowContactless(false)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="animation-fade-in">
      <div className="card border-0 shadow-sm">
        <div className="card-header bg-transparent">
          <div className="d-flex align-items-center">
            <button className="btn btn-sm btn-outline-secondary me-3" onClick={onBack}>
              <ArrowLeft size={16} />
            </button>
            <h5 className="card-title mb-0">Payment Options</h5>
          </div>
        </div>
        <div className="card-body">
          {/* Payment Amount */}
          <div className="text-center mb-4 p-4 bg-light rounded">
            <h2 className="display-4 text-primary mb-2">${total.toFixed(2)}</h2>
            <p className="text-muted">Total Amount</p>
          </div>

          {/* Payment Methods */}
          <div className="row mb-4">
            {paymentMethods.map((method) => (
              <div key={method.id} className="col-md-6 mb-3">
                <div
                  className={`card border cursor-pointer h-100 ${selectedMethod === method.id ? `border-${method.color} bg-${method.color} bg-opacity-10` : ''}`}
                  onClick={() => setSelectedMethod(method.id)}
                >
                  <div className="card-body text-center">
                    <method.icon size={32} className={`text-${method.color} mb-2`} />
                    <h6 className="card-title">{method.name}</h6>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Cash Payment Details */}
          {selectedMethod === 'cash' && (
            <div className="card border-success mb-3">
              <div className="card-body">
                <h6>Cash Payment</h6>
                <div className="row">
                  <div className="col-6">
                    <label className="form-label">Amount Received</label>
                    <input type="number" className="form-control" step="0.01" min={total} />
                  </div>
                  <div className="col-6">
                    <label className="form-label">Change</label>
                    <input type="text" className="form-control" readOnly placeholder="$0.00" />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Quick Actions */}
          <div className="row mb-4">
            <div className="col-6">
              <button className="btn btn-warning w-100" onClick={handleContactlessPayment}>
                <QrCode size={16} className="me-2" />
                Contactless Pay
              </button>
            </div>
            <div className="col-6">
              <button className="btn btn-info w-100">
                <Smartphone size={16} className="me-2" />
                Mobile Wallet
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="d-grid gap-2">
            <button
              className="btn btn-success btn-lg"
              onClick={handlePayment}
              disabled={!selectedMethod || processing}
            >
              {processing ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" />
                  Processing Payment...
                </>
              ) : (
                `Complete Payment - $${total.toFixed(2)}`
              )}
            </button>
            <button className="btn btn-outline-secondary" onClick={onBack}>
              Back to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentOptions;