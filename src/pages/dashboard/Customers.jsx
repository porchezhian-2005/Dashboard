import React, { useEffect, useRef } from 'react';
import * as echarts from 'echarts';
import { Users, UserPlus, Mail, Search } from 'lucide-react';

const Customers = () => {
  const chartRef = useRef(null);

  useEffect(() => {
    const myChart = echarts.init(chartRef.current);
  const option = {
      backgroundColor: 'transparent',
      tooltip: { 
        trigger: 'item',
        backgroundColor: '#1a1a1a',
        borderWidth: 0,
        textStyle: { color: '#fff' }
      },
      // FIXED LEGEND: Bold white text and better spacing
      legend: { 
        bottom: '0%', 
        left: 'center', 
        itemGap: 15, 
        textStyle: { 
          color: '#ffffff', // Changes text to pure white
          fontWeight: 'bold', // Makes text bold
          fontSize: 12 
        } 
      },
      series: [
        {
          name: 'Customer Type',
          type: 'pie',
          // ADJUSTED RADIUS: Moves chart up to prevent squashing the legend
          radius: ['45%', '75%'], 
          center: ['50%', '42%'], 
          avoidLabelOverlap: false,
          itemStyle: { 
            borderRadius: 8, 
            borderColor: '#121214', 
            borderWidth: 3 
          },
          label: { show: false },
          // ADDED EMPHASIS: Shows bold white label in center on hover
          emphasis: {
            label: {
              show: true,
              fontSize: 16,
              fontWeight: 'bold',
              color: '#fff'
            }
          },
          data: [
            { value: 1048, name: 'New Customers', itemStyle: { color: '#ff9900' } },
            { value: 735, name: 'Returning', itemStyle: { color: '#00C49F' } },
            { value: 580, name: 'VIP Members', itemStyle: { color: '#FFBB28' } }
          ]
        }
      ]
    };
    myChart.setOption(option);
    
    const handleResize = () => myChart.resize();
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      myChart.dispose();
    };
  }, []);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '30px' }}>
        <h2 style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Users color="#ff9900" /> Customer Directory
        </h2>
        <button className="header-get-started-small">
          <UserPlus size={18} style={{ marginRight: '8px' }} /> Invite Customer
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '20px', marginBottom: '30px' }}>
        {/* Chart Card */}
        <div style={{ background: '#121214', padding: '20px', borderRadius: '12px', border: '1px solid #222' }}>
          <h4 style={{ color: '#888', marginBottom: '15px' }}>Segmentation</h4>
          <div ref={chartRef} style={{ width: '100%', height: '250px' }} />
        </div>

        {/* Quick Search & Filter */}
        <div style={{ background: '#121214', padding: '25px', borderRadius: '12px', border: '1px solid #222' }}>
          <h4 style={{ color: '#888', marginBottom: '20px' }}>Recent Customers</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <CustomerRow name="Rahul Sharma" email="rahul@example.com" status="Active" />
            <CustomerRow name="Priya Patel" email="priya@example.com" status="Active" />
            <CustomerRow name="Amit Kumar" email="amit@example.com" status="Inactive" />
          </div>
        </div>
      </div>
    </div>
  );
};

const CustomerRow = ({ name, email, status }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px', background: '#080808', borderRadius: '8px', border: '1px solid #222' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
      <div style={{ width: '35px', height: '35px', borderRadius: '50%', background: '#222', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Mail size={16} color="#ff9900" />
      </div>
      <div>
        <div style={{ color: '#fff', fontWeight: '600', fontSize: '0.9rem' }}>{name}</div>
        <div style={{ color: '#666', fontSize: '0.8rem' }}>{email}</div>
      </div>
    </div>
    <span style={{ 
      fontSize: '0.75rem', 
      padding: '4px 8px', 
      borderRadius: '4px',
      background: status === 'Active' ? 'rgba(0, 255, 0, 0.1)' : 'rgba(255, 0, 0, 0.1)',
      color: status === 'Active' ? '#00ff00' : '#ff4444'
    }}>{status}</span>
  </div>
);

export default Customers;