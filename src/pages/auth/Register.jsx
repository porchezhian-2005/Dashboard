import React from 'react';
import { ShoppingBag, User, Mail, Lock } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import '../../App.css'; 

const Register = () => {
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    // Logic: Save user to MongoDB and then navigate
    navigate('/dashboard'); 
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <ShoppingBag size={40} color="var(--amazon-orange)" style={{ marginBottom: '20px' }} />
        <h2>Create Account</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '30px' }}>Join E-commerce Master today.</p>
        
        <form onSubmit={handleRegister}>
          <div className="auth-input-group">
            <label><User size={16} /> Full Name</label>
            <input type="text" className="auth-input" placeholder="John Doe" required />
          </div>

          <div className="auth-input-group">
            <label><Mail size={16} /> Email Address</label>
            <input type="email" className="auth-input" placeholder="admin@amazon.com" required />
          </div>
          
          <div className="auth-input-group">
            <label><Lock size={16} /> Password</label>
            <input type="password" className="auth-input" placeholder="••••••••" required />
          </div>

          <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '10px' }}>
            Sign Up
          </button>
        </form>

        <p style={{ marginTop: '20px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
          Already have an account? <Link to="/login" style={{ color: 'var(--amazon-orange)', textDecoration: 'none' }}>Login</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;