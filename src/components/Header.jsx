import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import products from "../data/products";
import { useCart } from "../context/CartContext";

export default function Header({ onProfileClick }) {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  const { cartItems } = useCart();

  const results = products.filter(product =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  function handleSelect(productId) {
    setSearch("");
    navigate(`/produto/${productId}`);
  }

  return (
    <header className="header">
      <div className="container header-content">
        <h1>Games Retro 🎮</h1>

        <nav className="nav-menu">
          <Link to="/">Início</Link>
          <Link to="/games">Jogos</Link>
          <Link to="/consoles">Consoles</Link>

          {/* 🔍 BUSCA */}
          <div className="header-search-wrapper">
            <input
              type="text"
              placeholder="Buscar jogo..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />

            {search && results.length > 0 && (
              <ul className="search-dropdown">
                {results.slice(0, 5).map(product => (
                  <li
                    key={product.id}
                    onClick={() => handleSelect(product.id)}
                  >
                    <img src={product.image} alt={product.name} />
                    <div>
                      <span className="search-name">
                        {product.name}
                      </span>
                      <span className="search-price">
                        R$ {product.price}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* 👤 PERFIL */}
          <span
            className="profile-link"
            onClick={onProfileClick}
            role="link"
            tabIndex={0}
          >
            Perfil
          </span>

          {/* 🛒 CARRINHO */}
          <span
            className="cart-link"
            onClick={() => navigate("/carrinho")}
            role="link"
            tabIndex={0}
          >
            🛒
            {cartItems.length > 0 && (
    <span className="cart-badge">
    {cartItems.reduce(
      (total, item) => total + item.quantity,
      0
    )}
  

    
              </span>


            )}
          </span>
        </nav>
      </div>
    </header>
  );
}
