import RenderCount from "./RenderCount.jsx";
import CartItem from "./CartItem.jsx";
import CartSummary from "./CartSummary.jsx";
import { useCart } from "../state/hooks.js";

export default function CartSidebar() {
  const { items, isOpen, toggleCart } = useCart();

  return (
    <aside className={`cart-sidebar${isOpen ? "" : " is-closed"}`}>
      <div className="cart-header">
        <h2>Cart</h2>
        <button type="button" className="ghost-button" onClick={toggleCart}>
          {isOpen ? "Collapse" : "Expand"}
        </button>
      </div>
      {items.length === 0 ? (
        <div className="empty-state">
          Your cart is empty. Add a few items to start comparing state updates.
        </div>
      ) : (
        <div className="cart-items">
          {items.map((item) => (
            <CartItem key={item.productId} item={item} />
          ))}
        </div>
      )}
      <CartSummary />
      <RenderCount label="CartSidebar render count" />
    </aside>
  );
}
