import { createContext, useContext, useMemo, useReducer } from "react";
import { initialState } from "../../initialState.js";
import { cartReducer, uiReducer, userReducer } from "../reducers.js";

const AppContext = createContext(null);

const appReducer = (state, action) => {
  return {
    cart: cartReducer(state.cart, action),
    user: userReducer(state.user, action),
    ui: uiReducer(state.ui, action),
  };
};

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);
  const value = useMemo(() => ({ state, dispatch }), [state]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useAppContext must be used within AppProvider");
  }
  return context;
}
