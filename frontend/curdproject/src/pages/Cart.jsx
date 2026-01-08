import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function Cart() {
  const { cart } = useContext(CartContext);

  return (
    <>
      <h3>Your Cart</h3>
      {cart.map((i) => (
        <div key={i._id}>
          {i.product?.name} — {i.quantity}
        </div>
      ))}
    </>
  );
}
