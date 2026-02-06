import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Logout = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // 1. Clear user data (Session/Local Storage)
    localStorage.removeItem('userToken'); 
    
    // 2. Redirect to Home or Login after 1 second
    const timer = setTimeout(() => {
      navigate('/');
    }, 1000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div style={{ 
      height: '100vh', 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      background: '#080808', 
      color: '#ff9900' 
    }}>
      <h2>Logging out safely...</h2>
    </div>
  );
};

export default Logout;