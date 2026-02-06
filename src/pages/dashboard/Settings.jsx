import React from 'react';
import { Settings as SettingsIcon, Save } from 'lucide-react';

const Settings = () => {
  return (
    <div style={{ maxWidth: '800px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '30px' }}>
        <SettingsIcon size={28} color="#ff9900" />
        <h2>Store Settings</h2>
      </div>

      <div style={{ background: '#121214', padding: '30px', borderRadius: '12px', border: '1px solid #222' }}>
        <div style={{ display: 'grid', gap: '25px' }}>
          
          <div>
            <label style={{ display: 'block', color: '#888', marginBottom: '8px', fontSize: '0.9rem' }}>Store Name</label>
            <input 
              type="text" 
              defaultValue="Amazon Admin Store" 
              style={{ width: '100%', background: '#080808', border: '1px solid #333', padding: '12px', color: 'white', borderRadius: '8px' }} 
            />
          </div>

          <div>
            <label style={{ display: 'block', color: '#888', marginBottom: '8px', fontSize: '0.9rem' }}>Support Email</label>
            <input 
              type="email" 
              defaultValue="support@amazon-admin.com" 
              style={{ width: '100%', background: '#080808', border: '1px solid #333', padding: '12px', color: 'white', borderRadius: '8px' }} 
            />
          </div>

          <div>
            <label style={{ display: 'block', color: '#888', marginBottom: '8px', fontSize: '0.9rem' }}>Currency</label>
            <select style={{ width: '100%', background: '#080808', border: '1px solid #333', padding: '12px', color: 'white', borderRadius: '8px' }}>
              <option>INR (₹)</option>
              <option>USD ($)</option>
            </select>
          </div>

          <button className="get-started-btn" style={{ width: 'fit-content', padding: '0 40px', marginTop: '10px' }}>
            <Save size={18} style={{ marginRight: '10px' }} /> Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

export default Settings;