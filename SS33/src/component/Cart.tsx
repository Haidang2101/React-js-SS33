import { useSelector } from "react-redux";
import type { RootState } from "../store";
import CartItem from "./CartItem";

export default function Cart() {
  const cart = useSelector((state: RootState) => state.cart);

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div style={{ flex: 1, border: "1px solid #ccc", borderRadius: "5px" }}>
      <h3 style={{ background: "#f8d7da", color: "#333", padding: "10px" }}>
        Your Cart
      </h3>
      {cart.length === 0 ? (
        <p style={{ padding: "10px" }}>Empty product in your cart</p>
      ) : (
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th>STT</th>
              <th>Name</th>
              <th>Price</th>
              <th>Quantity</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {cart.map((item, index) => (
              <CartItem key={item.id} item={item} index={index} />
            ))}
          </tbody>
        </table>
      )}
      {cart.length > 0 && (
        <p style={{ padding: "10px", fontWeight: "bold", color: "red" }}>
          {total} USD
        </p>
      )}
    </div>
  );
}
