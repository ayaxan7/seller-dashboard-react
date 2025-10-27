import React from 'react';
import ProductCard from './ProductCard';

function ProductContainer({ products, loading, error }) {
  if (loading) {
    return (
      <div id="product-container" aria-live="polite" aria-busy="true">
        <div className="loading">Loading products…</div>
      </div>
    );
  }

  if (error) {
    return (
      <div id="product-container" aria-live="polite" aria-busy="false">
        <div className="error">{error}</div>
      </div>
    );
  }

  if (!products || products.length === 0) {
    return (
      <div id="product-container" aria-live="polite" aria-busy="false">
        <div className="empty">No products available</div>
      </div>
    );
  }

  return (
    <div id="product-container" aria-live="polite" aria-busy="false">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

export default ProductContainer;
