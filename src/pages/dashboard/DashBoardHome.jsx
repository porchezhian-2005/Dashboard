function DashboardHome() {
  return (
    <div className="dashboard-home">
      <h2>Dashboard Overview</h2>

      <div className="dashboard-cards">
        <div className="card">
          <h3>Total Products</h3>
          <p>120</p>
        </div>

        <div className="card">
          <h3>Total Orders</h3>
          <p>540</p>
        </div>

        <div className="card">
          <h3>Total Revenue</h3>
          <p>₹8,50,000</p>
        </div>
      </div>
    </div>
  );
}

export default DashboardHome;
