import { useDispatch } from "react-redux";
import type { CartItem as Item } from "../reducers/cartReducer";
import { useState } from "react";

type Props = { item: Item; index: number };

export default function CartItem({ item, index }: Props) {
  const dispatch = useDispatch();
  const [qty, setQty] = useState(item.quantity);

  const update = () => {
    dispatch({ type: "UPDATE_QUANTITY", payload: { id: item.id, quantity: qty } });
    dispatch({ type: "SET_MESSAGE", payload: "Update quantity successfully" });
  };

  const remove = () => {
    dispatch({ type: "DELETE_ITEM", payload: item.id });
    dispatch({ type: "SET_MESSAGE", payload: "Delete item successfully" });
  };

  return (
    <tr style={{ borderTop: "1px solid #ccc" }}>
      <td>{index + 1}</td>
      <td>{item.name}</td>
      <td>{item.price} USD</td>
      <td>
        <input
          type="number"
          value={qty}
          min={1}
          onChange={(e) => setQty(Number(e.target.value))}
          style={{ width: "50px" }}
        />
      </td>
      <td>
        <button
          onClick={update}
          style={{ background: "skyblue", border: "none", marginRight: "5px", cursor: "pointer" }}
        >
          Update
        </button>
        <button
          onClick={remove}
          style={{ background: "tomato", color: "white", border: "none", cursor: "pointer" }}
        >
          Delete
        </button>
      </td>
    </tr>
  );
}
