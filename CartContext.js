import {
  createContext,
  useState
} from "react";

export const CartContext =
createContext();

function CartProvider({ children }) {

  const [cartItems, setCartItems] =
  useState([]);

  const addToCart = (product) => {

    setCartItems((prev) => [
      ...prev,
      product
    ]);
  };

  const removeFromCart = (id) => {

    const updatedCart =
    cartItems.filter(
      (item) => item.id !== id
    );

    setCartItems(updatedCart);
  };

  return (

    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart
      }}
    >

      {children}

    </CartContext.Provider>
  );
}

export default CartProvider;