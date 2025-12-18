import React from 'react';
import ProductItem from './ProductItem';

const PRODUCTS = [
  { id: 1, name: 'T-shirt', price: 19.99 },
  { id: 2, name: 'Jeans', price: 49.99 },
  { id: 3, name: 'Sneakers', price: 89.99 }
];

export default function ProductList({ onAddToCart }) {
  return (
    <section>
      <h2>Products</h2>
      <ul>
        {PRODUCTS.map(p => (
          <li key={p.id}>
            <ProductItem product={p} onAddToCart={onAddToCart} />
          </li>
        ))}
      </ul>
    </section>
  );
}
