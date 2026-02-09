import ProductList from "./components/ProductList/ProductList";
import { PRODUCTS } from "./data/products";
import "./App.css";

function App() {
  return (
    <div className="app">
      <ProductList products={PRODUCTS} />
    </div>
  );
}

export default App;
