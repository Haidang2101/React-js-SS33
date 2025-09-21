import { useSelector } from "react-redux";
import type { RootState } from "../store";

export default function Message() {
  const message = useSelector((state: RootState) => state.message);

  if (!message) return null;

  return (
    <div style={{ marginTop: "10px", padding: "10px", background: "#d4edda", color: "#155724" }}>
      {message}
    </div>
  );
}
