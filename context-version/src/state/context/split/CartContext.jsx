import { createContext, useContext, useMemo, useReducer } from "react";
import { initialState } from "../../initialState.js";
import { cartReducer } from "../reducers.js";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, initialState.cart);
  const value = useMemo(
    () => ({
      cart,
      addItem: (product) =>
        dispatch({ type: "ADD_ITEM", payload: { product } }),
      removeItem: (productId) =>
        dispatch({ type: "REMOVE_ITEM", payload: { productId } }),
      updateQuantity: (productId, quantity) =>
        dispatch({ type: "UPDATE_QTY", payload: { productId, quantity } }),
      toggleCart: () => dispatch({ type: "TOGGLE_CART" }),
    }),
    [cart],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCartContext() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCartContext must be used within CartProvider");
  }
  return context;
}
