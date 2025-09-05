import React, { useState } from 'react';
import { Award, Gift, Star, TrendingUp } from 'lucide-react';
import { usePOS } from '../../context/POSContext';

const LoyaltyProgram: React.FC = () => {
  const { state } = usePOS();
  const [selectedCustomer, setSelectedCustomer] = useState<number | null>(null);

  const getTierInfo = (tier: string) => {
    switch (tier) {
      case 'Bronze': return { color: 'dark', points: '0-499', discount: '5%', icon: '🥉' };
      case 'Silver': return { color: 'secondary', points: '500-999', discount: '10%', icon: '🥈' };
      case 'Gold': return { color: 'warning', points: '1000-2499', discount: '15%', icon: '🥇' };
      case 'Platinum': return { color: 'primary', points: '2500+', discount: '20%', icon: '💎' };
      default: return { color: 'secondary', points: '0', discount: '0%', icon: '⭐' };
    }
  };

  const redeemPoints = (customerId: number, points: number) => {
    alert(`Redeemed ${points} points for customer ${customerId}`);
  };

  return (
    <div className="animation-fade-in">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="h3 mb-0">
          <Award size={24} className="me-2 text-warning" />
          Loyalty Program
        </h2>
        <button className="btn btn-primary">
          <Gift size={16} className="me-2" />
          Create Reward
        </button>
      </div>

      {/* Tier Overview */}
      <div className="row mb-4">
        {['Bronze', 'Silver', 'Gold', 'Platinum'].map((tier) => {
          const tierInfo = getTierInfo(tier);
          const tierCustomers = state.customers.filter(c => c.tier === tier);
          
          return (
            <div key={tier} className="col-md-3">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body text-center">
                  <div className="display-6 mb-2">{tierInfo.icon}</div>
                  <h5 className={`text-${tierInfo.color}`}>{tier} Tier</h5>
                  <p className="text-muted small">{tierInfo.points} points</p>
                  <p className="mb-2"><strong>{tierInfo.discount}</strong> discount</p>
                  <span className="badge bg-light text-dark">{tierCustomers.length} customers</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Customer Loyalty Details */}
      <div className="row">
        <div className="col-lg-6">
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-transparent">
              <h5 className="card-title mb-0">Customer Loyalty Status</h5>
            </div>
            <div className="card-body">
              <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
                {state.customers.map((customer) => {
                  const tierInfo = getTierInfo(customer.tier);
                  const nextTierPoints = customer.tier === 'Bronze' ? 500 : 
                                       customer.tier === 'Silver' ? 1000 : 
                                       customer.tier === 'Gold' ? 2500 : null;
                  
                  return (
                    <div
                      key={customer.id}
                      className={`card mb-3 border cursor-pointer ${selectedCustomer === customer.id ? 'border-primary' : ''}`}
                      onClick={() => setSelectedCustomer(selectedCustomer === customer.id ? null : customer.id)}
                    >
                      <div className="card-body py-3">
                        <div className="d-flex justify-content-between align-items-center">
                          <div>
                            <h6 className="mb-1 d-flex align-items-center">
                              <span className="me-2">{tierInfo.icon}</span>
                              {customer.name}
                              <span className={`badge bg-${tierInfo.color} ms-2`}>{customer.tier}</span>
                            </h6>
                            <p className="mb-0 small text-muted">{customer.email}</p>
                          </div>
                          <div className="text-end">
                            <p className="mb-0 fw-bold text-warning">{customer.loyaltyPoints} pts</p>
                            <p className="mb-0 small text-muted">${customer.totalPurchases.toFixed(2)} spent</p>
                          </div>
                        </div>

                        {nextTierPoints && (
                          <div className="mt-2">
                            <div className="progress" style={{ height: '6px' }}>
                              <div
                                className="progress-bar bg-warning"
                                style={{ width: `${(customer.loyaltyPoints / nextTierPoints) * 100}%` }}
                              />
                            </div>
                            <small className="text-muted">
                              {nextTierPoints - customer.loyaltyPoints} points to next tier
                            </small>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-6">
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-transparent">
              <h5 className="card-title mb-0">
                Points Redemption
                {selectedCustomer && (
                  <span className="ms-2 badge bg-primary">
                    {state.customers.find(c => c.id === selectedCustomer)?.loyaltyPoints} Available
                  </span>
                )}
              </h5>
            </div>
            <div className="card-body">
              {!selectedCustomer ? (
                <div className="text-center py-5">
                  <Star size={48} className="text-muted mb-3" />
                  <p className="text-muted">Select a customer to manage their loyalty points</p>
                </div>
              ) : (
                <div>
                  {/* Redemption Options */}
                  <div className="row">
                    <div className="col-6">
                      <div className="card border-success">
                        <div className="card-body text-center">
                          <h5 className="text-success">$5 OFF</h5>
                          <p className="small text-muted">250 points</p>
                          <button 
                            className="btn btn-sm btn-success"
                            onClick={() => redeemPoints(selectedCustomer, 250)}
                          >
                            Redeem
                          </button>
                        </div>
                      </div>
                    </div>
                    <div className="col-6">
                      <div className="card border-info">
                        <div className="card-body text-center">
                          <h5 className="text-info">$10 OFF</h5>
                          <p className="small text-muted">500 points</p>
                          <button 
                            className="btn btn-sm btn-info"
                            onClick={() => redeemPoints(selectedCustomer, 500)}
                          >
                            Redeem
                          </button>
                        </div>
                      </div>
                    </div>
                    <div className="col-6">
                      <div className="card border-warning">
                        <div className="card-body text-center">
                          <h5 className="text-warning">$25 OFF</h5>
                          <p className="small text-muted">1000 points</p>
                          <button 
                            className="btn btn-sm btn-warning"
                            onClick={() => redeemPoints(selectedCustomer, 1000)}
                          >
                            Redeem
                          </button>
                        </div>
                      </div>
                    </div>
                    <div className="col-6">
                      <div className="card border-primary">
                        <div className="card-body text-center">
                          <h5 className="text-primary">Free Item</h5>
                          <p className="small text-muted">1500 points</p>
                          <button 
                            className="btn btn-sm btn-primary"
                            onClick={() => redeemPoints(selectedCustomer, 1500)}
                          >
                            Redeem
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Manual Points Adjustment */}
                  <div className="mt-4 p-3 bg-light rounded">
                    <h6>Manual Points Adjustment</h6>
                    <div className="row">
                      <div className="col-8">
                        <input type="number" className="form-control" placeholder="Points to add/subtract" />
                      </div>
                      <div className="col-4">
                        <div className="btn-group w-100">
                          <button className="btn btn-sm btn-success">Add</button>
                          <button className="btn btn-sm btn-danger">Subtract</button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoyaltyProgram;