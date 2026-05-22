import { STATE_MODE } from "./mode.js";
import { AppProvider } from "./context/naive/AppContext.jsx";
import { CartProvider } from "./context/split/CartContext.jsx";
import { UserProvider } from "./context/split/UserContext.jsx";
import { UIProvider } from "./context/split/UIContext.jsx";

export function StateProvider({ children }) {
  if (STATE_MODE === "naive") {
    return <AppProvider>{children}</AppProvider>;
  }

  return (
    <UserProvider>
      <UIProvider>
        <CartProvider>{children}</CartProvider>
      </UIProvider>
    </UserProvider>
  );
}
