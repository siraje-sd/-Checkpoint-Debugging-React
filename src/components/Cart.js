import React from 'react';

export default function Cart({ items, onRemove }) {
  return (
    <aside>
      <h2>Cart</h2>
      {items.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        <ul>
          {items.map((it, idx) => (
            <li key={idx}>
              {it.name} — dt {it.price.toFixed(2)}
              <button onClick={() => onRemove(idx)} style={{ marginLeft: 8 }}>
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </aside>
  );
}
