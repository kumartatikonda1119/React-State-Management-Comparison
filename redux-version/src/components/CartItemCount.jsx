import RenderCount from "./RenderCount.jsx";
import { useCart } from "../state/hooks.js";

export default function CartItemCount() {
  const { items, isOpen, toggleCart } = useCart();
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="cart-item-count">
      <button type="button" className="cart-button" onClick={toggleCart}>
        {isOpen ? "Hide cart" : "View cart"}
        <span className="cart-count">{totalItems}</span>
      </button>
      <RenderCount label="CartItemCount render count" />
    </div>
  );
}
