import React from 'react';
import { ShoppingBag, Zap, ShieldCheck, Globe } from 'lucide-react';
// 1. Import Link for smooth SPA navigation
import { Link } from 'react-router-dom'; 
import Header from '../../components/layout/Header';
import Footer from '../../components/layout/Footer';

const Homepage = () => {
  return (
    <div className="landing-container">
      <Header />
      
      {/* Hero Section */}
      <section style={{ textAlign: 'center', marginTop: '40px' }}>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '15px' }}>
          <ShoppingBag size={55} color="#ff9900" />
          <h1 style={{ fontSize: '4rem', color: '#ff9900', fontWeight: '900' }}>
            E-commerce Master
          </h1>
        </div>
        
        <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', marginTop: '40px' }}>
          {/* Dashboard Entry */}
          <Link to="/dashboard" style={{ textDecoration: 'none' }}>
            <button className="get-started-btn">Get Started</button>
          </Link>
          
          {/* 2. UPDATE: Wrap Create Account in a Link to /register */}
          <Link to="/register" style={{ textDecoration: 'none' }}>
            <button className="create-account-btn">Create Account</button>
          </Link>
        </div>
      </section>

      {/* About Us Section */}
      <section style={{ maxWidth: '850px', margin: '100px auto', textAlign: 'center' }}>
        <h2 style={{ fontSize: '3rem', fontWeight: '800', marginBottom: '40px' }}>About Us</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <FeatureRow Icon={Zap} title="Smart Dashboard" desc="Complete real-time oversight of your business health." />
          <FeatureRow Icon={ShieldCheck} title="Secure Manager" desc="End-to-end data encryption for all product inventory." />
          <FeatureRow Icon={Globe} title="Live Analytics" desc="Track global sales trends and customer behavior daily." />
        </div>
      </section>

      <Footer />
    </div>
  );
};

const FeatureRow = ({ Icon, title, desc }) => (
  <div style={{ 
    background: '#121214', 
    padding: '30px', 
    borderRadius: '12px', 
    display: 'flex', 
    alignItems: 'center', 
    gap: '30px', 
    border: '1px solid #222', 
    textAlign: 'left' 
  }}>
    <Icon color="#ff9900" size={35} />
    <div>
      <h3 style={{ color: '#ff9900', marginBottom: '5px' }}>{title}</h3>
      <p style={{ color: '#888' }}>{desc}</p>
    </div>
  </div>
);

export default Homepage;