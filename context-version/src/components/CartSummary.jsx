import RenderCount from "./RenderCount.jsx";
import { formatCurrency } from "../utils/format.js";
import { useCart } from "../state/hooks.js";

export default function CartSummary() {
  const { items } = useCart();
  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  return (
    <div className="cart-summary">
      <div className="summary-row">
        <span>Subtotal</span>
        <span>{formatCurrency(subtotal)}</span>
      </div>
      <button type="button" className="primary-button">
        Checkout
      </button>
      <RenderCount label="CartSummary render count" />
    </div>
  );
}
