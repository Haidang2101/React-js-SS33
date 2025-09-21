 import Cart from "./component/Cart";
 import Message from "./component/Message";
import ProductList from "./component/ProductList";

function App() {
  return (
    <div className="container">
      <h1>Shopping Cart</h1> <hr />
      <div style={{ display: "flex", gap: "20px" }}>
        <ProductList />
        <Cart />
      </div>
       <Message />  
    </div>
  );
}

export default App;
