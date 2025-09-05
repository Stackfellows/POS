import React from 'react';
import { 
  Home, Package, Users, BarChart3, Settings, 
  ShoppingCart, CreditCard, Smartphone, Cloud,
  Brain, Menu
} from 'lucide-react';

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
  onMobileClose: () => void;
}

const menuItems = [
  { icon: Home, label: 'Dashboard', id: 'dashboard', color: 'text-primary' },
  { icon: ShoppingCart, label: 'Sales', id: 'sales', color: 'text-success' },
  { icon: Package, label: 'Inventory', id: 'inventory', color: 'text-warning' },
  { icon: Users, label: 'Customers', id: 'customers', color: 'text-info' },
  { icon: CreditCard, label: 'Payments', id: 'payments', color: 'text-purple' },
  { icon: BarChart3, label: 'Reports', id: 'reports', color: 'text-secondary' },
  { icon: Smartphone, label: 'Mobile POS', id: 'mobile', color: 'text-success' },
  { icon: Brain, label: 'AI Features', id: 'ai', color: 'text-primary' },
  { icon: Cloud, label: 'Cloud Sync', id: 'cloud', color: 'text-info' },
  { icon: Settings, label: 'Settings', id: 'settings', color: 'text-secondary' },
];

const Sidebar: React.FC<SidebarProps> = ({ collapsed, onToggle, onMobileClose }) => {
  const handleMenuClick = (id: string) => {
    // In a real app, this would trigger navigation
    console.log(`Navigate to ${id}`);
    onMobileClose();
  };

  return (
    <div className={`bg-dark text-white p-3 ${collapsed ? 'sidebar-collapsed' : ''}`} style={{ width: collapsed ? '60px' : '250px' }}>
      <div className="d-flex align-items-center justify-content-between mb-4">
        {!collapsed && (
          <h5 className="mb-0 fw-bold">POS System</h5>
        )}
        <button 
          className="btn btn-link text-white p-0 d-none d-md-block"
          onClick={onToggle}
        >
          <Menu size={20} />
        </button>
      </div>

      <nav className="nav flex-column">
        {menuItems.map((item) => (
          <button
            key={item.id}
            className="nav-link text-white d-flex align-items-center py-3 border-0 bg-transparent w-100 text-start"
            onClick={() => handleMenuClick(item.id)}
            title={collapsed ? item.label : undefined}
          >
            <item.icon size={20} className={item.color} />
            {!collapsed && (
              <span className="ms-3">{item.label}</span>
            )}
          </button>
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;