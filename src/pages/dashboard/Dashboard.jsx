import React, { useEffect, useRef } from 'react';
import * as echarts from 'echarts';

const Dashboard = () => {
  const chartRef = useRef(null);

  useEffect(() => {
    // Initialize ECharts instance
    const myChart = echarts.init(chartRef.current);

    const option = {
      backgroundColor: 'transparent',
      tooltip: {
        trigger: 'axis',
        backgroundColor: '#222',
        borderColor: '#333',
        textStyle: { color: '#fff' }
      },
      xAxis: {
        type: 'category',
        data: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        axisLine: { lineStyle: { color: '#555' } }
      },
      yAxis: {
        type: 'value',
        splitLine: { lineStyle: { color: '#222' } },
        axisLine: { lineStyle: { color: '#555' } }
      },
      series: [
        {
          data: [4000, 3000, 5000, 45231, 38000, 52000],
          type: 'line',
          smooth: true,
          lineStyle: { color: '#ff9900', width: 4 },
          itemStyle: { color: '#ff9900' },
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: 'rgba(255, 153, 0, 0.3)' },
              { offset: 1, color: 'rgba(255, 153, 0, 0)' }
            ])
          }
        }
      ]
    };

    myChart.setOption(option);

    // Handle window resize
    const handleResize = () => myChart.resize();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      myChart.dispose();
    };
  }, []);

  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title" style={{ marginBottom: '30px' }}>Dashboard Overview</h1>

      {/* KPI Stats Grid */}
      <div className="stats-grid" style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(4, 1fr)', 
        gap: '20px', 
        marginBottom: '40px' 
      }}>
        <StatCard title="Total Sales" value="₹45,231" color="#ff9900" />
        <StatCard title="Active Orders" value="12" color="#00C49F" />
        <StatCard title="Total Products" value="148" color="#FFBB28" />
        <StatCard title="Total Customers" value="892" color="#FF8042" />
      </div>

      {/* Chart Container */}
      <div className="chart-card" style={{ 
        background: '#121214', 
        padding: '30px', 
        borderRadius: '15px', 
        border: '1px solid #222' 
      }}>
        <h3 style={{ marginBottom: '25px', color: '#ff9900' }}>Monthly Revenue Performance</h3>
        <div ref={chartRef} style={{ width: '100%', height: '400px' }} />
      </div>
    </div>
  );
};

const StatCard = ({ title, value, color }) => (
  <div style={{ 
    background: '#121214', 
    padding: '25px', 
    borderRadius: '12px', 
    borderLeft: `5px solid ${color}`,
    borderTop: '1px solid #222',
    borderRight: '1px solid #222',
    borderBottom: '1px solid #222'
  }}>
    <div style={{ color: '#888', fontSize: '0.9rem', marginBottom: '10px' }}>{title}</div>
    <div style={{ fontSize: '1.8rem', fontWeight: '800', color: '#fff' }}>{value}</div>
  </div>
);

export default Dashboard;