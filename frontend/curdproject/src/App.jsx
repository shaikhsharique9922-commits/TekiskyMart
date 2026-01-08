import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Profile from "./pages/Profile";
import Cart from "./pages/Cart";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminRoute from "./components/AdminRoute";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminProducts from "./pages/admin/AdminProducts";
import AdminAddProduct from "./pages/admin/AdminAddProduct";
import AdminCategories from "./pages/admin/AdminCategories";


export default function App() {
  return (
    <BrowserRouter>
      <Navbar></Navbar>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/cart" element={<ProtectedRoute><Cart /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
      
      <Route path="/admin" element={
  <AdminRoute><AdminDashboard /></AdminRoute>
} />

<Route path="/admin/products" element={
  <AdminRoute><AdminProducts /></AdminRoute>
} />

<Route path="/admin/add-product" element={
  <AdminRoute><AdminAddProduct /></AdminRoute>
} />

<Route path="/admin/categories" element={
  <AdminRoute><AdminCategories /></AdminRoute>
} />
</Routes>
    </BrowserRouter>
    
  );
}
