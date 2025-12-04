import { useState } from "react";
import GlobalContext from "./GlobalContext.jsx";

function GlobalProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState({ id: 62, name: "Kirt" });

  const addProductToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeProductFromCart = (productId) => {
    setCart(cart.filter((item) => item._id !== productId));
  };

  const clearCart = () => {
    setCart([]);
  };

  return (
    <GlobalContext.Provider
      value={{
        cart,
        user,
        addProductToCart,
        removeProductFromCart,
        clearCart
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
}

export default GlobalProvider;



