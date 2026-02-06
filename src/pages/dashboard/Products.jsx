import React, { useState, useEffect, useRef } from 'react';
import { Plus, Search, Edit2, Trash2 } from 'lucide-react';
import * as echarts from 'echarts'; 
// 1. Corrected path to lowercase 'products'
import { products as initialData } from '../../data/products'; 
import '../../App.css';

const Products = () => {
  // Use state to manage the data so we can update the UI
  const [productList, setProductList] = useState(initialData);
  const [searchTerm, setSearchTerm] = useState("");

  console.log("Current Search State:", searchTerm);
  const chartRef = useRef(null); 

  // 2. Logic: Filter data based on search input
  const filteredProducts = productList.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
    
  );
  console.log("Filtered Data Count:", filteredProducts.length)

  useEffect(() => {
    if (!chartRef.current) return;
    const chartInstance = echarts.init(chartRef.current);
    console.log("Updating ECharts with data:", filteredProducts.map(p => p.name));

    const option = {
      backgroundColor: 'transparent',
      tooltip: { trigger: 'axis' },
      grid: { left: '5%', right: '5%', bottom: '30%', containLabel: true },
      xAxis: {
        type: 'category',
        data: filteredProducts.map(p => p.name),
        axisLabel: { color: '#999', rotate: 35, fontSize: 10, interval: 0 }
      },
      yAxis: { type: 'value', axisLabel: { color: '#999' }, splitLine: { lineStyle: { color: '#222' } } },
      series: [{
        data: filteredProducts.map(p => p.stock),
        type: 'bar',
        itemStyle: { color: '#ff9900', borderRadius: [4, 4, 0, 0] },
        barWidth: '30%'
      }]
    };

    chartInstance.setOption(option);
    const handleResize = () => chartInstance.resize();
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      chartInstance.dispose();
    };
  }, [filteredProducts]); // Reacts to search changes

  // 3. Logic: Handle Delete functionality
  const handleDelete = (id) => {
    if(window.confirm("Are you sure you want to delete this product?")) {
      const updatedList = productList.filter(item => item.id !== id);
      console.log("User requested delete for Product ID:", id);
      setProductList(updatedList);
    }
  };

  return (
    <div className="page-content">
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
        <h2 style={{ color: '#fff' }}>Product Management</h2>
        <button className="btn-primary">
          <Plus size={18} /> Add Product
        </button>
      </div>

      <div className="admin-card" style={{ marginBottom: '30px' }}>
        <div ref={chartRef} style={{ width: '100%', height: '300px' }} />
      </div>

      <div className="admin-card">
        <div style={{ position: 'relative', marginBottom: '20px' }}>
          <Search style={{ position: 'absolute', left: '12px', top: '12px', color: '#666' }} size={18} />
          <input 
            placeholder="Search products..." 
            className="auth-input"
            style={{ paddingLeft: '40px', width: '100%', maxWidth: '400px' }}
            onChange={(e) => setSearchTerm(e.target.value)} 
          />
        </div>

        <table className="admin-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Status</th>
              <th style={{ textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.map(p => (
              <tr key={p.id}>
                <td style={{ fontWeight: '600', color: '#fff' }}>{p.name}</td>
                <td>{p.category}</td>
                <td>₹{p.price.toLocaleString()}</td>
                <td>{p.stock}</td>
                <td>
                  <span style={{ 
                    padding: '4px 10px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 'bold',
                    background: p.status === 'In Stock' ? 'rgba(0, 255, 0, 0.1)' : 'rgba(255, 0, 0, 0.1)',
                    color: p.status === 'In Stock' ? '#00ff00' : '#ff4444'
                  }}>{p.status}</span>
                </td>
                <td style={{ textAlign: 'right' }}>
                  <Edit2 size={16} style={{ marginRight: '15px', cursor: 'pointer', color: '#666' }} />
                  <Trash2 
                    size={16} 
                    style={{ cursor: 'pointer', color: '#ff4444' }} 
                    onClick={() => handleDelete(p.id)} 
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Products;