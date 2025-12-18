import React from 'react';

export default function ProductItem({ product, onAddToCart }) {
  return (
    <div>
      <strong>{product.name}</strong> — dt {product.price.toFixed(2)}
      <button onClick={() => onAddToCart(product)} style={{ marginLeft: 8 }}>
        Add to cart
      </button>
    </div>
  );
}
