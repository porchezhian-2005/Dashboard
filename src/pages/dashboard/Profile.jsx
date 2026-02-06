import React from 'react';
import { User, Mail, ShieldCheck, Camera } from 'lucide-react';

const Profile = () => {
  return (
    <div style={{ maxWidth: '800px' }}>
      <h2 style={{ marginBottom: '30px' }}>Admin Profile</h2>

      {/* Header Profile Card */}
      <div style={{ background: '#121214', padding: '40px', borderRadius: '12px', border: '1px solid #222', textAlign: 'center', marginBottom: '30px' }}>
        <div style={{ position: 'relative', width: '120px', margin: '0 auto 20px' }}>
          <div style={{ width: '120px', height: '120px', borderRadius: '60px', background: '#222', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '3px solid #ff9900' }}>
            <User size={60} color="#ff9900" />
          </div>
          <button style={{ position: 'absolute', bottom: '5px', right: '5px', background: '#ff9900', border: 'none', borderRadius: '50%', padding: '8px', cursor: 'pointer' }}>
            <Camera size={16} color="white" />
          </button>
        </div>
        <h3 style={{ color: '#fff', fontSize: '1.5rem' }}>Admin Name</h3>
        <p style={{ color: '#888' }}>Super Administrator</p>
      </div>

      {/* Profile Details */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        <DetailBox icon={Mail} label="Email Address" value="admin@amazon.com" />
        <DetailBox icon={ShieldCheck} label="Account Status" value="Verified" color="#00ff00" />
      </div>
    </div>
  );
};

const DetailBox = ({ icon: Icon, label, value, color = "#fff" }) => (
  <div style={{ background: '#121214', padding: '20px', borderRadius: '12px', border: '1px solid #222', display: 'flex', alignItems: 'center', gap: '15px' }}>
    <Icon color="#ff9900" size={24} />
    <div>
      <div style={{ color: '#666', fontSize: '0.85rem' }}>{label}</div>
      <div style={{ color: color, fontWeight: 'bold' }}>{value}</div>
    </div>
  </div>
);

export default Profile;