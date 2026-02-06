import React from 'react';
import { ShoppingBag } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import '../../App.css'; 

const Login = () => {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // Path logic: Navigate to dashboard after login
    navigate('/dashboard'); 
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <ShoppingBag size={40} color="var(--amazon-orange)" style={{ marginBottom: '20px' }} />
        <h2 style={{ marginBottom: '10px' }}>Admin Login</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '30px' }}>Enter your credentials to access the master dashboard.</p>
        
        <form onSubmit={handleLogin}>
          <div className="auth-input-group">
            <label>Email Address</label>
            <input type="email" className="auth-input" placeholder="admin@amazon.com" required />
          </div>
          
          <div className="auth-input-group">
            <label>Password</label>
            <input type="password" className="auth-input" placeholder="••••••••" required />
          </div>

          <button type="submit" className="get-started-btn" style={{ width: '100%', marginTop: '10px' }}>
            Login to Dashboard
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;