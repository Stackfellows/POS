import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import { usePOS } from '../../context/POSContext';
import Login from '../auth/Login';

interface POSInterfaceProps {
  children: React.ReactNode;
}

const POSInterface: React.FC<POSInterfaceProps> = ({ children }) => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { state } = usePOS();

  if (!state.currentUser) {
    return <Login />;
  }

  return (
    <div className="d-flex">
      {/* Mobile Menu Toggle */}
      <button
        className="btn btn-primary d-md-none position-fixed top-0 start-0 m-3"
        style={{ zIndex: 1001 }}
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
      >
        {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Sidebar */}
      <div className={`sidebar ${sidebarCollapsed ? 'sidebar-collapsed' : ''} ${mobileMenuOpen ? 'show' : ''} d-md-block`}>
        <Sidebar 
          collapsed={sidebarCollapsed} 
          onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
          onMobileClose={() => setMobileMenuOpen(false)}
        />
      </div>

      {/* Main Content */}
      <div 
        className="flex-grow-1 main-content"
        style={{ 
          marginLeft: window.innerWidth >= 768 ? (sidebarCollapsed ? '60px' : '250px') : '0'
        }}
      >
        <Navbar />
        <div className="container-fluid p-4">
          {children}
        </div>
      </div>

      {/* Mobile Backdrop */}
      {mobileMenuOpen && (
        <div 
          className="position-fixed w-100 h-100 d-md-none"
          style={{ backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 999 }}
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
    </div>
  );
};

export default POSInterface;