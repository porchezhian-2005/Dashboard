import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

function DashboardLayout({ children }) {
  return (
    <div className="dashboard-container">
      {/* Left side */}
      <Sidebar />

      {/* Right side */}
      <div className="dashboard-main">
        <Navbar />

        {/* Page content */}
        <div className="dashboard-content">
          {children}
        </div>
      </div>
    </div>
  );
}

export default DashboardLayout;
