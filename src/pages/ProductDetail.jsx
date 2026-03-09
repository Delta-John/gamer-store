import { useNavigate, useParams } from "react-router-dom";
import products from "../data/products";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";          
import AuthOverlay from "../components/AuthOverlay";   
import { useState, useEffect } from "react";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const { isLogged } = useAuth();                          

  const product = products.find((p) => p.id === Number(id));

  const [quantity, setQuantity] = useState(1);
  const [selectedPlatform, setSelectedPlatform] = useState("");
  const [showAuth, setShowAuth] = useState(false);      

  useEffect(() => {
    if (product && product.platform) {
      if (Array.isArray(product.platform) && product.platform.length === 1) {
        setSelectedPlatform(product.platform[0]);
      } else if (!Array.isArray(product.platform)) {
        setSelectedPlatform(product.platform);
      }
    }
  }, [product]);

  if (!product) {
    return <h2>Produto não encontrado</h2>;
  }

  // 🔐 COMPRA COM VALIDAÇÃO DE LOGIN
  const handleBuy = () => {
    if (!isLogged) {                                    
      setShowAuth(true);
      return;
    }

    if (product.platform && !selectedPlatform) {
      alert("Por favor, selecione uma plataforma antes de comprar.");
      return;
    }

    addItem(product, quantity, selectedPlatform);
  };

  return (
    <div className="product-detail">
      <div className="product-top">
        <div className="detail-image-wrapper">
          <button className="back-button retro" onClick={() => navigate(-1)}>
            ←
          </button>
        </div>

        <img
          src={product.image}
          alt={product.name}
          className="product-cover"
        />

        <div className="product-info">
          <h1>{product.name}</h1>
          <p className="product-description">{product.description}</p>

          <div className="detail-meta">
            {product.platform && (
              <div
                className="detail-platform"
                style={{ display: "flex", alignItems: "center", gap: "10px" }}
              >
                🕹️
                <select
                  className="platform-select"
                  value={selectedPlatform}
                  onChange={(e) => setSelectedPlatform(e.target.value)}
                >
                  <option value="">Escolha a plataforma</option>
                  {(Array.isArray(product.platform)
                    ? product.platform
                    : [product.platform]
                  ).map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {product.genre && (
              <div className="detail-genre">
                🎮{" "}
                {Array.isArray(product.genre)
                  ? product.genre.join(", ")
                  : product.genre}
              </div>
            )}

            <div
              className={`quantity-selector-wrapper ${
                product.category === "console" ? "quantity-console" : ""
              }`}
            >
              <button
                className="qty-triangle minus"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              >
                −
              </button>

              <div className="qty-display-center">
                <span className="qty-value-big">{quantity}</span>
                <span className="qty-subtext">unidades</span>
              </div>

              <button
                className="qty-triangle plus"
                onClick={() => setQuantity((q) => q + 1)}
              >
                +
              </button>
            </div>

            {product.rating && (
              <div className="detail-rating">⭐ {product.rating}</div>
            )}
          </div>

          {product.images && (
            <div className="product-gallery">
              {product.images.map((img, index) => (
                <img
                  key={index}
                  src={img}
                  alt={`${product.name} ${index + 1}`}
                />
              ))}
            </div>
          )}

          <div
            className={`product-price ${
              product.category === "console" ? "price-console" : ""
            }`}
          >
            R$ {Number(product.price).toFixed(2)}
          </div>

          <div
            className={`buy-wrapper ${
              product.category === "console" ? "buy-console" : ""
            }`}
          >
            <button className="buy-button" onClick={handleBuy}>
              COMPRAR
            </button>
          </div>
        </div>
      </div>

      {/* 🔐 OVERLAY DE LOGIN */}
      {showAuth && (
        <AuthOverlay onClose={() => setShowAuth(false)} />
      )}
    </div>
  );
}
