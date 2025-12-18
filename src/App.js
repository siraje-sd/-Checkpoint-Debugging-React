import React, { useState } from 'react';
import './App.css';
import ProductList from './components/ProductList';
import Cart from './components/Cart';

function App() {
  const [cart, setCart] = useState([]);

  function handleAddToCart(product) {
    setCart(prev => [...prev, product]);
  }

  function handleRemoveFromCart(index) {
    setCart(prev => prev.filter((_, i) => i !== index));
  }

  return (
    <div className="App">
      <header className="App-header">
        <h1>Shopping Cart Demo</h1>
      </header>
      <main>
        <ProductList onAddToCart={handleAddToCart} />
        <Cart items={cart} onRemove={handleRemoveFromCart} />
      </main>
    </div>
  );
}

export default App;
