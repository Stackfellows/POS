import React, { useState } from 'react';
import { Package, Search, Plus, Edit, Trash2 } from 'lucide-react';
import { usePOS } from '../../context/POSContext';
import { Product } from '../../types';

const StockTracker: React.FC = () => {
  const { state, dispatch } = usePOS();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showAddModal, setShowAddModal] = useState(false);

  const categories = ['All', ...Array.from(new Set(state.products.map(p => p.category)))];
  
  const filteredProducts = state.products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleStockUpdate = (productId: number, newStock: number) => {
    dispatch({ type: 'UPDATE_STOCK', payload: { productId, newStock } });
  };

  const getStockStatus = (product: Product) => {
    if (product.stock === 0) return { text: 'Out of Stock', class: 'bg-danger' };
    if (product.stock <= product.lowStockThreshold) return { text: 'Low Stock', class: 'bg-warning' };
    return { text: 'In Stock', class: 'bg-success' };
  };

  return (
    <div className="animation-fade-in">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="h3 mb-0">
          <Package size={24} className="me-2 text-primary" />
          Stock Tracker
        </h2>
        <button 
          className="btn btn-primary"
          onClick={() => setShowAddModal(true)}
        >
          <Plus size={16} className="me-2" />
          Add Product
        </button>
      </div>

      {/* Filters */}
      <div className="row mb-4">
        <div className="col-md-6">
          <div className="input-group">
            <span className="input-group-text">
              <Search size={16} />
            </span>
            <input
              type="text"
              className="form-control"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
        <div className="col-md-3">
          <select 
            className="form-select"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            {categories.map(category => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Products Table */}
      <div className="card border-0 shadow-sm">
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-hover">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Current Stock</th>
                  <th>Status</th>
                  <th>Threshold</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredProducts.map((product) => {
                  const status = getStockStatus(product);
                  return (
                    <tr key={product.id}>
                      <td>
                        <div>
                          <h6 className="mb-0">{product.name}</h6>
                          <small className="text-muted">{product.barcode}</small>
                        </div>
                      </td>
                      <td>
                        <span className="badge bg-secondary">{product.category}</span>
                      </td>
                      <td className="fw-bold">${product.price.toFixed(2)}</td>
                      <td>
                        <input
                          type="number"
                          className="form-control form-control-sm"
                          style={{ width: '80px' }}
                          value={product.stock}
                          onChange={(e) => handleStockUpdate(product.id, parseInt(e.target.value) || 0)}
                        />
                      </td>
                      <td>
                        <span className={`badge ${status.class}`}>
                          {status.text}
                        </span>
                      </td>
                      <td>{product.lowStockThreshold}</td>
                      <td>
                        <div className="btn-group">
                          <button className="btn btn-sm btn-outline-primary">
                            <Edit size={14} />
                          </button>
                          <button className="btn btn-sm btn-outline-danger">
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StockTracker;