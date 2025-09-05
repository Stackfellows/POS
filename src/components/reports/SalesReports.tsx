import React, { useState } from 'react';
import { BarChart3, Download, Calendar, Filter, TrendingUp } from 'lucide-react';
import { usePOS } from '../../context/POSContext';

const SalesReports: React.FC = () => {
  const { state } = usePOS();
  const [reportType, setReportType] = useState('daily');
  const [dateRange, setDateRange] = useState('today');

  const generateReportData = () => {
    const today = new Date();
    const sales = state.sales.filter(sale => {
      const saleDate = new Date(sale.date);
      switch (dateRange) {
        case 'today':
          return saleDate.toDateString() === today.toDateString();
        case 'week':
          const weekAgo = new Date(today);
          weekAgo.setDate(today.getDate() - 7);
          return saleDate >= weekAgo;
        case 'month':
          const monthAgo = new Date(today);
          monthAgo.setMonth(today.getMonth() - 1);
          return saleDate >= monthAgo;
        default:
          return true;
      }
    });

    const totalRevenue = sales.reduce((sum, sale) => sum + sale.total, 0);
    const totalItems = sales.reduce((sum, sale) => sum + sale.items.reduce((itemSum, item) => itemSum + item.quantity, 0), 0);
    const avgOrderValue = sales.length > 0 ? totalRevenue / sales.length : 0;

    return {
      sales,
      totalRevenue,
      totalItems,
      avgOrderValue,
      transactionCount: sales.length
    };
  };

  const reportData = generateReportData();

  const topProductsThisPeriod = reportData.sales.reduce((acc, sale) => {
    sale.items.forEach(item => {
      if (!acc[item.productId]) {
        acc[item.productId] = {
          name: item.productName,
          quantity: 0,
          revenue: 0
        };
      }
      acc[item.productId].quantity += item.quantity;
      acc[item.productId].revenue += item.total;
    });
    return acc;
  }, {} as any);

  const topProductsArray = Object.entries(topProductsThisPeriod)
    .map(([id, data]: [string, any]) => ({ id, ...data }))
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 5);

  return (
    <div className="animation-fade-in">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="h3 mb-0">
          <BarChart3 size={24} className="me-2 text-primary" />
          Sales Reports
        </h2>
        <div className="btn-group">
          <button className="btn btn-outline-secondary">
            <Download size={16} className="me-2" />
            Export PDF
          </button>
          <button className="btn btn-outline-secondary">
            <Download size={16} className="me-2" />
            Export Excel
          </button>
        </div>
      </div>

      {/* Report Controls */}
      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body">
          <div className="row align-items-center">
            <div className="col-md-3">
              <label className="form-label">
                <Calendar size={16} className="me-2" />
                Date Range
              </label>
              <select 
                className="form-select"
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
              >
                <option value="today">Today</option>
                <option value="week">Last 7 Days</option>
                <option value="month">Last 30 Days</option>
                <option value="quarter">Last 90 Days</option>
                <option value="year">Last Year</option>
              </select>
            </div>
            <div className="col-md-3">
              <label className="form-label">
                <Filter size={16} className="me-2" />
                Report Type
              </label>
              <select 
                className="form-select"
                value={reportType}
                onChange={(e) => setReportType(e.target.value)}
              >
                <option value="daily">Daily Summary</option>
                <option value="weekly">Weekly Analysis</option>
                <option value="monthly">Monthly Report</option>
                <option value="product">Product Performance</option>
                <option value="customer">Customer Analysis</option>
              </select>
            </div>
            <div className="col-md-6 text-end">
              <button className="btn btn-primary">
                <BarChart3 size={16} className="me-2" />
                Generate Report
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="row mb-4">
        <div className="col-xl-3 col-md-6">
          <div className="card border-0 bg-primary text-white">
            <div className="card-body text-center">
              <h3>${reportData.totalRevenue.toFixed(2)}</h3>
              <p className="mb-0">Total Revenue</p>
              <small className="opacity-75">
                <TrendingUp size={14} className="me-1" />
                +12.5% vs previous period
              </small>
            </div>
          </div>
        </div>
        <div className="col-xl-3 col-md-6">
          <div className="card border-0 bg-success text-white">
            <div className="card-body text-center">
              <h3>{reportData.transactionCount}</h3>
              <p className="mb-0">Transactions</p>
              <small className="opacity-75">
                <TrendingUp size={14} className="me-1" />
                +8.2% vs previous period
              </small>
            </div>
          </div>
        </div>
        <div className="col-xl-3 col-md-6">
          <div className="card border-0 bg-info text-white">
            <div className="card-body text-center">
              <h3>{reportData.totalItems}</h3>
              <p className="mb-0">Items Sold</p>
              <small className="opacity-75">
                <TrendingUp size={14} className="me-1" />
                +15.1% vs previous period
              </small>
            </div>
          </div>
        </div>
        <div className="col-xl-3 col-md-6">
          <div className="card border-0 bg-warning text-white">
            <div className="card-body text-center">
              <h3>${reportData.avgOrderValue.toFixed(2)}</h3>
              <p className="mb-0">Avg Order Value</p>
              <small className="opacity-75">
                <TrendingUp size={14} className="me-1" />
                +5.3% vs previous period
              </small>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        {/* Sales Breakdown */}
        <div className="col-lg-8">
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-transparent">
              <h5 className="card-title mb-0">Sales Breakdown</h5>
            </div>
            <div className="card-body">
              <div className="table-responsive">
                <table className="table table-hover">
                  <thead>
                    <tr>
                      <th>Date/Time</th>
                      <th>Receipt #</th>
                      <th>Customer</th>
                      <th>Items</th>
                      <th>Payment Method</th>
                      <th>Total</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {reportData.sales.map((sale) => {
                      const customer = state.customers.find(c => c.id === sale.customerId);
                      return (
                        <tr key={sale.id}>
                          <td>{new Date(sale.date).toLocaleString()}</td>
                          <td>#{sale.id.toString().padStart(4, '0')}</td>
                          <td>{customer?.name || 'Walk-in'}</td>
                          <td>{sale.items.length}</td>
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
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* Top Products */}
        <div className="col-lg-4">
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-transparent">
              <h5 className="card-title mb-0">Top Products</h5>
            </div>
            <div className="card-body">
              {topProductsArray.length === 0 ? (
                <p className="text-muted text-center">No sales data for this period</p>
              ) : (
                <div className="list-group list-group-flush">
                  {topProductsArray.map((product, index) => (
                    <div key={product.id} className="list-group-item border-0 px-0 py-3">
                      <div className="d-flex justify-content-between align-items-center">
                        <div>
                          <h6 className="mb-1">{product.name}</h6>
                          <p className="mb-0 text-muted small">{product.quantity} units sold</p>
                        </div>
                        <div className="text-end">
                          <p className="mb-0 fw-bold text-success">${product.revenue.toFixed(2)}</p>
                          <span className={`badge ${index < 3 ? 'bg-warning' : 'bg-secondary'}`}>
                            #{index + 1}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Payment Methods Breakdown */}
          <div className="card border-0 shadow-sm mt-4">
            <div className="card-header bg-transparent">
              <h5 className="card-title mb-0">Payment Methods</h5>
            </div>
            <div className="card-body">
              {(() => {
                const paymentBreakdown = reportData.sales.reduce((acc, sale) => {
                  acc[sale.paymentMethod] = (acc[sale.paymentMethod] || 0) + 1;
                  return acc;
                }, {} as any);

                return Object.entries(paymentBreakdown).map(([method, count]: [string, any]) => {
                  const percentage = (count / reportData.sales.length) * 100;
                  return (
                    <div key={method} className="mb-3">
                      <div className="d-flex justify-content-between align-items-center mb-1">
                        <span>{method}</span>
                        <span className="fw-bold">{count} transactions</span>
                      </div>
                      <div className="progress" style={{ height: '8px' }}>
                        <div 
                          className="progress-bar bg-primary"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                      <small className="text-muted">{percentage.toFixed(1)}%</small>
                    </div>
                  );
                });
              })()}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SalesReports;