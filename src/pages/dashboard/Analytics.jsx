import React, { useEffect, useRef } from 'react';
import * as echarts from 'echarts';
import { TrendingUp, TrendingDown, DollarSign, Package } from 'lucide-react';

const Analytics = () => {
  const chartRef = useRef(null);

  useEffect(() => {
    const myChart = echarts.init(chartRef.current);
    console.log("Mychart");
    

    const option = {
      backgroundColor: 'transparent',
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'cross' }
      },
      legend: {
        data: ['Revenue', 'Profit', 'Growth %'],
        textStyle: { color: '#fff', fontWeight: 'bold' },
        bottom: '0%'
      },
      grid: {
        left: '3%', right: '4%', bottom: '15%', top: '10%', containLabel: true
      },
      xAxis: [
        {
          type: 'category',
          data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
          axisPointer: { type: 'shadow' },
          axisLabel: { color: '#888' }
        }
      ],
      yAxis: [
        {
          type: 'value',
          name: 'Amount',
          min: 0,
          max: 100000,
          interval: 20000,
          axisLabel: { formatter: '₹{value}', color: '#888' },
          splitLine: { lineStyle: { color: '#222' } }
        },
        {
          type: 'value',
          name: 'Growth',
          min: 0,
          max: 100,
          interval: 20,
          axisLabel: { formatter: '{value}%', color: '#ff9900' },
          splitLine: { show: false }
        }
      ],
      series: [
        {
          name: 'Revenue',
          type: 'bar',
          data: [45000, 52000, 48000, 61000, 55000, 80000, 95000],
          itemStyle: { color: '#ff9900', borderRadius: [5, 5, 0, 0] }
        },
        {
          name: 'Profit',
          type: 'bar',
          data: [20000, 25000, 22000, 30000, 28000, 45000, 55000],
          itemStyle: { color: '#00C49F', borderRadius: [5, 5, 0, 0] }
        },
        {
          name: 'Growth %',
          type: 'line',
          yAxisIndex: 1,
          data: [35, 42, 38, 55, 48, 70, 85],
          lineStyle: { width: 4, color: '#FFBB28' },
          symbol: 'circle',
          symbolSize: 10
        }
      ]
    };

    myChart.setOption(option);
    window.addEventListener('resize', () => myChart.resize());
    return () => myChart.dispose();
  }, []);

  return (
    <div style={{ color: '#fff' }}>
      <h2 style={{ marginBottom: '30px' }}>Company Growth Analytics</h2>

      {/* Financial KPI Grid */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(4, 1fr)', 
        gap: '20px', 
        marginBottom: '40px' 
      }}>
        <AnalyticCard title="Total Revenue" value="₹4,36,000" icon={DollarSign} trend="+12.5%" isUp={true} />
        <AnalyticCard title="Net Profit" value="₹2,27,000" icon={TrendingUp} trend="+8.2%" isUp={true} />
        <AnalyticCard title="Operating Loss" value="₹12,400" icon={TrendingDown} trend="-2.1%" isUp={false} />
        <AnalyticCard title="Items Sold" value="1,452" icon={Package} trend="+15%" isUp={true} />
      </div>

      {/* Main Growth Chart */}
      <div style={{ 
        background: '#121214', 
        padding: '30px', 
        borderRadius: '16px', 
        border: '1px solid #222' 
      }}>
        <h3 style={{ marginBottom: '25px', color: '#ff9900' }}>Profit vs Revenue Trends</h3>
        <div ref={chartRef} style={{ width: '100%', height: '450px' }} />
      </div>
    </div>
  );
};

const AnalyticCard = ({ title, value, icon: Icon, trend, isUp }) => (
  <div style={{ 
    background: '#121214', 
    padding: '20px', 
    borderRadius: '12px', 
    border: '1px solid #222' 
  }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
      <Icon size={20} color="#ff9900" />
      <span style={{ color: isUp ? '#00ff00' : '#ff4444', fontSize: '0.8rem', fontWeight: 'bold' }}>
        {trend}
      </span>
    </div>
    <div style={{ color: '#888', fontSize: '0.85rem', marginBottom: '5px' }}>{title}</div>
    <div style={{ fontSize: '1.5rem', fontWeight: '800' }}>{value}</div>
  </div>
);

export default Analytics;