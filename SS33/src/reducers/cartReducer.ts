import type { Product } from "./productsReducer";

export type CartItem = Product & { quantity: number };

type Action =
  | { type: "ADD_TO_CART"; payload: Product }
  | { type: "UPDATE_QUANTITY"; payload: { id: number; quantity: number } }
  | { type: "DELETE_ITEM"; payload: number };

const initialState: CartItem[] = [];

export default function cartReducer(state = initialState, action: Action): CartItem[] {
  switch (action.type) {
    case "ADD_TO_CART":
      const exist = state.find((item) => item.id === action.payload.id);
      if (exist) {
        return state.map((item) =>
          item.id === action.payload.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...state, { ...action.payload, quantity: 1 }];
    case "UPDATE_QUANTITY":
      return state.map((item) =>
        item.id === action.payload.id
          ? { ...item, quantity: Math.max(1, action.payload.quantity) }
          : item
      );
    case "DELETE_ITEM":
      return state.filter((item) => item.id !== action.payload);
    default:
      return state;
  }
}
