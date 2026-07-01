import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./components/Login";
import Register from "./components/Register";
import ProtectedRoute from "./components/ProtectedRoute";
import MainLayout from "./layouts/MainLayout";

import Dashboard from "./pages/dashboard/Dashboard";
import Category from "./pages/Category";
import Product from "./pages/Product";
import Supplier from "./pages/Supplier";
import Customer from "./pages/Customer";
import Purchase from "./pages/Purchase";
import Sales from "./pages/Sales";
import Reports from "./pages/Reports";
import Profile from "./pages/Profile";
import Home from "./pages/Home";
function App() {
  return (
    <Routes>
      <Route path="/" element={<Home/>} />

      <Route path="/login" element={<Login />} />

      <Route path="/register" element={<Register />} />

      <Route
        element={
          <ProtectedRoute>
            <MainLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/categories" element={<Category />} />

        <Route path="/products" element={<Product />} />

        <Route path="/suppliers" element={<Supplier />} />

        <Route path="/customers" element={<Customer />} />

        <Route path="/purchases" element={<Purchase />} />

        <Route path="/sales" element={<Sales />} />

        <Route path="/reports" element={<Reports />} />

        <Route path="/profile" element={<Profile />} />
      </Route>

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default App;