import Pagination from "./component/Pagination";
import ProductCard from "./component/ProductCard";
import { PAGE_SIZE } from "./constant";
import "./style.css";
import { useEffect, useState } from "react";

function App() {
  const [products, setProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(0);

  const fetchData = async () => {
    const data = await fetch("https://dummyjson.com/products?limit=200");
    const json = await data.json();
    setProducts(json.products);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const totalProducts = products.length;
  const noOfPages = Math.ceil(totalProducts / PAGE_SIZE);
  const start = currentPage * PAGE_SIZE;
  const end = start + PAGE_SIZE;

  return !products.length ? (
    <h1>No products found </h1>
  ) : (
    <div className='App'>
      <h1>Pagination</h1>

      <Pagination
        setCurrentPage={setCurrentPage}
        currentPage={currentPage}
        noOfPages={noOfPages}
      />

      <div className='product-container'>
        {products.slice(start, end).map((p) => (
          <ProductCard
            key={p.id}
            image={p.thumbnail}
            title={p.title}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
