// src/data/SidebarData.js
import { 
  LayoutDashboard, ShoppingBag, ShoppingCart, 
  Users, IndianRupee, BarChart3, Settings 
} from 'lucide-react';

export const sidebarLinks = [
  { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { name: 'Products', path: '/products', icon: ShoppingBag },
  { name: 'Orders', path: '/orders', icon: ShoppingCart },
  { name: 'Customers', path: '/customers', icon: Users },
  { name: 'Revenue', path: '/revenue', icon: IndianRupee },
  { name: 'Analytics', path: '/analytics', icon: BarChart3 },
  { name: 'Settings', path: '/settings', icon: Settings },
];