// src/data/Orders.jsx

export const orders = [
  {
    id: "ORD-001",
    month: "January",
    revenue: 45231,
    orderCount: 120,
    status: "Delivered",
    customer: "John Doe"
  },
  {
    id: "ORD-002",
    month: "February",
    revenue: 52100,
    orderCount: 145,
    status: "Processing",
    customer: "Jane Smith"
  },
  {
    id: "ORD-003",
    month: "March",
    revenue: 48900,
    orderCount: 132,
    status: "Delivered",
    customer: "Arun Kumar"
  },
  {
    id: "ORD-004",
    month: "April",
    revenue: 61200,
    orderCount: 185,
    status: "Pending",
    customer: "Sara Wilson"
  },
  {
    id: "ORD-005",
    month: "May",
    revenue: 55000,
    orderCount: 160,
    status: "Delivered",
    customer: "Mike Ross"
  }
];

// Helper data for charts (summarized)
export const monthlyRevenueData = orders.map(item => ({
  month: item.month.substring(0, 3), // e.g., "Jan"
  revenue: item.revenue
}));