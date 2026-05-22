import RenderCount from "./RenderCount.jsx";
import { formatCurrency } from "../utils/format.js";
import { useCart, useUI } from "../state/hooks.js";

export default function CartItem({ item }) {
  const { updateQuantity, removeItem } = useCart();
  const { notify } = useUI();

  const handleRemove = () => {
    removeItem(item.productId);
    notify(`${item.name} removed`, "warn");
  };

  return (
    <div className="cart-item">
      <div>
        <div className="cart-item-title">{item.name}</div>
        <div>{formatCurrency(item.price)}</div>
      </div>
      <div className="cart-item-controls">
        <button
          type="button"
          className="quantity-button"
          onClick={() => updateQuantity(item.productId, item.quantity - 1)}
        >
          -
        </button>
        <span>{item.quantity}</span>
        <button
          type="button"
          className="quantity-button"
          onClick={() => updateQuantity(item.productId, item.quantity + 1)}
        >
          +
        </button>
        <button
          type="button"
          className="link-button danger"
          onClick={handleRemove}
        >
          Remove
        </button>
      </div>
      <RenderCount label="CartItem render count" />
    </div>
  );
}
