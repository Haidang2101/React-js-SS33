import { useDispatch } from "react-redux";
import type { Product } from "../reducers/productsReducer";

type Props = { product: Product };

export default function ProductItem({ product }: Props) {
  const dispatch = useDispatch();

  const addToCart = () => {
    dispatch({ type: "ADD_TO_CART", payload: product });
    dispatch({ type: "SET_MESSAGE", payload: "Add to cart successfully" });
  };

  return (
    <div style={{ display: "flex", padding: "10px", borderBottom: "1px solid #ccc" }}>
      <img
        src={product.image}
        alt={product.name}
        style={{ width: "120px", height: "80px", objectFit: "cover", marginRight: "10px" }}
      />
      <div style={{ flex: 1 }}>
        <h5>{product.name}</h5>
        <p style={{ fontSize: "13px", color: "#555" }}>{product.description}</p>
      </div>
      <div>
        <button
          onClick={addToCart}
          style={{
            background: "orangered",
            color: "white",
            border: "none",
            padding: "5px 10px",
            cursor: "pointer",
          }}
        >
          {product.price} USD
        </button>
      </div>
    </div>
  );
}
