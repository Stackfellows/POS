import React, { useState } from 'react';
import { Brain, TrendingUp, Calendar, BarChart3 } from 'lucide-react';

const AIPredictions: React.FC = () => {
  const [predictionType, setPredictionType] = useState('sales');
  const [timeframe, setTimeframe] = useState('next_month');

  const mockPredictions = {
    sales: [
      { product: 'Premium Coffee Beans', predicted: 180, confidence: 92, trend: 'up' },
      { product: 'Wireless Headphones', predicted: 15, confidence: 78, trend: 'down' },
      { product: 'Organic Green Tea', predicted: 120, confidence: 85, trend: 'stable' },
      { product: 'Smartphone Case', predicted: 8, confidence: 65, trend: 'down' },
    ],
    revenue: {
      predicted: 12850,
      confidence: 89,
      breakdown: [
        { category: 'Electronics', amount: 5200, percentage: 40.5 },
        { category: 'Beverages', amount: 4100, percentage: 31.9 },
        { category: 'Food', amount: 2350, percentage: 18.3 },
        { category: 'Accessories', amount: 1200, percentage: 9.3 },
      ]
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return '📈';
      case 'down': return '📉';
      case 'stable': return '➡️';
      default: return '📊';
    }
  };

  return (
    <div className="animation-fade-in">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="h3 mb-0">
          <Brain size={24} className="me-2 text-primary" />
          AI Sales Predictions
        </h2>
        <div className="btn-group">
          <button 
            className={`btn ${predictionType === 'sales' ? 'btn-primary' : 'btn-outline-primary'}`}
            onClick={() => setPredictionType('sales')}
          >
            Product Demand
          </button>
          <button 
            className={`btn ${predictionType === 'revenue' ? 'btn-primary' : 'btn-outline-primary'}`}
            onClick={() => setPredictionType('revenue')}
          >
            Revenue Forecast
          </button>
        </div>
      </div>

      {/* Timeframe Selection */}
      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body">
          <div className="row align-items-center">
            <div className="col-md-3">
              <label className="form-label">
                <Calendar size={16} className="me-2" />
                Forecast Period
              </label>
            </div>
            <div className="col-md-6">
              <select 
                className="form-select"
                value={timeframe}
                onChange={(e) => setTimeframe(e.target.value)}
              >
                <option value="next_week">Next Week</option>
                <option value="next_month">Next Month</option>
                <option value="next_quarter">Next Quarter</option>
                <option value="next_year">Next Year</option>
              </select>
            </div>
            <div className="col-md-3">
              <button className="btn btn-outline-primary w-100">
                <Brain size={16} className="me-2" />
                Update Predictions
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Sales Predictions */}
      {predictionType === 'sales' && (
        <div className="card border-0 shadow-sm">
          <div className="card-header bg-transparent">
            <h5 className="card-title mb-0">
              <TrendingUp size={20} className="me-2" />
              Product Demand Forecast
            </h5>
          </div>
          <div className="card-body">
            <div className="table-responsive">
              <table className="table table-hover">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Predicted Sales</th>
                    <th>Confidence</th>
                    <th>Trend</th>
                    <th>Recommended Action</th>
                  </tr>
                </thead>
                <tbody>
                  {mockPredictions.sales.map((prediction, index) => (
                    <tr key={index}>
                      <td>
                        <h6 className="mb-0">{prediction.product}</h6>
                      </td>
                      <td className="fw-bold">{prediction.predicted} units</td>
                      <td>
                        <div className="d-flex align-items-center">
                          <div className="progress me-2" style={{ width: '60px', height: '8px' }}>
                            <div
                              className={`progress-bar ${prediction.confidence > 80 ? 'bg-success' : prediction.confidence > 60 ? 'bg-warning' : 'bg-danger'}`}
                              style={{ width: `${prediction.confidence}%` }}
                            />
                          </div>
                          <span className="small">{prediction.confidence}%</span>
                        </div>
                      </td>
                      <td>
                        <span className="fs-5">{getTrendIcon(prediction.trend)}</span>
                        <span className={`ms-2 small text-${prediction.trend === 'up' ? 'success' : prediction.trend === 'down' ? 'danger' : 'secondary'}`}>
                          {prediction.trend}
                        </span>
                      </td>
                      <td>
                        {prediction.trend === 'up' ? (
                          <span className="badge bg-success">Increase Stock</span>
                        ) : prediction.trend === 'down' ? (
                          <span className="badge bg-warning">Reduce Orders</span>
                        ) : (
                          <span className="badge bg-info">Maintain Current</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Revenue Predictions */}
      {predictionType === 'revenue' && (
        <div className="card border-0 shadow-sm">
          <div className="card-header bg-transparent">
            <h5 className="card-title mb-0">
              <BarChart3 size={20} className="me-2" />
              Revenue Forecast
            </h5>
          </div>
          <div className="card-body">
            <div className="row mb-4">
              <div className="col-md-4">
                <div className="card border-primary">
                  <div className="card-body text-center">
                    <h3 className="text-primary">${mockPredictions.revenue.predicted.toLocaleString()}</h3>
                    <p className="mb-0">Predicted Revenue</p>
                    <small className="text-muted">{mockPredictions.revenue.confidence}% confidence</small>
                  </div>
                </div>
              </div>
              <div className="col-md-8">
                <div className="card">
                  <div className="card-body">
                    <h6>Revenue Breakdown by Category</h6>
                    {mockPredictions.revenue.breakdown.map((item, index) => (
                      <div key={index} className="mb-3">
                        <div className="d-flex justify-content-between align-items-center mb-1">
                          <span className="small">{item.category}</span>
                          <span className="small fw-bold">${item.amount.toLocaleString()}</span>
                        </div>
                        <div className="progress" style={{ height: '8px' }}>
                          <div
                            className={`progress-bar bg-${['primary', 'success', 'warning', 'info'][index % 4]}`}
                            style={{ width: `${item.percentage}%` }}
                          />
                        </div>
                        <small className="text-muted">{item.percentage}%</small>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* AI Insights */}
            <div className="alert alert-info border-0">
              <h6 className="alert-heading">
                <Brain size={16} className="me-2" />
                AI Insights
              </h6>
              <ul className="mb-0">
                <li>Electronics category showing strong growth potential (+15% vs last month)</li>
                <li>Beverage sales typically spike by 20% during this season</li>
                <li>Consider promotional campaigns for accessories to boost lower-performing category</li>
                <li>Weekend sales patterns suggest 30% higher revenue on Saturdays</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIPredictions;