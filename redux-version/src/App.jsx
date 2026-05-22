import { useEffect } from "react";
import "./App.css";
import Header from "./components/Header.jsx";
import ProductListPage from "./components/ProductListPage.jsx";
import CartSidebar from "./components/CartSidebar.jsx";
import NotificationBar from "./components/NotificationBar.jsx";
import { useUI } from "./state/hooks.js";

function App() {
  const { theme, notification, clearNotification } = useUI();

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  return (
    <div className="app">
      <Header />
      <div className="app-shell">
        <ProductListPage />
        <CartSidebar />
      </div>
      <NotificationBar
        notification={notification}
        onDismiss={clearNotification}
      />
    </div>
  );
}

export default App;
