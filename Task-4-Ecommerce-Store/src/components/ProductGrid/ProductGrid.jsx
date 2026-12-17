import ProductCard from "../ProductCard/ProductCard";
import "./ProductGrid.css";

function ProductGrid({ products = [] }) {
  return (
    <section className="product-section">
      <div className="product-section-header">
        <div>
          <span className="product-section-eyebrow">
            CURATED FOR YOU
          </span>

          <h2>Featured Products</h2>
        </div>

        <span className="product-section-count">
          {products.length} items
        </span>
      </div>

      {products.length > 0 ? (
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      ) : (
        <div className="product-grid-empty">
          <h3>No products available</h3>
          <p>Products will appear here when they are available.</p>
        </div>
      )}
    </section>
  );
}

export default ProductGrid;