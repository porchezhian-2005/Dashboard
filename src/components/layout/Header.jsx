import React from 'react';
import { ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import '../../App.css';

const Header = () => {
  // Helper function to handle the popping color change
  const handleMouseOver = (e) => {
    e.target.style.color = '#ff9900';
  };

  const handleMouseOut = (e) => {
    e.target.style.color = '#999';
  };

  return (
    <nav className="main-header" style={{ 
      background: '#080808', 
      borderBottom: '1px solid #222',
      padding: '15px 0'
    }}>
      <div className="header-container" style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        maxWidth: '1200px', 
        margin: '0 auto',
        padding: '0 20px'
      }}>
        {/* LEFT: Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none' }}>
          <ShoppingBag size={28} color="#ff9900" />
          <span style={{ color: '#ff9900', fontSize: '1.4rem', fontWeight: '900' }}>
            E-commerce Master
          </span>
        </Link>

        {/* CENTER: Navigation */}
        <ul style={{ 
          display: 'flex', 
          gap: '30px', 
          listStyle: 'none', 
          margin: 0, 
          padding: 0,
          color: '#999',
          fontWeight: '600'
        }}>
          <li style={{ cursor: 'pointer', transition: '0.3s' }}>
            <Link to="/" 
              style={{ color: 'inherit', textDecoration: 'none' }}
              onMouseOver={handleMouseOver}
              onMouseOut={handleMouseOut}
            >Home</Link>
          </li>
          <li 
            style={{ cursor: 'pointer', transition: '0.3s' }}
            onMouseOver={handleMouseOver}
            onMouseOut={handleMouseOut}
          >Features</li>
          <li 
            style={{ cursor: 'pointer', transition: '0.3s' }}
            onMouseOver={handleMouseOver}
            onMouseOut={handleMouseOut}
          >About</li>
          <li style={{ cursor: 'pointer', transition: '0.3s' }}>
            <Link to="/dashboard" 
              style={{ color: 'inherit', textDecoration: 'none' }}
              onMouseOver={handleMouseOver}
              onMouseOut={handleMouseOut}
            >Dashboard</Link>
          </li>
        </ul>

        {/* RIGHT: Styled Action Buttons */}
        <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
          
          {/* LOGIN BUTTON: Wrapped in Link to navigate to /login */}
          <Link to="/login" style={{ textDecoration: 'none' }}>
            <button style={{ 
              background: 'transparent', 
              border: '1px solid #333', 
              color: '#fff', 
              padding: '8px 20px', 
              borderRadius: '6px',
              fontWeight: '600',
              cursor: 'pointer',
              transition: '0.3s'
            }}
            onMouseOver={(e) => e.target.style.borderColor = '#ff9900'}
            onMouseOut={(e) => e.target.style.borderColor = '#333'}
            >
              Login
            </button>
          </Link>
          
          <Link to="/dashboard" style={{ textDecoration: 'none' }}>
            <button style={{ 
              background: '#ff9900', 
              border: 'none', 
              color: '#000', 
              padding: '8px 20px', 
              borderRadius: '6px',
              fontWeight: 'bold',
              cursor: 'pointer',
              transition: '0.3s'
            }}
            onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
            onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
            >
              Get Started
            </button>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Header;