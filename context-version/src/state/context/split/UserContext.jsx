import { createContext, useContext, useMemo, useReducer } from "react";
import { initialState } from "../../initialState.js";
import { userReducer } from "../reducers.js";

const UserContext = createContext(null);

export function UserProvider({ children }) {
  const [user, dispatch] = useReducer(userReducer, initialState.user);
  const value = useMemo(
    () => ({
      user,
      login: () => dispatch({ type: "LOGIN" }),
      logout: () => dispatch({ type: "LOGOUT" }),
    }),
    [user],
  );

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}

export function useUserContext() {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("useUserContext must be used within UserProvider");
  }
  return context;
}
