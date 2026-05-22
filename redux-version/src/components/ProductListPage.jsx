import RenderCount from "./RenderCount.jsx";
import ProductCard from "./ProductCard.jsx";
import products from "../data/products.js";

export default function ProductListPage() {
  return (
    <section className="product-list" id="dashboard">
      <div className="section-head">
        <div>
          <p className="eyebrow">Frontend Development</p>
          <h1 className="section-title">State Management Cart Lab</h1>
          <p className="section-subtitle">
            Benchmark Context API, Zustand, and Redux Toolkit with a shared
            shopping cart flow.
          </p>
        </div>
        <div className="tag-cloud">
          <span className="tag">Context API</span>
          <span className="tag">Zustand</span>
          <span className="tag">Redux Toolkit</span>
          <span className="tag">Vite</span>
        </div>
      </div>
      <div className="product-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      <RenderCount label="ProductListPage render count" />
    </section>
  );
}
