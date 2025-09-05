import React, { useState } from 'react';
import { Receipt, Download, Mail, MessageSquare, Search } from 'lucide-react';
import { usePOS } from '../../context/POSContext';

const ReceiptViewer: React.FC = () => {
  const { state } = usePOS();
  const [selectedSale, setSelectedSale] = useState<number | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredSales = state.sales.filter(sale => {
    const customer = state.customers.find(c => c.id === sale.customerId);
    const customerName = customer?.name || 'Walk-in';
    const saleId = sale.id.toString();
    
    return customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
           saleId.includes(searchTerm);
  });

  const selectedSaleData = selectedSale ? state.sales.find(s => s.id === selectedSale) : null;
  const selectedCustomer = selectedSaleData?.customerId ? 
    state.customers.find(c => c.id === selectedSaleData.customerId) : null;

  const handleSendReceipt = (method: 'email' | 'sms') => {
    alert(`Receipt sent via ${method}!`);
  };

  return (
    <div className="animation-fade-in">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="h3 mb-0">
          <Receipt size={24} className="me-2 text-primary" />
          Digital Receipts
        </h2>
        <button className="btn btn-primary">
          <Download size={16} className="me-2" />
          Export All
        </button>
      </div>

      <div className="row">
        {/* Sales List */}
        <div className="col-lg-6">
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-transparent">
              <div className="input-group">
                <span className="input-group-text">
                  <Search size={16} />
                </span>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search receipts..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            <div className="card-body p-0">
              <div style={{ maxHeight: '600px', overflowY: 'auto' }}>
                {filteredSales.map((sale) => {
                  const customer = state.customers.find(c => c.id === sale.customerId);
                  return (
                    <div
                      key={sale.id}
                      className={`card border-0 m-2 cursor-pointer ${selectedSale === sale.id ? 'border-primary bg-primary bg-opacity-10' : ''}`}
                      onClick={() => setSelectedSale(selectedSale === sale.id ? null : sale.id)}
                    >
                      <div className="card-body py-3">
                        <div className="d-flex justify-content-between align-items-center">
                          <div>
                            <h6 className="mb-1">#{sale.id.toString().padStart(4, '0')}</h6>
                            <p className="mb-0 small text-muted">
                              {customer?.name || 'Walk-in Customer'}
                            </p>
                            <p className="mb-0 small text-muted">
                              {new Date(sale.date).toLocaleString()}
                            </p>
                          </div>
                          <div className="text-end">
                            <p className="mb-0 fw-bold">${sale.total.toFixed(2)}</p>
                            <span className={`badge bg-${sale.status === 'completed' ? 'success' : 'warning'}`}>
                              {sale.status}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Receipt Preview */}
        <div className="col-lg-6">
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-transparent">
              <div className="d-flex justify-content-between align-items-center">
                <h5 className="card-title mb-0">Receipt Preview</h5>
                {selectedSale && (
                  <div className="btn-group">
                    <button 
                      className="btn btn-sm btn-outline-primary"
                      onClick={() => handleSendReceipt('email')}
                    >
                      <Mail size={14} className="me-1" />
                      Email
                    </button>
                    <button 
                      className="btn btn-sm btn-outline-success"
                      onClick={() => handleSendReceipt('sms')}
                    >
                      <MessageSquare size={14} className="me-1" />
                      SMS
                    </button>
                    <button className="btn btn-sm btn-outline-secondary">
                      <Download size={14} className="me-1" />
                      PDF
                    </button>
                  </div>
                )}
              </div>
            </div>
            <div className="card-body">
              {!selectedSaleData ? (
                <div className="text-center py-5">
                  <Receipt size={48} className="text-muted mb-3" />
                  <p className="text-muted">Select a sale to view receipt</p>
                </div>
              ) : (
                <div className="receipt-preview" style={{ fontFamily: 'monospace', fontSize: '14px' }}>
                  <div className="text-center mb-4 pb-3 border-bottom">
                    <h4>POS STORE</h4>
                    <p className="mb-0 small">123 Main Street, City</p>
                    <p className="mb-0 small">Tel: (555) 123-4567</p>
                  </div>

                  <div className="mb-3">
                    <div className="row">
                      <div className="col-6">
                        <strong>Receipt #:</strong> {selectedSaleData.id.toString().padStart(4, '0')}
                      </div>
                      <div className="col-6">
                        <strong>Date:</strong> {new Date(selectedSaleData.date).toLocaleDateString()}
                      </div>
                    </div>
                    <div className="row">
                      <div className="col-6">
                        <strong>Customer:</strong> {selectedCustomer?.name || 'Walk-in'}
                      </div>
                      <div className="col-6">
                        <strong>Payment:</strong> {selectedSaleData.paymentMethod}
                      </div>
                    </div>
                  </div>

                  <div className="mb-3 pb-3 border-bottom">
                    <table className="table table-sm">
                      <thead>
                        <tr>
                          <th>Item</th>
                          <th>Qty</th>
                          <th>Price</th>
                          <th>Total</th>
                        </tr>
                      </thead>
                      <tbody>
                        {selectedSaleData.items.map((item, index) => (
                          <tr key={index}>
                            <td>{item.productName}</td>
                            <td>{item.quantity}</td>
                            <td>${item.unitPrice.toFixed(2)}</td>
                            <td>${item.total.toFixed(2)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="row">
                    <div className="col-8 offset-4">
                      <div className="d-flex justify-content-between">
                        <span>Subtotal:</span>
                        <span>${selectedSaleData.subtotal.toFixed(2)}</span>
                      </div>
                      <div className="d-flex justify-content-between">
                        <span>Tax:</span>
                        <span>${selectedSaleData.tax.toFixed(2)}</span>
                      </div>
                      {selectedSaleData.discount > 0 && (
                        <div className="d-flex justify-content-between text-success">
                          <span>Discount:</span>
                          <span>-${selectedSaleData.discount.toFixed(2)}</span>
                        </div>
                      )}
                      <hr />
                      <div className="d-flex justify-content-between h5">
                        <span>Total:</span>
                        <span>${selectedSaleData.total.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>

                  <div className="text-center mt-4 pt-3 border-top">
                    <p className="small text-muted">Thank you for your business!</p>
                    <p className="small text-muted">Visit again soon</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReceiptViewer;