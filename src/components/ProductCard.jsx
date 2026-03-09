import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  return (
    <div
      className={`product-card ${
        product.category === "console" ? "console-card" : ""
      }`}
    >
      <div className="card-content">
        <img
          src={product.image || product.images?.[0]}
          alt={product.name}
          className={`product-image ${
            product.category === "console" ? "console-image" : ""
          }`}
        />

        <h3>{product.name}</h3>

        {product.genre && (
     <p className="product-genre">
       Gênero:{" "}
       {Array.isArray(product.genre)
        ? product.genre.join(", ")
        : product.genre}
     </p>
    )}

        <p className="product-price">
          R$ {product.price}
        </p>
      </div>

      <Link
        to={`/produto/${product.id}`}
        className="product-button"
      >
        Ver detalhes
      </Link>
    </div>
  );
}
