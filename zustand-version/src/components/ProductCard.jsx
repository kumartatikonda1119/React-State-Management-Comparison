import { useEffect, useRef, useState } from "react";
import RenderCount from "./RenderCount.jsx";
import { formatCurrency } from "../utils/format.js";
import { useCart, useUI } from "../state/hooks.js";

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  const { notify } = useUI();
  const [added, setAdded] = useState(false);
  const timeoutRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleAdd = () => {
    addItem(product);
    notify(`${product.name} added to cart`, "success");
    setAdded(true);
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => setAdded(false), 1200);
  };

  return (
    <article className="product-card">
      <div>
        <h3 className="product-title">{product.name}</h3>
        <p className="product-desc">{product.description}</p>
      </div>
      <div className="product-meta">
        <span className="price">{formatCurrency(product.price)}</span>
        <span className="chip">{product.category}</span>
      </div>
      <button
        type="button"
        className={`primary-button${added ? " is-added" : ""}`}
        onClick={handleAdd}
      >
        {added ? "Added" : "Add to cart"}
      </button>
      <RenderCount label="ProductCard render count" />
    </article>
  );
}
