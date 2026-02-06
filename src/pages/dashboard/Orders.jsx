import React, { useEffect, useRef } from 'react';
import * as echarts from 'echarts';

const Orders = () => {
  const chartRef = useRef(null);

  useEffect(() => {
    const myChart = echarts.init(chartRef.current);
    myChart.setOption({
      backgroundColor: 'transparent',
      xAxis: { type: 'category', data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], axisLine: { lineStyle: { color: '#444' } } },
      yAxis: { show: false }, // Keep it clean for the Orders view
      series: [{ 
        data: [15, 25, 18, 30, 22], 
        type: 'line', 
        smooth: true, 
        color: '#ff9900',
        areaStyle: { color: 'rgba(255, 153, 0, 0.1)' } 
      }]
    });
  }, []);

  return (
    <div>
      <h2 style={{ marginBottom: '30px' }}>Orders Tracking</h2>
      
      {/* Visual Analytics Summary */}
      <div style={{ background: '#121214', padding: '20px', borderRadius: '12px', marginBottom: '30px', border: '1px solid #222' }}>
        <h4 style={{ color: '#888', marginBottom: '10px' }}>Daily Order Volume</h4>
        <div ref={chartRef} style={{ width: '100%', height: '150px' }} />
      </div>

      {/* The Functional List */}
      <div style={{ background: '#121214', borderRadius: '12px', border: '1px solid #222' }}>
        {[1, 2, 3].map(order => (
          <div key={order} style={{ display: 'flex', justifyContent: 'space-between', padding: '20px', borderBottom: '1px solid #222' }}>
            <div>
              <div style={{ fontWeight: 'bold', color: '#fff' }}>Order #AMZ-9023{order}</div>
              <div style={{ fontSize: '0.85rem', color: '#666' }}>2 Items • Today</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ color: '#ff9900', fontWeight: 'bold' }}>₹1,299</div>
              <span style={{ fontSize: '0.75rem', color: '#00ff00' }}>● Shipped</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;