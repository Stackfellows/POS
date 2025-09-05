import React, { useState } from 'react';
import { RefreshCw, Send, CheckCircle, Clock } from 'lucide-react';
import { usePOS } from '../../context/POSContext';

const AutoReorder: React.FC = () => {
  const { state } = usePOS();
  const [reorderStatus, setReorderStatus] = useState<{[key: number]: 'pending' | 'sent' | 'delivered'}>({});

  const lowStockProducts = state.products.filter(p => p.stock <= p.lowStockThreshold);

  const handleReorder = (productId: number, quantity: number) => {
    setReorderStatus(prev => ({ ...prev, [productId]: 'pending' }));
    
    // Simulate API call
    setTimeout(() => {
      setReorderStatus(prev => ({ ...prev, [productId]: 'sent' }));
    }, 2000);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending': return <Clock size={16} className="text-warning" />;
      case 'sent': return <Send size={16} className="text-info" />;
      case 'delivered': return <CheckCircle size={16} className="text-success" />;
      default: return null;
    }
  };

  return (
    <div className="animation-fade-in">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="h3 mb-0">
          <RefreshCw size={24} className="me-2 text-primary" />
          Auto Reorder
        </h2>
        <div className="btn-group">
          <button className="btn btn-outline-primary">
            Configure Rules
          </button>
          <button className="btn btn-primary">
            Bulk Reorder
          </button>
        </div>
      </div>

      {/* Reorder Settings */}
      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body">
          <h5 className="card-title">Reorder Settings</h5>
          <div className="row">
            <div className="col-md-4">
              <div className="form-check form-switch">
                <input className="form-check-input" type="checkbox" id="autoReorder" defaultChecked />
                <label className="form-check-label" htmlFor="autoReorder">
                  Enable Auto Reorder
                </label>
              </div>
            </div>
            <div className="col-md-4">
              <label className="form-label">Reorder Multiplier</label>
              <select className="form-select">
                <option value="2">2x Threshold</option>
                <option value="3">3x Threshold</option>
                <option value="5">5x Threshold</option>
              </select>
            </div>
            <div className="col-md-4">
              <label className="form-label">Auto-send to Supplier</label>
              <select className="form-select">
                <option>Email Only</option>
                <option>Email + SMS</option>
                <option>Manual Review</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Products Needing Reorder */}
      <div className="card border-0 shadow-sm">
        <div className="card-header bg-transparent">
          <h5 className="card-title mb-0">Products Needing Reorder</h5>
        </div>
        <div className="card-body">
          {lowStockProducts.length === 0 ? (
            <div className="text-center py-4">
              <CheckCircle size={48} className="text-success mb-3" />
              <h5 className="text-success">All Stock Levels Good</h5>
              <p className="text-muted">No products need reordering at this time.</p>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Current Stock</th>
                    <th>Threshold</th>
                    <th>Suggested Order</th>
                    <th>Supplier</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {lowStockProducts.map((product) => {
                    const suggestedOrder = product.lowStockThreshold * 3;
                    const status = reorderStatus[product.id];
                    
                    return (
                      <tr key={product.id}>
                        <td>
                          <div>
                            <h6 className="mb-0">{product.name}</h6>
                            <small className="text-muted">{product.category}</small>
                          </div>
                        </td>
                        <td>
                          <span className={`badge ${product.stock === 0 ? 'bg-danger' : 'bg-warning'}`}>
                            {product.stock} units
                          </span>
                        </td>
                        <td>{product.lowStockThreshold}</td>
                        <td className="fw-bold">{suggestedOrder} units</td>
                        <td>{product.supplier || 'Not Set'}</td>
                        <td>
                          {status ? (
                            <div className="d-flex align-items-center">
                              {getStatusIcon(status)}
                              <span className="ms-2 text-capitalize">{status}</span>
                            </div>
                          ) : (
                            <span className="text-muted">Ready to order</span>
                          )}
                        </td>
                        <td>
                          <button
                            className="btn btn-sm btn-primary"
                            onClick={() => handleReorder(product.id, suggestedOrder)}
                            disabled={!!status}
                          >
                            {status ? 'Ordered' : 'Reorder'}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AutoReorder;