import React, { useState } from 'react';
import { Users, Trophy, TrendingUp, Target } from 'lucide-react';
import { usePOS } from '../../context/POSContext';
import { dummyUsers } from '../../data/dummyData';

const EmployeePerformance: React.FC = () => {
  const { state } = usePOS();
  const [selectedPeriod, setSelectedPeriod] = useState('month');

  const getEmployeeStats = (employeeId: number) => {
    const employeeSales = state.sales.filter(sale => sale.employeeId === employeeId);
    const totalRevenue = employeeSales.reduce((sum, sale) => sum + sale.total, 0);
    const totalItems = employeeSales.reduce((sum, sale) => 
      sum + sale.items.reduce((itemSum, item) => itemSum + item.quantity, 0), 0
    );
    const avgOrderValue = employeeSales.length > 0 ? totalRevenue / employeeSales.length : 0;
    
    return {
      salesCount: employeeSales.length,
      revenue: totalRevenue,
      itemsSold: totalItems,
      avgOrderValue,
      performance: totalRevenue > 1000 ? 'excellent' : totalRevenue > 500 ? 'good' : 'needs_improvement'
    };
  };

  const allEmployees = dummyUsers.filter(user => user.role !== 'admin');
  const employeeStats = allEmployees.map(employee => ({
    ...employee,
    stats: getEmployeeStats(employee.id)
  })).sort((a, b) => b.stats.revenue - a.stats.revenue);

  const getPerformanceBadge = (performance: string) => {
    switch (performance) {
      case 'excellent': return { class: 'bg-success', text: 'Excellent' };
      case 'good': return { class: 'bg-primary', text: 'Good' };
      case 'needs_improvement': return { class: 'bg-warning', text: 'Needs Improvement' };
      default: return { class: 'bg-secondary', text: 'No Data' };
    }
  };

  return (
    <div className="animation-fade-in">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="h3 mb-0">
          <Users size={24} className="me-2 text-info" />
          Employee Performance
        </h2>
        <div className="btn-group">
          <select 
            className="form-select"
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
          >
            <option value="day">Today</option>
            <option value="week">This Week</option>
            <option value="month">This Month</option>
            <option value="quarter">This Quarter</option>
          </select>
        </div>
      </div>

      {/* Performance Overview */}
      <div className="row mb-4">
        <div className="col-md-4">
          <div className="card border-0 bg-primary text-white">
            <div className="card-body text-center">
              <Trophy size={32} className="mb-2" />
              <h4>{employeeStats[0]?.name || 'N/A'}</h4>
              <p className="mb-0">Top Performer</p>
              <small className="opacity-75">
                ${employeeStats[0]?.stats.revenue.toFixed(2) || '0.00'} revenue
              </small>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card border-0 bg-success text-white">
            <div className="card-body text-center">
              <Target size={32} className="mb-2" />
              <h4>{employeeStats.reduce((sum, emp) => sum + emp.stats.salesCount, 0)}</h4>
              <p className="mb-0">Total Sales</p>
              <small className="opacity-75">All employees combined</small>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card border-0 bg-info text-white">
            <div className="card-body text-center">
              <TrendingUp size={32} className="mb-2" />
              <h4>${(employeeStats.reduce((sum, emp) => sum + emp.stats.revenue, 0) / employeeStats.length).toFixed(2)}</h4>
              <p className="mb-0">Avg Revenue/Employee</p>
              <small className="opacity-75">Performance benchmark</small>
            </div>
          </div>
        </div>
      </div>

      {/* Employee Performance Table */}
      <div className="card border-0 shadow-sm">
        <div className="card-header bg-transparent">
          <h5 className="card-title mb-0">Performance Metrics</h5>
        </div>
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-hover">
              <thead>
                <tr>
                  <th>Rank</th>
                  <th>Employee</th>
                  <th>Role</th>
                  <th>Sales Count</th>
                  <th>Revenue</th>
                  <th>Items Sold</th>
                  <th>Avg Order</th>
                  <th>Performance</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {employeeStats.map((employee, index) => {
                  const badge = getPerformanceBadge(employee.stats.performance);
                  const maxRevenue = Math.max(...employeeStats.map(e => e.stats.revenue));
                  const performancePercent = maxRevenue > 0 ? (employee.stats.revenue / maxRevenue) * 100 : 0;
                  
                  return (
                    <tr key={employee.id}>
                      <td>
                        <span className={`badge ${index < 3 ? 'bg-warning' : 'bg-secondary'}`}>
                          #{index + 1}
                        </span>
                      </td>
                      <td>
                        <div className="d-flex align-items-center">
                          <div className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center me-3"
                               style={{ width: '40px', height: '40px' }}>
                            <User size={16} />
                          </div>
                          <div>
                            <h6 className="mb-0">{employee.name}</h6>
                            <small className="text-muted">{employee.email}</small>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span className="badge bg-secondary text-capitalize">{employee.role}</span>
                      </td>
                      <td className="fw-bold">{employee.stats.salesCount}</td>
                      <td className="fw-bold text-success">${employee.stats.revenue.toFixed(2)}</td>
                      <td>{employee.stats.itemsSold}</td>
                      <td>${employee.stats.avgOrderValue.toFixed(2)}</td>
                      <td>
                        <div className="mb-1">
                          <span className={`badge ${badge.class}`}>{badge.text}</span>
                        </div>
                        <div className="progress" style={{ width: '80px', height: '4px' }}>
                          <div
                            className="progress-bar bg-primary"
                            style={{ width: `${performancePercent}%` }}
                          />
                        </div>
                      </td>
                      <td>
                        <div className="btn-group">
                          <button className="btn btn-sm btn-outline-primary">Details</button>
                          <button className="btn btn-sm btn-outline-secondary">Message</button>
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

      {/* Performance Goals */}
      <div className="row mt-4">
        <div className="col-lg-6">
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-transparent">
              <h5 className="card-title mb-0">Performance Goals</h5>
            </div>
            <div className="card-body">
              {employeeStats.map((employee, index) => {
                const monthlyTarget = 2000;
                const progress = (employee.stats.revenue / monthlyTarget) * 100;
                
                return (
                  <div key={employee.id} className="mb-4">
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <span className="fw-bold">{employee.name}</span>
                      <span className="text-muted">${employee.stats.revenue.toFixed(2)} / $2,000</span>
                    </div>
                    <div className="progress" style={{ height: '12px' }}>
                      <div
                        className={`progress-bar ${progress >= 100 ? 'bg-success' : progress >= 75 ? 'bg-primary' : progress >= 50 ? 'bg-warning' : 'bg-danger'}`}
                        style={{ width: `${Math.min(progress, 100)}%` }}
                      />
                    </div>
                    <small className="text-muted">{progress.toFixed(1)}% of monthly target</small>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Recognition & Incentives */}
        <div className="col-lg-6">
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-transparent">
              <h5 className="card-title mb-0">
                <Trophy size={20} className="me-2 text-warning" />
                Recognition & Incentives
              </h5>
            </div>
            <div className="card-body">
              <div className="list-group list-group-flush">
                <div className="list-group-item border-0 px-0">
                  <div className="d-flex align-items-center">
                    <div className="bg-warning bg-opacity-20 rounded-circle p-2 me-3">
                      <Trophy size={20} className="text-warning" />
                    </div>
                    <div>
                      <h6 className="mb-0">Employee of the Month</h6>
                      <p className="mb-0 text-muted small">
                        {employeeStats[0]?.name} - Outstanding performance with ${employeeStats[0]?.stats.revenue.toFixed(2)} revenue
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="list-group-item border-0 px-0">
                  <div className="d-flex align-items-center">
                    <div className="bg-success bg-opacity-20 rounded-circle p-2 me-3">
                      <Target size={20} className="text-success" />
                    </div>
                    <div>
                      <h6 className="mb-0">Sales Target Achievement</h6>
                      <p className="mb-0 text-muted small">
                        {employeeStats.filter(e => (e.stats.revenue / 2000) >= 1).length} employees exceeded monthly targets
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="list-group-item border-0 px-0">
                  <div className="d-flex align-items-center">
                    <div className="bg-info bg-opacity-20 rounded-circle p-2 me-3">
                      <TrendingUp size={20} className="text-info" />
                    </div>
                    <div>
                      <h6 className="mb-0">Performance Improvement</h6>
                      <p className="mb-0 text-muted small">
                        Overall team performance up 15% from last month
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeePerformance;