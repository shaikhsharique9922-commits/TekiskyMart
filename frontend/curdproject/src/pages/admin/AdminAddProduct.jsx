import { useState, useEffect } from "react";
import API from "../../services/api";

export default function AdminAddProduct() {
  const [form, setForm] = useState({
    name: "",
    price: "",
    description: "",
    stock: "",
    category: "",
  });

  const [file, setFile] = useState(null);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);

  // 🔹 Load categories on mount
  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      const { data } = await API.get("/categories");
      setCategories(data);
    } catch (error) {
      console.error("CATEGORY LOAD ERROR:", error);
    }
  };

  // 🔹 Submit product
  const submit = async (e) => {
    e.preventDefault();

    // ✅ Basic validations
    if (!file) {
      alert("Please select an image");
      return;
    }

    if (!form.name || !form.price || !form.category) {
      alert("Name, Price and Category are required");
      return;
    }

    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      fd.append("image", file); // ⚠️ MUST be "image"

      await API.post("/products", fd, {
        headers: {
          Authorization: `Bearer ${token}`, // 🔥 FIX
          "Content-Type": "multipart/form-data",
        },
      });

      alert("✅ Product added successfully");

      // Reset form
      setForm({
        name: "",
        price: "",
        description: "",
        stock: "",
        category: "",
      });
      setFile(null);
    } catch (err) {
      console.error("ADD PRODUCT ERROR:", err?.response?.data || err);
      alert("❌ Product add failed — check console");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submit} style={{ maxWidth: 400 }}>
      <h2>Add Product</h2>

      <input
        placeholder="Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        required
      />

      <input
        type="number"
        placeholder="Price"
        value={form.price}
        onChange={(e) => setForm({ ...form, price: e.target.value })}
        required
      />

      <textarea
        placeholder="Description"
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
      />

      <input
        type="number"
        placeholder="Stock"
        value={form.stock}
        onChange={(e) => setForm({ ...form, stock: e.target.value })}
      />

      <select
        value={form.category}
        onChange={(e) => setForm({ ...form, category: e.target.value })}
        required
      >
        <option value="">Select category</option>
        {categories.map((c) => (
          <option key={c._id} value={c._id}>
            {c.name}
          </option>
        ))}
      </select>

      <input
        type="file"
        accept="image/*"
        onChange={(e) => setFile(e.target.files[0])}
        required
      />

      <button type="submit" disabled={loading}>
        {loading ? "Adding..." : "Add Product"}
      </button>
    </form>
  );
}
