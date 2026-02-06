import React from 'react';
// 1. Added LogOut to the imports
import { Home, LayoutDashboard, Package, ShoppingCart, Users, BarChart3, Settings, User, LogOut } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const SidebarItem = ({ icon: Icon, label, path, active, isLogout }) => (
  <Link to={path} style={{
    display: 'flex', alignItems: 'center', gap: '15px', padding: '15px 20px',
    // 2. If it's a logout item, we can give it a red hint or keep it consistent
    color: active ? '#ff9900' : (isLogout ? '#ff4444' : '#999'), 
    textDecoration: 'none',
    background: active ? 'rgba(255, 153, 0, 0.1)' : 'transparent', 
    borderLeft: active ? '4px solid #ff9900' : '4px solid transparent',
    transition: '0.3s', 
    fontWeight: '600', 
    cursor: 'pointer'
  }}>
    <Icon size={20} /> <span>{label}</span>
  </Link>
);

const DashboardLayout = ({ children }) => {
  const location = useLocation();
  const sidebarWidth = '260px'; 

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#080808' }}>
      {/* Sidebar: Fixed to the left */}
      <div style={{ 
        width: sidebarWidth, 
        background: '#111', 
        borderRight: '1px solid #222', 
        position: 'fixed', 
        height: '100vh',
        zIndex: 1000,
        display: 'flex',        // 3. Use Flexbox to push logout to bottom
        flexDirection: 'column'
      }}>
        <div style={{ padding: '30px 20px', fontSize: '1.4rem', fontWeight: '900', color: '#ff9900' }}>
          Amazon Admin
        </div>

        {/* Navigation Section */}
        <div style={{ flexGrow: 1 }}> {/* This container grows to fill space */}
          <SidebarItem icon={Home} label="Home Page" path="/" active={location.pathname === '/'} />
          
          <div style={{ borderBottom: '1px solid #222', margin: '10px 20px' }}></div>

          <SidebarItem icon={LayoutDashboard} label="Dashboard" path="/dashboard" active={location.pathname === '/dashboard'} />
          <SidebarItem icon={Package} label="Products" path="/products" active={location.pathname === '/products'} />
          <SidebarItem icon={ShoppingCart} label="Orders" path="/orders" active={location.pathname === '/orders'} />
          <SidebarItem icon={Users} label="Customers" path="/customers" active={location.pathname === '/customers'} />
          <SidebarItem icon={BarChart3} label="Analytics" path="/analytics" active={location.pathname === '/analytics'} />
          <SidebarItem icon={Settings} label="Settings" path="/settings" active={location.pathname === '/settings'} />
          <SidebarItem icon={User} label="Profile" path="/profile" active={location.pathname === '/profile'} />
        </div>

        {/* 4. Logout Section: Fixed at the bottom */}
        <div style={{ borderTop: '1px solid #222', padding: '10px 0' }}>
          <SidebarItem 
            icon={LogOut} 
            label="Logout" 
            path="/logout" 
            active={location.pathname === '/logout'} 
            isLogout={true}
          />
        </div>
      </div>

      {/* Main Area: Explicitly Pushed */}
      <div style={{ 
        marginLeft: sidebarWidth, 
        flex: 1, 
        padding: '40px',
        width: `calc(100% - ${sidebarWidth})`,
        minHeight: '100vh'
      }}>
        {children}
      </div>
    </div>
  );
};

export default DashboardLayout;