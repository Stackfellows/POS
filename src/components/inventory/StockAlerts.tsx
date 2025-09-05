import React from 'react';
import { AlertTriangle, Package, RefreshCw } from 'lucide-react';
import { usePOS } from '../../context/POSContext';

const StockAlerts: React.FC = () => {
  const { state } = usePOS();

  const lowStockProducts = state.products.filter(p => p.stock <= p.lowStockThreshold);
  const outOfStockProducts = state.products.filter(p => p.stock === 0);
  const criticalStockProducts = state.products.filter(p => p.stock > 0 && p.stock <= p.lowStockThreshold / 2);

  const getAlertColor = (stock: number, threshold: number) => {
    if (stock === 0) return 'danger';
    if (stock <= threshold / 2) return 'warning';
    return 'info';
  };

  return (
    <div className="animation-fade-in">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="h3 mb-0">
          <AlertTriangle size={24} className="me-2 text-warning" />
          Stock Alerts
        </h2>
        <button className="btn btn-outline-secondary">
          <RefreshCw size={16} className="me-2" />
          Refresh
        </button>
      </div>

      {/* Alert Summary */}
      <div className="row mb-4">
        <div className="col-md-4">
          <div className="card border-danger">
            <div className="card-body text-center">
              <h3 className="text-danger">{outOfStockProducts.length}</h3>
              <p className="mb-0">Out of Stock</p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card border-warning">
            <div className="card-body text-center">
              <h3 className="text-warning">{criticalStockProducts.length}</h3>
              <p className="mb-0">Critical Level</p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card border-info">
            <div className="card-body text-center">
              <h3 className="text-info">{lowStockProducts.length}</h3>
              <p className="mb-0">Low Stock</p>
            </div>
          </div>
        </div>
      </div>

      {/* Alerts List */}
      <div className="card border-0 shadow-sm">
        <div className="card-header bg-transparent">
          <h5 className="card-title mb-0">Stock Alerts</h5>
        </div>
        <div className="card-body">
          {lowStockProducts.length === 0 ? (
            <div className="text-center py-4">
              <Package size={48} className="text-success mb-3" />
              <h5 className="text-success">All Good!</h5>
              <p className="text-muted">No stock alerts at this time.</p>
            </div>
          ) : (
            <div className="list-group list-group-flush">
              {lowStockProducts.map((product) => (
                <div key={product.id} className="list-group-item border-0 py-3">
                  <div className="d-flex justify-content-between align-items-center">
                    <div className="d-flex align-items-center">
                      <div className="me-3">
                        <span className={`badge bg-${getAlertColor(product.stock, product.lowStockThreshold)} rounded-pill`}>
                          {product.stock}
                        </span>
                      </div>
                      <div>
                        <h6 className="mb-1">{product.name}</h6>
                        <p className="mb-0 text-muted small">
                          Category: {product.category} | Threshold: {product.lowStockThreshold}
                        </p>
                        <p className="mb-0 text-muted small">
                          Supplier: {product.supplier || 'N/A'}
                        </p>
                      </div>
                    </div>
                    <div>
                      <button className="btn btn-sm btn-primary me-2">
                        Reorder
                      </button>
                      <button className="btn btn-sm btn-outline-secondary">
                        <Edit size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StockAlerts;