import { useAppStore } from "./useAppStore.js";

export const useCart = () => {
  const items = useAppStore((state) => state.cart.items);
  const isOpen = useAppStore((state) => state.cart.isOpen);
  const addItem = useAppStore((state) => state.addItem);
  const removeItem = useAppStore((state) => state.removeItem);
  const updateQuantity = useAppStore((state) => state.updateQuantity);
  const toggleCart = useAppStore((state) => state.toggleCart);

  return {
    items,
    isOpen,
    addItem,
    removeItem,
    updateQuantity,
    toggleCart,
  };
};

export const useUser = () => {
  const name = useAppStore((state) => state.user.name);
  const isLoggedIn = useAppStore((state) => state.user.isLoggedIn);
  const login = useAppStore((state) => state.login);
  const logout = useAppStore((state) => state.logout);

  return {
    name,
    isLoggedIn,
    login,
    logout,
  };
};

export const useUI = () => {
  const theme = useAppStore((state) => state.ui.theme);
  const notification = useAppStore((state) => state.ui.notification);
  const setTheme = useAppStore((state) => state.setTheme);
  const notify = useAppStore((state) => state.notify);
  const clearNotification = useAppStore((state) => state.clearNotification);

  return {
    theme,
    notification,
    setTheme,
    notify,
    clearNotification,
    toggleTheme: () => setTheme(theme === "light" ? "dark" : "light"),
  };
};
