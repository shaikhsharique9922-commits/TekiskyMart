import { createContext, useState, useEffect, useContext } from "react";
import API from "../services/api";
import { AuthContext } from "./AuthContext";

export const CartContext = createContext();

export default function CartProvider({ children }) {
  const { user } = useContext(AuthContext);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    if (user) loadCart();
  }, [user]);

  const loadCart = async () => {
    const { data } = await API.get("/cart");
    setCart(data?.items || []);
  };

  const add = async (product) => {
    if (!user) return alert("Please login first");
    await API.post("/cart", { product, quantity: 1 });
    loadCart();
  };

  return (
    <CartContext.Provider value={{ cart, add }}>
      {children}
    </CartContext.Provider>
  );
}
