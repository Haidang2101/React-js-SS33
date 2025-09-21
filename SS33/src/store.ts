import { createStore, combineReducers } from "redux";
import productsReducer from "./reducers/productsReducer";
import cartReducer from "./reducers/cartReducer";
import messageReducer from "./reducers/messageReducer";

const rootReducer = combineReducers({
  products: productsReducer,
  cart: cartReducer,
  message: messageReducer,
});

const store = createStore(rootReducer);

export type RootState = ReturnType<typeof rootReducer>;
export default store;
