import React, { useEffect } from 'react';
import * as echarts from 'echarts';
import { orders } from '../../data/orders'; // Importing your logical data
import '../../App.css';

const DashboardHome = () => {
  useEffect(() => {
    // Logic to initialize the Bar Chart
    const chartDom = document.getElementById('main-chart');
    const myChart = echarts.init(chartDom);
    
    const option = {
      tooltip: { trigger: 'axis' },
      xAxis: { 
        type: 'category', 
        data: orders.map(o => o.month.substring(0, 3)) // Using logical data
      },
      yAxis: { type: 'value' },
      series: [
        {
          name: 'Revenue',
          type: 'bar',
          data: orders.map(o => o.revenue),
          itemStyle: { color: '#0077be' }, // Ocean Blue
          barWidth: '40%'
        }
      ]
    };

    myChart.setOption(option);

    // Handle window resize
    const handleResize = () => myChart.resize();
    window.addEventListener('resize', handleResize);
    
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">Dashboard Overview</h1>

      {/* KPI Stats Grid */}
      <div className="stats-grid">
        <StatCard title="Total Sales" value="₹45,231" color="#7c3aed" />
        <StatCard title="Active Orders" value="12" color="#0ea5e9" />
        <StatCard title="Total Products" value="148" color="#10b981" />
        <StatCard title="Total Customers" value="892" color="#f59e0b" />
      </div>

      {/* Container for ECharts */}
      <div className="chart-card">
        <h3 className="chart-header">Monthly Revenue Performance</h3>
        <div id="main-chart" className="echart-container">
           {/* ECharts will render here */}
        </div>
      </div>
    </div>
  );
};

// Reusable Metric Card Component
const StatCard = ({ title, value, color }) => (
  <div className="stat-card" style={{ borderLeft: `6px solid ${color}` }}>
    <p className="stat-label">{title}</p>
    <h2 className="stat-value">{value}</h2>
  </div>
);

export default DashboardHome;