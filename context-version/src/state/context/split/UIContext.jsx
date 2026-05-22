import { createContext, useContext, useMemo, useReducer } from "react";
import { initialState } from "../../initialState.js";
import { uiReducer } from "../reducers.js";

const UIContext = createContext(null);

export function UIProvider({ children }) {
  const [ui, dispatch] = useReducer(uiReducer, initialState.ui);
  const value = useMemo(
    () => ({
      ui,
      setTheme: (theme) => dispatch({ type: "SET_THEME", payload: { theme } }),
      notify: (message, type) =>
        dispatch({ type: "SET_NOTIFICATION", payload: { message, type } }),
      clearNotification: () => dispatch({ type: "CLEAR_NOTIFICATION" }),
    }),
    [ui],
  );

  return <UIContext.Provider value={value}>{children}</UIContext.Provider>;
}

export function useUIContext() {
  const context = useContext(UIContext);
  if (!context) {
    throw new Error("useUIContext must be used within UIProvider");
  }
  return context;
}
