import React, { useState } from 'react';
import { Building2, MapPin, TrendingUp, Users } from 'lucide-react';

interface Branch {
  id: number;
  name: string;
  address: string;
  manager: string;
  dailySales: number;
  employees: number;
  status: 'active' | 'inactive';
  lastSync: string;
}

const BranchManager: React.FC = () => {
  const [branches] = useState<Branch[]>([
    {
      id: 1,
      name: "Main Store",
      address: "123 Main Street, Downtown",
      manager: "John Manager",
      dailySales: 2450.75,
      employees: 8,
      status: 'active',
      lastSync: '2 minutes ago'
    },
    {
      id: 2,
      name: "Mall Branch",
      address: "456 Shopping Mall, Level 2",
      manager: "Sarah Branch",
      dailySales: 1890.50,
      employees: 6,
      status: 'active',
      lastSync: '5 minutes ago'
    },
    {
      id: 3,
      name: "Airport Store",
      address: "Terminal 1, Gate 15",
      manager: "Mike Travel",
      dailySales: 3240.25,
      employees: 4,
      status: 'active',
      lastSync: '1 minute ago'
    },
    {
      id: 4,
      name: "Downtown Kiosk",
      address: "789 Business District",
      manager: "Lisa Kiosk",
      dailySales: 0,
      employees: 2,
      status: 'inactive',
      lastSync: '2 hours ago'
    }
  ]);

  const totalDailySales = branches.reduce((sum, branch) => sum + branch.dailySales, 0);
  const totalEmployees = branches.reduce((sum, branch) => sum + branch.employees, 0);
  const activeBranches = branches.filter(b => b.status === 'active').length;

  return (
    <div className="animation-fade-in">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="h3 mb-0">
          <Building2 size={24} className="me-2 text-primary" />
          Branch Manager
        </h2>
        <button className="btn btn-primary">
          <Building2 size={16} className="me-2" />
          Add New Branch
        </button>
      </div>

      {/* Overview Stats */}
      <div className="row mb-4">
        <div className="col-xl-3 col-md-6">
          <div className="card border-0 bg-primary text-white">
            <div className="card-body text-center">
              <Building2 size={32} className="mb-2" />
              <h3>{activeBranches}</h3>
              <p className="mb-0">Active Branches</p>
            </div>
          </div>
        </div>
        <div className="col-xl-3 col-md-6">
          <div className="card border-0 bg-success text-white">
            <div className="card-body text-center">
              <TrendingUp size={32} className="mb-2" />
              <h3>${totalDailySales.toFixed(2)}</h3>
              <p className="mb-0">Today's Total Sales</p>
            </div>
          </div>
        </div>
        <div className="col-xl-3 col-md-6">
          <div className="card border-0 bg-info text-white">
            <div className="card-body text-center">
              <Users size={32} className="mb-2" />
              <h3>{totalEmployees}</h3>
              <p className="mb-0">Total Employees</p>
            </div>
          </div>
        </div>
        <div className="col-xl-3 col-md-6">
          <div className="card border-0 bg-warning text-white">
            <div className="card-body text-center">
              <MapPin size={32} className="mb-2" />
              <h3>${(totalDailySales / activeBranches).toFixed(2)}</h3>
              <p className="mb-0">Avg per Branch</p>
            </div>
          </div>
        </div>
      </div>

      {/* Branch List */}
      <div className="card border-0 shadow-sm">
        <div className="card-header bg-transparent">
          <h5 className="card-title mb-0">Branch Performance</h5>
        </div>
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-hover">
              <thead>
                <tr>
                  <th>Branch</th>
                  <th>Manager</th>
                  <th>Staff</th>
                  <th>Today's Sales</th>
                  <th>Sync Status</th>
                  <th>Performance</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {branches.map((branch) => {
                  const performancePercent = (branch.dailySales / Math.max(...branches.map(b => b.dailySales))) * 100;
                  
                  return (
                    <tr key={branch.id}>
                      <td>
                        <div>
                          <h6 className="mb-0 d-flex align-items-center">
                            <Building2 size={16} className="me-2 text-primary" />
                            {branch.name}
                          </h6>
                          <p className="mb-0 small text-muted">
                            <MapPin size={12} className="me-1" />
                            {branch.address}
                          </p>
                        </div>
                      </td>
                      <td>{branch.manager}</td>
                      <td>
                        <span className="badge bg-secondary">{branch.employees} staff</span>
                      </td>
                      <td className="fw-bold">
                        ${branch.dailySales.toFixed(2)}
                      </td>
                      <td>
                        <div className="d-flex align-items-center">
                          {branch.status === 'active' ? (
                            <CheckCircle size={14} className="text-success me-1" />
                          ) : (
                            <AlertCircle size={14} className="text-warning me-1" />
                          )}
                          <span className="small">{branch.lastSync}</span>
                        </div>
                      </td>
                      <td>
                        <div className="progress mb-1" style={{ width: '80px', height: '8px' }}>
                          <div
                            className={`progress-bar ${performancePercent > 80 ? 'bg-success' : performancePercent > 50 ? 'bg-warning' : 'bg-danger'}`}
                            style={{ width: `${performancePercent}%` }}
                          />
                        </div>
                        <small className="text-muted">{performancePercent.toFixed(1)}%</small>
                      </td>
                      <td>
                        <div className="btn-group">
                          <button className="btn btn-sm btn-outline-primary">View</button>
                          <button className="btn btn-sm btn-outline-secondary">Edit</button>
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

      {/* Real-time Updates */}
      <div className="row mt-4">
        <div className="col-lg-8">
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-transparent">
              <h5 className="card-title mb-0">Real-time Branch Updates</h5>
            </div>
            <div className="card-body">
              <div className="list-group list-group-flush">
                <div className="list-group-item border-0 px-0">
                  <div className="d-flex align-items-center">
                    <span className="badge bg-success me-3">SALE</span>
                    <div>
                      <p className="mb-0">Mall Branch: $89.99 sale completed</p>
                      <small className="text-muted">2 minutes ago</small>
                    </div>
                  </div>
                </div>
                <div className="list-group-item border-0 px-0">
                  <div className="d-flex align-items-center">
                    <span className="badge bg-warning me-3">STOCK</span>
                    <div>
                      <p className="mb-0">Airport Store: Low stock alert - Headphones (5 left)</p>
                      <small className="text-muted">5 minutes ago</small>
                    </div>
                  </div>
                </div>
                <div className="list-group-item border-0 px-0">
                  <div className="d-flex align-items-center">
                    <span className="badge bg-info me-3">SYNC</span>
                    <div>
                      <p className="mb-0">Main Store: Data synchronized successfully</p>
                      <small className="text-muted">7 minutes ago</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-4">
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-transparent">
              <h5 className="card-title mb-0">Quick Actions</h5>
            </div>
            <div className="card-body">
              <div className="d-grid gap-2">
                <button className="btn btn-primary">
                  <TrendingUp size={16} className="me-2" />
                  View Combined Reports
                </button>
                <button className="btn btn-outline-success">
                  <Users size={16} className="me-2" />
                  Manage Staff
                </button>
                <button className="btn btn-outline-info">
                  <MapPin size={16} className="me-2" />
                  Branch Analytics
                </button>
                <button className="btn btn-outline-warning">
                  <Building2 size={16} className="me-2" />
                  Branch Settings
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BranchManager;