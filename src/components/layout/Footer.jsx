import React from 'react';
import { ShoppingBag, Github, Twitter, Linkedin, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import '../../App.css';

const Footer = () => {
  return (
    <footer style={{ 
      background: '#080808', 
      borderTop: '1px solid #222', 
      padding: '60px 0 30px 0',
      marginTop: '100px'
    }}>
      <div style={{ 
        maxWidth: '1200px', 
        margin: '0 auto', 
        padding: '0 20px',
        display: 'flex', 
        justifyContent: 'space-between', // THE FIX: Spreads columns evenly
        flexWrap: 'wrap', // Ensures it looks good on mobile
        gap: '40px'
      }}>
        
        {/* Column 1: Brand Summary - Takes more space */}
        <div style={{ flex: '2', minWidth: '250px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
            <ShoppingBag size={24} color="#ff9900" />
            <span style={{ color: '#ff9900', fontSize: '1.2rem', fontWeight: '900' }}>
              E-commerce Master
            </span>
          </div>
          <p style={{ color: '#888', lineHeight: '1.6', fontSize: '0.95rem' }}>
            Empowering modern entrepreneurs with enterprise-level data visualization and management tools.
          </p>
        </div>

        {/* Column 2: Platform Links */}
        <div style={{ flex: '1', minWidth: '150px' }}>
          <h4 style={{ color: '#fff', marginBottom: '20px', fontSize: '1.1rem' }}>Platform</h4>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '12px' }}>
            <FooterLink to="/dashboard" text="Dashboard" />
            <FooterLink to="/analytics" text="Analytics" />
            <FooterLink to="/security" text="Security" />
            <FooterLink to="/pricing" text="Pricing" />
          </ul>
        </div>

        {/* Column 3: Support Links */}
        <div style={{ flex: '1', minWidth: '150px' }}>
          <h4 style={{ color: '#fff', marginBottom: '20px', fontSize: '1.1rem' }}>Support</h4>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '12px' }}>
            <FooterLink to="#" text="Documentation" />
            <FooterLink to="#" text="Help Center" />
            <FooterLink to="#" text="API Reference" />
            <FooterLink to="#" text="Community" />
          </ul>
        </div>

        {/* Column 4: Social Connectivity */}
        <div style={{ flex: '1', minWidth: '150px' }}>
          <h4 style={{ color: '#fff', marginBottom: '20px', fontSize: '1.1rem' }}>Follow Us</h4>
          <div style={{ display: 'flex', gap: '20px' }}>
            <Github size={20} style={{ color: '#999', cursor: 'pointer' }} />
            <Twitter size={20} style={{ color: '#999', cursor: 'pointer' }} />
            <Linkedin size={20} style={{ color: '#999', cursor: 'pointer' }} />
            <Mail size={20} style={{ color: '#999', cursor: 'pointer' }} />
          </div>
        </div>
      </div>
      
      {/* Centered Copyright Section */}
      <div style={{ 
        textAlign: 'center', 
        marginTop: '60px', 
        paddingTop: '30px', 
        borderTop: '1px solid #1a1a1a',
        color: '#555',
        fontSize: '0.85rem'
      }}>
        <p>&copy; 2026 E-commerce Master Dashboard. All rights reserved.</p>
      </div>
    </footer>
  );
};

// Small helper component for consistent links
const FooterLink = ({ to, text }) => (
  <li>
    <Link to={to} style={{ 
      color: '#888', 
      textDecoration: 'none', 
      fontSize: '0.9rem',
      transition: '0.3s'
    }}
    onMouseOver={(e) => e.target.style.color = '#ff9900'}
    onMouseOut={(e) => e.target.style.color = '#888'}
    >
      {text}
    </Link>
  </li>
);

export default Footer;