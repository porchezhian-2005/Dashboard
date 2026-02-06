import React from 'react';
import { UserCircle } from 'lucide-react';
import { sidebarLinks } from '../../data/sidebarData'; // Importing your logic-driven data
import '../../App.css';

const Sidebar = () => {
  return (
    <div className="sidebar-content">
      {/* Branding */}
      <div className="sidebar-brand">
        <h2>Amazon Admin</h2>
      </div>

      {/* Navigation Links - Logical mapping from data folder */}
      <nav className="sidebar-nav">
        {sidebarLinks.map((item, index) => (
          <div key={index} className={`nav-item ${item.name === 'Dashboard' ? 'active' : ''}`}>
            <item.icon size={20} />
            <span className="nav-label">{item.name}</span>
          </div>
        ))}
      </nav>

      {/* Profile Section at the bottom */}
      <div className="sidebar-footer">
        <UserCircle size={24} className="profile-icon" />
        <span className="profile-text">Profile</span>
      </div>
    </div>
  );
};

export default Sidebar;