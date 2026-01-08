import { useEffect, useState } from "react";
import API from "../../services/api";

export default function AdminProducts() {
  const [products, setProducts] = useState([]);

  useEffect(() => load(), []);

  const load = async () => {
    const { data } = await API.get("/products");
    setProducts(data);
  };

  return (
    <>
      <h3>Products</h3>
      {products.map(p => (
        <div key={p._id}>
          {p.name} — ₹{p.price}
        </div>
      ))}
    </>
  );
}
