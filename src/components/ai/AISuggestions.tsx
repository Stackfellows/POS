import React, { useState } from 'react';
import { Lightbulb, Target, TrendingUp, ShoppingBag } from 'lucide-react';
import { usePOS } from '../../context/POSContext';

const AISuggestions: React.FC = () => {
  const { state } = usePOS();
  const [activeTab, setActiveTab] = useState('upsell');

  const mockSuggestions = {
    upsell: [
      {
        trigger: "Customer buying coffee beans",
        suggestion: "Suggest premium coffee grinder",
        confidence: 85,
        potentialRevenue: 45.99,
        reason: "87% of coffee bean customers purchase grinders within 30 days"
      },
      {
        trigger: "Customer buying smartphone case",
        suggestion: "Recommend screen protector",
        confidence: 92,
        potentialRevenue: 12.99,
        reason: "High correlation between case and screen protector purchases"
      }
    ],
    crossSell: [
      {
        category: "Electronics",
        suggestions: ["Phone chargers", "Bluetooth speakers", "Power banks"],
        confidence: 78,
        revenue: 125.50
      },
      {
        category: "Beverages",
        suggestions: ["Coffee filters", "Sugar packets", "Milk alternatives"],
        confidence: 88,
        revenue: 23.75
      }
    ],
    inventory: [
      {
        product: "Wireless Headphones",
        action: "Increase stock",
        reason: "AI predicts 300% demand increase next week",
        confidence: 91,
        suggestedOrder: 50
      },
      {
        product: "Smartphone Cases",
        action: "Reduce price",
        reason: "Slow-moving inventory, 25% price reduction suggested",
        confidence: 76,
        suggestedPrice: 14.99
      }
    ]
  };

  return (
    <div className="animation-fade-in">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="h3 mb-0">
          <Lightbulb size={24} className="me-2 text-warning" />
          AI Smart Suggestions
        </h2>
        <button className="btn btn-warning">
          <TrendingUp size={16} className="me-2" />
          Generate New Suggestions
        </button>
      </div>

      {/* Navigation Tabs */}
      <ul className="nav nav-pills mb-4">
        <li className="nav-item">
          <button 
            className={`nav-link ${activeTab === 'upsell' ? 'active' : ''}`}
            onClick={() => setActiveTab('upsell')}
          >
            <Target size={16} className="me-2" />
            Upselling
          </button>
        </li>
        <li className="nav-item">
          <button 
            className={`nav-link ${activeTab === 'crosssell' ? 'active' : ''}`}
            onClick={() => setActiveTab('crosssell')}
          >
            <ShoppingBag size={16} className="me-2" />
            Cross-selling
          </button>
        </li>
        <li className="nav-item">
          <button 
            className={`nav-link ${activeTab === 'inventory' ? 'active' : ''}`}
            onClick={() => setActiveTab('inventory')}
          >
            <TrendingUp size={16} className="me-2" />
            Inventory Optimization
          </button>
        </li>
      </ul>

      {/* Upselling Suggestions */}
      {activeTab === 'upsell' && (
        <div className="row">
          {mockSuggestions.upsell.map((suggestion, index) => (
            <div key={index} className="col-lg-6 mb-4">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-header bg-warning bg-opacity-10">
                  <h6 className="card-title mb-0 text-warning">
                    <Lightbulb size={16} className="me-2" />
                    Upselling Opportunity
                  </h6>
                </div>
                <div className="card-body">
                  <div className="mb-3">
                    <p className="fw-bold mb-1">Trigger:</p>
                    <p className="text-muted mb-0">{suggestion.trigger}</p>
                  </div>
                  
                  <div className="mb-3">
                    <p className="fw-bold mb-1">Suggestion:</p>
                    <p className="text-success mb-0">{suggestion.suggestion}</p>
                  </div>
                  
                  <div className="mb-3">
                    <p className="fw-bold mb-1">AI Reasoning:</p>
                    <p className="small text-muted mb-0">{suggestion.reason}</p>
                  </div>

                  <div className="row mb-3">
                    <div className="col-6">
                      <div className="text-center">
                        <div className="progress mb-1" style={{ height: '8px' }}>
                          <div 
                            className="progress-bar bg-success"
                            style={{ width: `${suggestion.confidence}%` }}
                          />
                        </div>
                        <small className="text-muted">{suggestion.confidence}% confidence</small>
                      </div>
                    </div>
                    <div className="col-6">
                      <div className="text-center">
                        <p className="mb-0 fw-bold text-success">${suggestion.potentialRevenue}</p>
                        <small className="text-muted">Potential revenue</small>
                      </div>
                    </div>
                  </div>

                  <div className="d-grid gap-2">
                    <button className="btn btn-warning">Apply Suggestion</button>
                    <button className="btn btn-outline-secondary btn-sm">Dismiss</button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Cross-selling Suggestions */}
      {activeTab === 'crosssell' && (
        <div className="row">
          {mockSuggestions.crossSell.map((category, index) => (
            <div key={index} className="col-lg-6 mb-4">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-header bg-info bg-opacity-10">
                  <h6 className="card-title mb-0 text-info">
                    <ShoppingBag size={16} className="me-2" />
                    {category.category} Cross-sells
                  </h6>
                </div>
                <div className="card-body">
                  <div className="mb-3">
                    <p className="fw-bold mb-2">Recommended Add-ons:</p>
                    <div className="d-flex flex-wrap gap-2">
                      {category.suggestions.map((item, idx) => (
                        <span key={idx} className="badge bg-info bg-opacity-20 text-info">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="row mb-3">
                    <div className="col-6">
                      <div className="text-center">
                        <p className="mb-0 fw-bold">{category.confidence}%</p>
                        <small className="text-muted">Success rate</small>
                      </div>
                    </div>
                    <div className="col-6">
                      <div className="text-center">
                        <p className="mb-0 fw-bold text-success">${category.revenue}</p>
                        <small className="text-muted">Avg. add-on value</small>
                      </div>
                    </div>
                  </div>

                  <button className="btn btn-info w-100">
                    Activate Cross-sell Prompts
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Inventory Optimization */}
      {activeTab === 'inventory' && (
        <div className="row">
          {mockSuggestions.inventory.map((item, index) => (
            <div key={index} className="col-lg-6 mb-4">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-header bg-primary bg-opacity-10">
                  <h6 className="card-title mb-0 text-primary">
                    <BarChart3 size={16} className="me-2" />
                    {item.product}
                  </h6>
                </div>
                <div className="card-body">
                  <div className="mb-3">
                    <p className="fw-bold mb-1">Recommended Action:</p>
                    <p className={`mb-0 ${item.action.includes('Increase') ? 'text-success' : 'text-warning'}`}>
                      {item.action}
                    </p>
                  </div>
                  
                  <div className="mb-3">
                    <p className="fw-bold mb-1">AI Analysis:</p>
                    <p className="small text-muted mb-0">{item.reason}</p>
                  </div>
                  
                  <div className="mb-3">
                    <div className="progress mb-1" style={{ height: '8px' }}>
                      <div 
                        className="progress-bar bg-primary"
                        style={{ width: `${item.confidence}%` }}
                      />
                    </div>
                    <small className="text-muted">{item.confidence}% confidence</small>
                  </div>

                  <div className="d-flex justify-content-between align-items-center mb-3">
                    {item.suggestedOrder && (
                      <div>
                        <p className="mb-0 fw-bold">Order: {item.suggestedOrder} units</p>
                      </div>
                    )}
                    {item.suggestedPrice && (
                      <div>
                        <p className="mb-0 fw-bold text-warning">New Price: ${item.suggestedPrice}</p>
                      </div>
                    )}
                  </div>

                  <div className="d-grid gap-2">
                    <button className="btn btn-primary">Apply Recommendation</button>
                    <button className="btn btn-outline-secondary btn-sm">Review Later</button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AISuggestions;