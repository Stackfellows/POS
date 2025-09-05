import React, { useState } from 'react';
import { Tag, Target, Calendar, Users, Plus } from 'lucide-react';
import { usePOS } from '../../context/POSContext';

interface Promotion {
  id: number;
  title: string;
  description: string;
  type: 'percentage' | 'fixed' | 'bogo' | 'loyalty';
  value: number;
  targetTier?: string;
  minPurchase?: number;
  validUntil: string;
  active: boolean;
  usageCount: number;
}

const Promotions: React.FC = () => {
  const { state } = usePOS();
  const [showCreateModal, setShowCreateModal] = useState(false);
  
  const [promotions] = useState<Promotion[]>([
    {
      id: 1,
      title: "Gold Member Special",
      description: "20% off on electronics for Gold tier customers",
      type: "percentage",
      value: 20,
      targetTier: "Gold",
      minPurchase: 50,
      validUntil: "2025-02-15",
      active: true,
      usageCount: 15
    },
    {
      id: 2,
      title: "Buy 2 Get 1 Free Coffee",
      description: "Special offer on coffee products",
      type: "bogo",
      value: 1,
      validUntil: "2025-01-31",
      active: true,
      usageCount: 8
    },
    {
      id: 3,
      title: "$10 Off Large Orders",
      description: "Fixed discount for orders over $100",
      type: "fixed",
      value: 10,
      minPurchase: 100,
      validUntil: "2025-02-28",
      active: true,
      usageCount: 22
    }
  ]);

  const getPromotionBadge = (type: string) => {
    const badges = {
      percentage: { class: 'bg-success', text: 'Percentage' },
      fixed: { class: 'bg-primary', text: 'Fixed Amount' },
      bogo: { class: 'bg-info', text: 'BOGO' },
      loyalty: { class: 'bg-warning', text: 'Loyalty' }
    };
    return badges[type as keyof typeof badges] || badges.percentage;
  };

  const getTargetCustomers = (promotion: Promotion) => {
    if (promotion.targetTier) {
      return state.customers.filter(c => c.tier === promotion.targetTier);
    }
    return state.customers;
  };

  return (
    <div className="animation-fade-in">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="h3 mb-0">
          <Tag size={24} className="me-2 text-success" />
          Promotions Management
        </h2>
        <button 
          className="btn btn-primary"
          onClick={() => setShowCreateModal(true)}
        >
          <Plus size={16} className="me-2" />
          Create Promotion
        </button>
      </div>

      {/* Active Promotions */}
      <div className="row">
        {promotions.map((promotion) => {
          const badge = getPromotionBadge(promotion.type);
          const targetCustomers = getTargetCustomers(promotion);
          const daysLeft = Math.ceil((new Date(promotion.validUntil).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
          
          return (
            <div key={promotion.id} className="col-lg-6 mb-4">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-header bg-transparent">
                  <div className="d-flex justify-content-between align-items-center">
                    <h5 className="card-title mb-0">{promotion.title}</h5>
                    <div>
                      <span className={`badge ${badge.class} me-2`}>{badge.text}</span>
                      {promotion.active ? (
                        <span className="badge bg-success">Active</span>
                      ) : (
                        <span className="badge bg-secondary">Inactive</span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="card-body">
                  <p className="text-muted mb-3">{promotion.description}</p>
                  
                  <div className="row mb-3">
                    <div className="col-6">
                      <div className="d-flex align-items-center">
                        <Target size={16} className="text-primary me-2" />
                        <div>
                          <p className="mb-0 small fw-bold">
                            {promotion.type === 'percentage' ? `${promotion.value}% OFF` :
                             promotion.type === 'fixed' ? `$${promotion.value} OFF` :
                             promotion.type === 'bogo' ? `Buy 2 Get ${promotion.value} Free` :
                             `${promotion.value}x Points`}
                          </p>
                          {promotion.minPurchase && (
                            <small className="text-muted">Min. purchase: ${promotion.minPurchase}</small>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="col-6">
                      <div className="d-flex align-items-center">
                        <Users size={16} className="text-info me-2" />
                        <div>
                          <p className="mb-0 small fw-bold">{targetCustomers.length} eligible</p>
                          <small className="text-muted">
                            {promotion.targetTier ? `${promotion.targetTier} tier only` : 'All customers'}
                          </small>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="row mb-3">
                    <div className="col-6">
                      <p className="mb-0 small">
                        <Calendar size={14} className="me-1" />
                        <strong>{daysLeft}</strong> days left
                      </p>
                    </div>
                    <div className="col-6">
                      <p className="mb-0 small">
                        <TrendingUp size={14} className="me-1" />
                        <strong>{promotion.usageCount}</strong> times used
                      </p>
                    </div>
                  </div>

                  <div className="d-flex justify-content-between">
                    <button className="btn btn-sm btn-outline-primary">
                      Edit
                    </button>
                    <button className="btn btn-sm btn-outline-secondary">
                      View Analytics
                    </button>
                    <button className={`btn btn-sm ${promotion.active ? 'btn-outline-danger' : 'btn-outline-success'}`}>
                      {promotion.active ? 'Deactivate' : 'Activate'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Personalized Recommendations */}
      <div className="card border-0 shadow-sm">
        <div className="card-header bg-transparent">
          <h5 className="card-title mb-0">
            <Target size={20} className="me-2 text-success" />
            Personalized Promotion Suggestions
          </h5>
        </div>
        <div className="card-body">
          <div className="row">
            {state.customers.slice(0, 3).map((customer) => {
              const customerSales = state.sales.filter(s => s.customerId === customer.id);
              const totalSpent = customerSales.reduce((sum, sale) => sum + sale.total, 0);
              
              return (
                <div key={customer.id} className="col-md-4">
                  <div className="card border-light">
                    <div className="card-body">
                      <h6 className="card-title">{customer.name}</h6>
                      <p className="small text-muted">{customer.tier} • ${totalSpent.toFixed(2)} spent</p>
                      
                      <div className="border-start border-success border-3 ps-3 mb-3">
                        <p className="mb-1 small fw-bold text-success">Suggested Promotion</p>
                        <p className="mb-0 small">
                          {customer.tier === 'Bronze' ? '10% off next purchase to encourage Silver tier' :
                           customer.tier === 'Silver' ? 'Free item with $50+ purchase' :
                           customer.tier === 'Gold' ? 'Exclusive 25% off premium items' :
                           'VIP early access to new products'}
                        </p>
                      </div>
                      
                      <button className="btn btn-sm btn-success w-100">
                        Create & Send
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Promotions;