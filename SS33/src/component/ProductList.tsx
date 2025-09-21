import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../store";
import ProductItem from "./ProductItem";
import type { Product } from "../reducers/productsReducer";

export default function ProductList() {
  const products = useSelector((state: RootState) => state.products);

  return (
    <div style={{ flex: 1, border: "1px solid #ccc", borderRadius: "5px" }}>
      <h3 style={{ background: "#0d6efd", color: "white", padding: "10px" }}>
        List Products
      </h3>
      {products.map((p: Product) => (
        <ProductItem key={p.id} product={p} />
      ))}
    </div>
  );
}
