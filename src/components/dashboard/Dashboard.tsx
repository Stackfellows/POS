import React from 'react';
import { TrendingUp, Users, Package, DollarSign, ShoppingCart, AlertTriangle } from 'lucide-react';
import { usePOS } from '../../context/POSContext';

const Dashboard: React.FC = () => {
  const { state } = usePOS();

  const todaysSales = state.sales.filter(sale => {
    const today = new Date().toDateString();
    return new Date(sale.date).toDateString() === today;
  });

  const todaysRevenue = todaysSales.reduce((sum, sale) => sum + sale.total, 0);
  const lowStockProducts = state.products.filter(p => p.stock <= p.lowStockThreshold);

  const stats = [
    {
      title: "Today's Revenue",
      value: `$${todaysRevenue.toFixed(2)}`,
      icon: DollarSign,
      color: 'success',
      change: '+12.5%'
    },
    {
      title: "Sales Count",
      value: todaysSales.length.toString(),
      icon: ShoppingCart,
      color: 'primary',
      change: '+8.2%'
    },
    {
      title: "Active Customers",
      value: state.customers.length.toString(),
      icon: Users,
      color: 'info',
      change: '+3.1%'
    },
    {
      title: "Low Stock Items",
      value: lowStockProducts.length.toString(),
      icon: AlertTriangle,
      color: 'warning',
      change: '-2 items'
    }
  ];

  return (
    <div className="animation-fade-in">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="h2 mb-0">Dashboard</h1>
        <div className="text-muted">
          <TrendingUp size={20} className="me-2" />
          Real-time Overview
        </div>
      </div>

      {/* Stats Cards */}
      <div className="row mb-4">
        {stats.map((stat, index) => (
          <div key={index} className="col-xl-3 col-md-6 mb-3">
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body">
                <div className="d-flex align-items-center">
                  <div className={`rounded-circle bg-${stat.color} bg-opacity-10 p-3 me-3`}>
                    <stat.icon size={24} className={`text-${stat.color}`} />
                  </div>
                  <div className="flex-grow-1">
                    <p className="text-muted mb-1 small">{stat.title}</p>
                    <h4 className="mb-0">{stat.value}</h4>
                    <small className={`text-${stat.color}`}>{stat.change}</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="row">
        <div className="col-lg-8">
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-transparent">
              <h5 className="card-title mb-0">Recent Sales</h5>
            </div>
            <div className="card-body">
              <div className="table-responsive">
                <table className="table table-hover">
                  <thead>
                    <tr>
                      <th>Sale ID</th>
                      <th>Customer</th>
                      <th>Items</th>
                      <th>Total</th>
                      <th>Payment</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {state.sales.slice(0, 5).map((sale) => {
                      const customer = state.customers.find(c => c.id === sale.customerId);
                      return (
                        <tr key={sale.id}>
                          <td>#{sale.id.toString().padStart(4, '0')}</td>
                          <td>{customer?.name || 'Walk-in'}</td>
                          <td>{sale.items.length} items</td>
                          <td className="fw-bold">${sale.total.toFixed(2)}</td>
                          <td>
                            <span className="badge bg-secondary">{sale.paymentMethod}</span>
                          </td>
                          <td>
                            <span className={`badge bg-${sale.status === 'completed' ? 'success' : 'warning'}`}>
                              {sale.status}
                            </span>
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

        <div className="col-lg-4">
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-transparent">
              <h5 className="card-title mb-0">
                <Package size={20} className="me-2 text-warning" />
                Low Stock Alerts
              </h5>
            </div>
            <div className="card-body">
              {lowStockProducts.length === 0 ? (
                <p className="text-muted text-center">All products are well-stocked!</p>
              ) : (
                <div className="list-group list-group-flush">
                  {lowStockProducts.map((product) => (
                    <div key={product.id} className="list-group-item border-0 px-0">
                      <div className="d-flex justify-content-between align-items-center">
                        <div>
                          <h6 className="mb-1">{product.name}</h6>
                          <small className="text-muted">{product.category}</small>
                        </div>
                        <span className={`badge ${product.stock === 0 ? 'bg-danger' : 'bg-warning'}`}>
                          {product.stock} left
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;