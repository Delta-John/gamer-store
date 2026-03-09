import { useCart } from "../context/CartContext";

export default function Cart() {
  const { cartItems = [], removeItem } = useCart();

  const total = cartItems.reduce(
    (acc, item) => acc + (item.price || 0) * (item.quantity || 0),
    0
  );

  return (
    <div className="cart-page">
      <h1>🛒 Carrinho</h1>

      {cartItems.length === 0 ? (
        <p>Seu carrinho está vazio.</p>
      ) : (
        cartItems.map((item) => (
          <div
            key={`${item.id}-${item.platform || "no-platform"}`}
            className="cart-item"
          >
            <img src={item.image} alt={item.name} />

            <div className="cart-info">

              {/* 🔹 TÍTULO + PLATAFORMA NA MESMA LINHA */}
              <div className="cart-title-row">
                <h3 className="cart-item-title">{item.name}</h3>

                {item.category === "game" && item.platform && (
                  <span className="cart-platform">
                  - {item.platform}
                  </span>
                )}
              </div>

              {/* DESCRIÇÃO */}
              <p className="cart-description">
                {item.description}
              </p>

              {/* LINHA ÚNICA */}
              <div className="cart-line">
                <span>Qtd: {item.quantity}</span>
                <span>R$ {item.price.toFixed(2)}</span>

                <button onClick={() => removeItem(item.id, item.platform)}>
                  Remover
                </button>
              </div>

            </div>
          </div>
        ))
      )}

      {cartItems.length > 0 && (
        <div className="cart-total">
          <h3>Total: R$ {total.toFixed(2)}</h3>
        </div>
      )}
    </div>
  );
}
