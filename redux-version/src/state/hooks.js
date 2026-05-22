import { useDispatch, useSelector } from "react-redux";
import {
  addItem,
  removeItem,
  toggleCart,
  updateQuantity,
} from "./slices/cartSlice.js";
import { login, logout } from "./slices/userSlice.js";
import {
  clearNotification,
  setNotification,
  setTheme,
} from "./slices/uiSlice.js";

export const useCart = () => {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);
  const isOpen = useSelector((state) => state.cart.isOpen);

  return {
    items,
    isOpen,
    addItem: (product) => dispatch(addItem(product)),
    removeItem: (productId) => dispatch(removeItem(productId)),
    updateQuantity: (productId, quantity) =>
      dispatch(updateQuantity({ productId, quantity })),
    toggleCart: () => dispatch(toggleCart()),
  };
};

export const useUser = () => {
  const dispatch = useDispatch();
  const name = useSelector((state) => state.user.name);
  const isLoggedIn = useSelector((state) => state.user.isLoggedIn);

  return {
    name,
    isLoggedIn,
    login: () => dispatch(login()),
    logout: () => dispatch(logout()),
  };
};

export const useUI = () => {
  const dispatch = useDispatch();
  const theme = useSelector((state) => state.ui.theme);
  const notification = useSelector((state) => state.ui.notification);

  return {
    theme,
    notification,
    setTheme: (nextTheme) => dispatch(setTheme(nextTheme)),
    notify: (message, type) => dispatch(setNotification({ message, type })),
    clearNotification: () => dispatch(clearNotification()),
    toggleTheme: () => dispatch(setTheme(theme === "light" ? "dark" : "light")),
  };
};
