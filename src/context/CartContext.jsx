import { createContext, useContext, useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);

  function addItem(product, quantity, platform) {
    setCartItems(prev => {
      const existing = prev.find(
        item =>
          item.id === product.id &&
          item.platform === platform
      );

      if (existing) {
        return prev.map(item =>
          item.id === product.id &&
          item.platform === platform
            ? {
                ...item,
                quantity: item.quantity + quantity
              }
            : item
        );
      }

      return [
        ...prev,
        {
          ...product,
          quantity,
          platform
        }
      ];
    });
  }

  function removeItem(id, platform) {
  setCartItems(prev =>
    prev.filter(
      item => !(item.id === id && item.platform === platform)
    )
  );
}


  return (
    <CartContext.Provider
      value={{
        cartItems,
        addItem,
        removeItem
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}