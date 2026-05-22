import { STATE_MODE } from "./mode.js";
import { useAppContext } from "./context/naive/AppContext.jsx";
import { useCartContext } from "./context/split/CartContext.jsx";
import { useUserContext } from "./context/split/UserContext.jsx";
import { useUIContext } from "./context/split/UIContext.jsx";

const buildCartActions = (dispatch) => ({
  addItem: (product) => dispatch({ type: "ADD_ITEM", payload: { product } }),
  removeItem: (productId) =>
    dispatch({ type: "REMOVE_ITEM", payload: { productId } }),
  updateQuantity: (productId, quantity) =>
    dispatch({ type: "UPDATE_QTY", payload: { productId, quantity } }),
  toggleCart: () => dispatch({ type: "TOGGLE_CART" }),
});

const buildUserActions = (dispatch) => ({
  login: () => dispatch({ type: "LOGIN" }),
  logout: () => dispatch({ type: "LOGOUT" }),
});

const buildUIActions = (dispatch) => ({
  setTheme: (theme) => dispatch({ type: "SET_THEME", payload: { theme } }),
  notify: (message, type) =>
    dispatch({ type: "SET_NOTIFICATION", payload: { message, type } }),
  clearNotification: () => dispatch({ type: "CLEAR_NOTIFICATION" }),
});

export const useCart = () => {
  if (STATE_MODE === "naive") {
    const { state, dispatch } = useAppContext();
    return {
      items: state.cart.items,
      isOpen: state.cart.isOpen,
      ...buildCartActions(dispatch),
    };
  }

  const { cart, addItem, removeItem, updateQuantity, toggleCart } =
    useCartContext();
  return {
    items: cart.items,
    isOpen: cart.isOpen,
    addItem,
    removeItem,
    updateQuantity,
    toggleCart,
  };
};

export const useUser = () => {
  if (STATE_MODE === "naive") {
    const { state, dispatch } = useAppContext();
    return {
      name: state.user.name,
      isLoggedIn: state.user.isLoggedIn,
      ...buildUserActions(dispatch),
    };
  }

  const { user, login, logout } = useUserContext();
  return {
    name: user.name,
    isLoggedIn: user.isLoggedIn,
    login,
    logout,
  };
};

export const useUI = () => {
  if (STATE_MODE === "naive") {
    const { state, dispatch } = useAppContext();
    const actions = buildUIActions(dispatch);
    return {
      theme: state.ui.theme,
      notification: state.ui.notification,
      ...actions,
      toggleTheme: () =>
        actions.setTheme(state.ui.theme === "light" ? "dark" : "light"),
    };
  }

  const { ui, setTheme, notify, clearNotification } = useUIContext();
  return {
    theme: ui.theme,
    notification: ui.notification,
    setTheme,
    notify,
    clearNotification,
    toggleTheme: () => setTheme(ui.theme === "light" ? "dark" : "light"),
  };
};
