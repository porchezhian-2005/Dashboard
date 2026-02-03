import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/auth/Login";
import DashboardHome from "./pages/dashboard/DashboardHome";
import ProductList from "./pages/products/ProductList";
import OrderList from "./pages/orders/OrderList";

import DashboardLayout from "./components/layout/DashboardLayout";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                {/* Public route */}
                <Route path="/login" element={<Login />} />

                {/* Dashboard routes */}
                <Route
                    path="/"
                    element={
                        <DashboardLayout>
                            <DashboardHome />
                        </DashboardLayout>
                    }
                />

                <Route
                    path="/products"
                    element={
                        <DashboardLayout>
                            <ProductList />
                        </DashboardLayout>
                    }
                />

                <Route
                    path="/orders"
                    element={
                        <DashboardLayout>
                            <OrderList />
                        </DashboardLayout>
                    }
                />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
