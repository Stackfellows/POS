import React, { useState } from 'react';
import { QrCode, Camera, CheckCircle, X, Search } from 'lucide-react';
import { usePOS } from '../../context/POSContext';

const QRScanner: React.FC = () => {
  const { state, dispatch } = usePOS();
  const [isScanning, setIsScanning] = useState(false);
  const [scannedCode, setScannedCode] = useState('');
  const [foundProduct, setFoundProduct] = useState<any>(null);

  const simulateQRScan = () => {
    setIsScanning(true);
    
    // Simulate camera scanning
    setTimeout(() => {
      const randomProduct = state.products[Math.floor(Math.random() * state.products.length)];
      setScannedCode(randomProduct.barcode || '123456789');
      setFoundProduct(randomProduct);
      setIsScanning(false);
    }, 3000);
  };

  const addScannedToCart = () => {
    if (foundProduct) {
      dispatch({ type: 'ADD_TO_CART', payload: { product: foundProduct, quantity: 1 } });
      setFoundProduct(null);
      setScannedCode('');
    }
  };

  const resetScanner = () => {
    setIsScanning(false);
    setScannedCode('');
    setFoundProduct(null);
  };

  return (
    <div className="animation-fade-in">
      <h2 className="h4 mb-4">
        <QrCode size={24} className="me-2 text-info" />
        QR Code Scanner
      </h2>

      {/* Scanner Interface */}
      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body text-center">
          {!isScanning && !foundProduct && (
            <>
              <div className="bg-info bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-4"
                   style={{ width: '120px', height: '120px' }}>
                <QrCode size={60} className="text-info" />
              </div>
              <h5>Ready to Scan</h5>
              <p className="text-muted mb-4">Position QR code or barcode within the frame</p>
              <button
                className="btn btn-primary btn-lg"
                onClick={simulateQRScan}
              >
                <Camera size={20} className="me-2" />
                Start Scanning
              </button>
            </>
          )}

          {isScanning && (
            <>
              <div className="bg-primary bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-4"
                   style={{ width: '120px', height: '120px' }}>
                <div className="spinner-border text-primary" style={{ width: '3rem', height: '3rem' }}>
                  <span className="visually-hidden">Scanning...</span>
                </div>
              </div>
              <h5>Scanning...</h5>
              <p className="text-muted mb-4">Hold steady, scanning in progress</p>
              <button
                className="btn btn-outline-secondary"
                onClick={resetScanner}
              >
                <X size={16} className="me-2" />
                Cancel
              </button>
            </>
          )}

          {foundProduct && (
            <>
              <div className="bg-success bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-4"
                   style={{ width: '120px', height: '120px' }}>
                <CheckCircle size={60} className="text-success" />
              </div>
              <h5 className="text-success">Product Found!</h5>
              
              <div className="card border-success mt-3">
                <div className="card-body">
                  <h6 className="card-title">{foundProduct.name}</h6>
                  <p className="text-muted">{foundProduct.category}</p>
                  <div className="row">
                    <div className="col-6">
                      <p className="mb-0 fw-bold text-success">${foundProduct.price.toFixed(2)}</p>
                      <small className="text-muted">Price</small>
                    </div>
                    <div className="col-6">
                      <p className="mb-0 fw-bold">{foundProduct.stock}</p>
                      <small className="text-muted">In Stock</small>
                    </div>
                  </div>
                </div>
              </div>

              <div className="d-grid gap-2 mt-3">
                <button
                  className="btn btn-success"
                  onClick={addScannedToCart}
                  disabled={foundProduct.stock === 0}
                >
                  <CheckCircle size={16} className="me-2" />
                  {foundProduct.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                </button>
                <button
                  className="btn btn-outline-primary"
                  onClick={simulateQRScan}
                >
                  Scan Another
                </button>
                <button
                  className="btn btn-outline-secondary"
                  onClick={resetScanner}
                >
                  Close Scanner
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Manual Barcode Entry */}
      <div className="card border-0 shadow-sm mb-4">
        <div className="card-header bg-transparent">
          <h5 className="card-title mb-0">
            <Search size={20} className="me-2" />
            Manual Entry
          </h5>
        </div>
        <div className="card-body">
          <div className="input-group">
            <input
              type="text"
              className="form-control"
              placeholder="Enter barcode manually..."
              value={scannedCode}
              onChange={(e) => setScannedCode(e.target.value)}
            />
            <button 
              className="btn btn-primary"
              onClick={() => {
                const product = state.products.find(p => p.barcode === scannedCode);
                if (product) {
                  setFoundProduct(product);
                } else {
                  alert('Product not found');
                }
              }}
            >
              Search
            </button>
          </div>
        </div>
      </div>

      {/* Current Cart */}
      <div className="card border-0 shadow-sm">
        <div className="card-header bg-transparent">
          <h5 className="card-title mb-0">Current Cart ({state.cart.length} items)</h5>
        </div>
        <div className="card-body">
          {state.cart.length === 0 ? (
            <div className="text-center py-4">
              <p className="text-muted">Cart is empty</p>
            </div>
          ) : (
            <>
              {state.cart.map((item, index) => (
                <div key={index} className="d-flex justify-content-between align-items-center py-2 border-bottom">
                  <div>
                    <h6 className="mb-0">{item.product.name}</h6>
                    <small className="text-muted">Qty: {item.quantity} × ${item.product.price.toFixed(2)}</small>
                  </div>
                  <span className="fw-bold">${(item.product.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
              
              <div className="mt-3 pt-3">
                <div className="d-flex justify-content-between h5">
                  <span>Total:</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default QRScanner;