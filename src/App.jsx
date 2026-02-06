import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Homepage from './pages/Home/Homepage';
import DashboardLayout from './components/layout/DashboardLayout';

// Auth Pages
import Login from './pages/auth/login';
import Register from './pages/auth/Register'; 
import Logout from './pages/auth/logout';

// Dashboard Pages (Logic-Only)
import Dashboard from './pages/dashboard/Dashboard';
import Products from './pages/dashboard/Products';
import Orders from './pages/dashboard/Orders';
import Customers from './pages/dashboard/Customers';
import Analytics from './pages/dashboard/Analytics';
import Settings from './pages/dashboard/Settings';
import Profile from './pages/dashboard/Profile';

// Global Styles: Loaded once here for all components
import './index.css';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Homepage />} />
        <Route path="/login" element={<Login />} />
        {/* Added Register route */}
        <Route path="/register" element={<Register />} /> 
        
        {/* Logout Route: Triggers the exit logic */}
        <Route path="/logout" element={<Logout />} />

        {/* Private Admin Routes: All wrapped in DashboardLayout */}
        <Route path="/dashboard" element={
          <DashboardLayout><Dashboard /></DashboardLayout>
        } />

        <Route path="/products" element={
          <DashboardLayout><Products /></DashboardLayout>
        } />

        <Route path="/orders" element={
          <DashboardLayout><Orders /></DashboardLayout>
        } />

        <Route path="/customers" element={
          <DashboardLayout><Customers /></DashboardLayout>
        } />

        <Route path="/analytics" element={
          <DashboardLayout><Analytics /></DashboardLayout>
        } />

        <Route path="/settings" element={
          <DashboardLayout><Settings /></DashboardLayout>
        } />

        <Route path="/profile" element={
          <DashboardLayout><Profile /></DashboardLayout>
        } />

        {/* Fallback: Redirect unknown URLs to Home to prevent 404 errors */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;