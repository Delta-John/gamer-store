import { useCart } from "../context/CartContext";

export default function MiniCart({ onClose }) {
  const { cartItems, total } = useCart();

  return (
    <div className="mini-cart">
      <h4>Carrinho</h4>

      {cartItems.map(item => (
        <div key={item.id} className="mini-cart-item">
          <img src={item.image} alt={item.name} />
          <span>{item.name}</span>
        </div>
      ))}

      <strong>Total: R$ {total}</strong>
      <button onClick={onClose}>Fechar</button>
    </div>
  );
}
