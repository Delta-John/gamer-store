const CART_KEY = "cart-backend";

/* 📥 Buscar carrinho */
export function getCart() {
  const cart = sessionStorage.getItem(CART_KEY);
  return Promise.resolve(cart ? JSON.parse(cart) : []);
}

/* ➕ Adicionar produto */
export function addToCart(product) {
  return new Promise(resolve => {
    const cart = JSON.parse(sessionStorage.getItem(CART_KEY)) || [];

    const existing = cart.find(item => item.id === product.id);

    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({
        ...product,
        quantity: 1
      });
    }

    sessionStorage.setItem(CART_KEY, JSON.stringify(cart));
    resolve(cart);
  });
}

/* ❌ Remover produto */
export function removeFromCart(productId) {
  return new Promise(resolve => {
    const cart = JSON.parse(sessionStorage.getItem(CART_KEY)) || [];
    const updated = cart.filter(item => item.id !== productId);

    sessionStorage.setItem(CART_KEY, JSON.stringify(updated));
    resolve(updated);
  });
}

/* 🧹 Limpar carrinho */
export function clearCart() {
  sessionStorage.removeItem(CART_KEY);
  return Promise.resolve([]);
}
