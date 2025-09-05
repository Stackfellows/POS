import React, { useState } from 'react';
import { BarChart3, TrendingUp, Package, DollarSign } from 'lucide-react';
import { usePOS } from '../../context/POSContext';

const SalesAnalytics: React.FC = () => {
  const { state } = usePOS();
  const [timeRange, setTimeRange] = useState('7days');

  // Calculate analytics data
  const productSales = state.sales.reduce((acc, sale) => {
    sale.items.forEach(item => {
      if (!acc[item.productId]) {
        acc[item.productId] = {
          productName: item.productName,
          totalQuantity: 0,
          totalRevenue: 0,
          salesCount: 0
        };
      }
      acc[item.productId].totalQuantity += item.quantity;
      acc[item.productId].totalRevenue += item.total;
      acc[item.productId].salesCount += 1;
    });
    return acc;
  }, {} as any);

  const topProducts = Object.entries(productSales)
    .map(([productId, data]: [string, any]) => ({
      productId: parseInt(productId),
      ...data
    }))
    .sort((a, b) => b.totalRevenue - a.totalRevenue)
    .slice(0, 10);

  return (
    <div className="animation-fade-in">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="h3 mb-0">
          <BarChart3 size={24} className="me-2 text-primary" />
          Sales Analytics
        </h2>
        <div className="btn-group">
          <input
            type="radio"
            className="btn-check"
            name="timeRange"
            id="7days"
            checked={timeRange === '7days'}
            onChange={() => setTimeRange('7days')}
          />
          <label className="btn btn-outline-primary" htmlFor="7days">7 Days</label>

          <input
            type="radio"
            className="btn-check"
            name="timeRange"
            id="30days"
            checked={timeRange === '30days'}
            onChange={() => setTimeRange('30days')}
          />
          <label className="btn btn-outline-primary" htmlFor="30days">30 Days</label>

          <input
            type="radio"
            className="btn-check"
            name="timeRange"
            id="90days"
            checked={timeRange === '90days'}
            onChange={() => setTimeRange('90days')}
          />
          <label className="btn btn-outline-primary" htmlFor="90days">90 Days</label>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="row mb-4">
        <div className="col-md-3">
          <div className="card border-0 bg-primary text-white">
            <div className="card-body text-center">
              <DollarSign size={32} className="mb-2" />
              <h4>${topProducts.reduce((sum, p) => sum + p.totalRevenue, 0).toFixed(2)}</h4>
              <p className="mb-0">Total Revenue</p>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card border-0 bg-success text-white">
            <div className="card-body text-center">
              <Package size={32} className="mb-2" />
              <h4>{topProducts.reduce((sum, p) => sum + p.totalQuantity, 0)}</h4>
              <p className="mb-0">Items Sold</p>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card border-0 bg-info text-white">
            <div className="card-body text-center">
              <TrendingUp size={32} className="mb-2" />
              <h4>{topProducts.length}</h4>
              <p className="mb-0">Active Products</p>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card border-0 bg-warning text-white">
            <div className="card-body text-center">
              <BarChart3 size={32} className="mb-2" />
              <h4>{state.sales.length}</h4>
              <p className="mb-0">Total Transactions</p>
            </div>
          </div>
        </div>
      </div>

      {/* Top Selling Products */}
      <div className="card border-0 shadow-sm">
        <div className="card-header bg-transparent">
          <h5 className="card-title mb-0">Top Selling Products</h5>
        </div>
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-hover">
              <thead>
                <tr>
                  <th>Rank</th>
                  <th>Product</th>
                  <th>Quantity Sold</th>
                  <th>Revenue</th>
                  <th>Sales Count</th>
                  <th>Avg Sale Value</th>
                  <th>Performance</th>
                </tr>
              </thead>
              <tbody>
                {topProducts.map((item, index) => {
                  const maxRevenue = Math.max(...topProducts.map(p => p.totalRevenue));
                  const performancePercent = (item.totalRevenue / maxRevenue) * 100;
                  
                  return (
                    <tr key={item.productId}>
                      <td>
                        <span className={`badge ${index < 3 ? 'bg-warning' : 'bg-secondary'}`}>
                          #{index + 1}
                        </span>
                      </td>
                      <td>
                        <h6 className="mb-0">{item.productName}</h6>
                      </td>
                      <td className="fw-bold">{item.totalQuantity}</td>
                      <td className="fw-bold text-success">${item.totalRevenue.toFixed(2)}</td>
                      <td>{item.salesCount}</td>
                      <td>${(item.totalRevenue / item.salesCount).toFixed(2)}</td>
                      <td>
                        <div className="progress" style={{ width: '100px' }}>
                          <div
                            className="progress-bar bg-primary"
                            style={{ width: `${performancePercent}%` }}
                          />
                        </div>
                        <small className="text-muted">{performancePercent.toFixed(1)}%</small>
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

export default SalesAnalytics;