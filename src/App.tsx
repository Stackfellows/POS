import React, { useState } from "react";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import { ThemeProvider } from "./context/ThemeContext";
import { POSProvider } from "./context/POSContext";
import POSInterface from "./components/layout/POSInterface";
import Dashboard from "./components/dashboard/Dashboard";
import StockTracker from "./components/inventory/StockTracker";
import StockAlerts from "./components/inventory/StockAlerts";
import AutoReorder from "./components/inventory/AutoReorder";
import SalesAnalytics from "./components/inventory/SalesAnalytics";
import PurchaseHistory from "./components/customers/PurchaseHistory";
import LoyaltyProgram from "./components/customers/LoyaltyProgram";
import Promotions from "./components/customers/Promotions";
import POSCheckout from "./components/sales/POSCheckout";
import ReceiptViewer from "./components/payments/ReceiptViewer";
import SalesReports from "./components/reports/SalesReports";
import EmployeePerformance from "./components/reports/EmployeePerformance";
import AIPredictions from "./components/ai/AIPredictions";
import AISuggestions from "./components/ai/AISuggestions";
import AIChatAssistant from "./components/ai/AIChatAssistant";
import MobileCheckout from "./components/mobile/MobileCheckout";
import QRScanner from "./components/mobile/QRScanner";
import CloudSync from "./components/cloud/CloudSync";
import BranchManager from "./components/cloud/BranchManager";

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState("dashboard");

  const renderCurrentView = () => {
    switch (currentView) {
      case "dashboard":
        return <Dashboard />;
      case "checkout":
        return <POSCheckout />;
      case "inventory":
        return <StockTracker />;
      case "stock-alerts":
        return <StockAlerts />;
      case "auto-reorder":
        return <AutoReorder />;
      case "sales-analytics":
        return <SalesAnalytics />;
      case "purchase-history":
        return <PurchaseHistory />;
      case "loyalty":
        return <LoyaltyProgram />;
      case "promotions":
        return <Promotions />;
      case "receipts":
        return <ReceiptViewer />;
      case "reports":
        return <SalesReports />;
      case "employee-performance":
        return <EmployeePerformance />;
      case "ai-predictions":
        return <AIPredictions />;
      case "ai-suggestions":
        return <AISuggestions />;
      case "ai-chat":
        return <AIChatAssistant />;
      case "mobile-checkout":
        return <MobileCheckout />;
      case "qr-scanner":
        return <QRScanner />;
      case "cloud-sync":
        return <CloudSync />;
      case "branch-manager":
        return <BranchManager />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <ThemeProvider>
      <POSProvider>
        <POSInterface>
          {/* Quick Navigation for Demo */}
          <div className="row mb-4">
            <div className="col-12">
              <div className="card border-0 shadow-sm">
                <div className="card-body">
                  <h6 className="card-title">Quick Navigation (Demo)</h6>
                  <div className="btn-group flex-wrap">
                    <button
                      className="btn btn-sm btn-outline-primary"
                      onClick={() => setCurrentView("dashboard")}
                    >
                      Dashboard
                    </button>
                    <button
                      className="btn btn-sm btn-outline-success"
                      onClick={() => setCurrentView("checkout")}
                    >
                      Sales
                    </button>
                    <button
                      className="btn btn-sm btn-outline-warning"
                      onClick={() => setCurrentView("inventory")}
                    >
                      Inventory
                    </button>
                    <button
                      className="btn btn-sm btn-outline-info"
                      onClick={() => setCurrentView("purchase-history")}
                    >
                      Customers
                    </button>
                    <button
                      className="btn btn-sm btn-outline-dark"
                      onClick={() => setCurrentView("receipts")}
                    >
                      Payments
                    </button>
                    <button
                      className="btn btn-sm btn-outline-secondary"
                      onClick={() => setCurrentView("reports")}
                    >
                      Reports
                    </button>
                    <button
                      className="btn btn-sm btn-outline-purple"
                      onClick={() => setCurrentView("ai-predictions")}
                    >
                      AI Features
                    </button>
                    <button
                      className="btn btn-sm btn-outline-success"
                      onClick={() => setCurrentView("mobile-checkout")}
                    >
                      Mobile POS
                    </button>
                    <button
                      className="btn btn-sm btn-outline-info"
                      onClick={() => setCurrentView("cloud-sync")}
                    >
                      Cloud Sync
                    </button>
                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => setCurrentView("settings")}
                    >
                      Settings
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {renderCurrentView()}
        </POSInterface>
      </POSProvider>
    </ThemeProvider>
  );
};

export default App;
