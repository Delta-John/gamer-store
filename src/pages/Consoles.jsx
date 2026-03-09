import products from "../data/products";
import ProductCard from "../components/ProductCard";

export default function Consoles() {
  const consoles = products.filter(
    product => product.category === "console"
  );

  return (
    <div className="container page">
      <h2 className="page-title">Consoles</h2>

      <div className="products-grid">
        {consoles.map(console => (
          <ProductCard
            key={console.id}
            product={console}
          />
        ))}
      </div>
    </div>
  );
}
