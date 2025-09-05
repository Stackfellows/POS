import React, { useState } from 'react';
import { History, User, Search, Calendar, Filter } from 'lucide-react';
import { usePOS } from '../../context/POSContext';

const PurchaseHistory: React.FC = () => {
  const { state } = usePOS();
  const [selectedCustomer, setSelectedCustomer] = useState<number | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [dateRange, setDateRange] = useState('all');

  const filteredCustomers = state.customers.filter(customer =>
    customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getCustomerSales = (customerId: number) => {
    return state.sales.filter(sale => sale.customerId === customerId);
  };

  const customer = selectedCustomer ? state.customers.find(c => c.id === selectedCustomer) : null;
  const customerSales = selectedCustomer ? getCustomerSales(selectedCustomer) : [];

  return (
    <div className="animation-fade-in">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="h3 mb-0">
          <History size={24} className="me-2 text-primary" />
          Purchase History
        </h2>
      </div>

      <div className="row">
        {/* Customer Selection */}
        <div className="col-lg-4">
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-transparent">
              <h5 className="card-title mb-0">Select Customer</h5>
            </div>
            <div className="card-body">
              <div className="input-group mb-3">
                <span className="input-group-text">
                  <Search size={16} />
                </span>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search customers..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              <div className="list-group list-group-flush" style={{ maxHeight: '400px', overflowY: 'auto' }}>
                {filteredCustomers.map((customer) => {
                  const sales = getCustomerSales(customer.id);
                  return (
                    <button
                      key={customer.id}
                      className={`list-group-item list-group-item-action border-0 ${selectedCustomer === customer.id ? 'active' : ''}`}
                      onClick={() => setSelectedCustomer(customer.id)}
                    >
                      <div className="d-flex justify-content-between align-items-center">
                        <div>
                          <h6 className="mb-1">{customer.name}</h6>
                          <p className="mb-1 small">{customer.email}</p>
                          <small className={`badge bg-${customer.tier === 'Gold' ? 'warning' : customer.tier === 'Silver' ? 'secondary' : 'dark'}`}>
                            {customer.tier}
                          </small>
                        </div>
                        <div className="text-end">
                          <p className="mb-0 small fw-bold">{sales.length} sales</p>
                          <p className="mb-0 small text-muted">{customer.loyaltyPoints} pts</p>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Purchase History */}
        <div className="col-lg-8">
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-transparent">
              <div className="d-flex justify-content-between align-items-center">
                <h5 className="card-title mb-0">
                  {customer ? `${customer.name}'s Purchase History` : 'Select a Customer'}
                </h5>
                {customer && (
                  <div className="btn-group">
                    <button className="btn btn-sm btn-outline-secondary">
                      <Calendar size={14} className="me-1" />
                      Filter Date
                    </button>
                    <button className="btn btn-sm btn-outline-secondary">
                      <Filter size={14} className="me-1" />
                      Filter Type
                    </button>
                  </div>
                )}
              </div>
            </div>
            <div className="card-body">
              {!customer ? (
                <div className="text-center py-5">
                  <User size={48} className="text-muted mb-3" />
                  <p className="text-muted">Select a customer to view their purchase history</p>
                </div>
              ) : (
                <>
                  {/* Customer Summary */}
                  <div className="row mb-4">
                    <div className="col-md-3">
                      <div className="text-center">
                        <h4 className="text-primary">${customer.totalPurchases.toFixed(2)}</h4>
                        <p className="mb-0 small text-muted">Total Spent</p>
                      </div>
                    </div>
                    <div className="col-md-3">
                      <div className="text-center">
                        <h4 className="text-success">{customerSales.length}</h4>
                        <p className="mb-0 small text-muted">Total Orders</p>
                      </div>
                    </div>
                    <div className="col-md-3">
                      <div className="text-center">
                        <h4 className="text-warning">{customer.loyaltyPoints}</h4>
                        <p className="mb-0 small text-muted">Loyalty Points</p>
                      </div>
                    </div>
                    <div className="col-md-3">
                      <div className="text-center">
                        <h4 className="text-info">
                          ${customerSales.length > 0 ? (customer.totalPurchases / customerSales.length).toFixed(2) : '0.00'}
                        </h4>
                        <p className="mb-0 small text-muted">Avg Order Value</p>
                      </div>
                    </div>
                  </div>

                  {/* Sales History */}
                  <div className="table-responsive">
                    <table className="table table-hover">
                      <thead>
                        <tr>
                          <th>Date</th>
                          <th>Order ID</th>
                          <th>Items</th>
                          <th>Payment Method</th>
                          <th>Total</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {customerSales.map((sale) => (
                          <tr key={sale.id}>
                            <td>{new Date(sale.date).toLocaleDateString()}</td>
                            <td>#{sale.id.toString().padStart(4, '0')}</td>
                            <td>
                              <div>
                                {sale.items.map((item, index) => (
                                  <div key={index} className="small">
                                    {item.quantity}x {item.productName}
                                  </div>
                                ))}
                              </div>
                            </td>
                            <td>
                              <span className="badge bg-secondary">{sale.paymentMethod}</span>
                            </td>
                            <td className="fw-bold">${sale.total.toFixed(2)}</td>
                            <td>
                              <span className={`badge bg-${sale.status === 'completed' ? 'success' : 'warning'}`}>
                                {sale.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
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

export default PurchaseHistory;