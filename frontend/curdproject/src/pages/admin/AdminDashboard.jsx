import { Link } from "react-router-dom";

export default function AdminDashboard() {
  return (
    <>
      <h2>Admin Panel</h2>

      <ul>
        <li><Link to="/admin/products">Products</Link></li>
        <li><Link to="/admin/add-product">Add Product</Link></li>
        <li><Link to="/admin/categories">Categories</Link></li>
      </ul>
    </>
  );
}
