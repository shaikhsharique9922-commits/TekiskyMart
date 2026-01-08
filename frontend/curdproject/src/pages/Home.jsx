import { useEffect, useState } from "react";
import API from "../services/api";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import VoiceSearch from "../components/VoiceSearch";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const { add } = useContext(CartContext);

  useEffect(() => load(), [search]);

  const load = async () => {
    const { data } = await API.get(`/products?search=${search}`);
    setProducts(data);
  };

  return (
    <>
      <h2>Products</h2>

      <input
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <VoiceSearch onResult={setSearch} />

      <div className="grid">
        {products.map((p) => (
          <div key={p._id} className="card">
            <img src={p.image} />
            <h4>{p.name}</h4>
            <p>₹{p.price}</p>
            <button onClick={() => add(p._id)}>Add to Cart</button>
          </div>
        ))}
      </div>
    </>
  );
}
