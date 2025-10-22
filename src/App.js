import React, { useState } from "react";
import "./App.css";

function App() {
  // Product data
  const products = [
    { id: 1, name: "Monstera Deliciosa", price: 20, image: "https://images.unsplash.com/photo-1598899134739-24c46f58d4e8?auto=format&fit=crop&w=400&q=80" },
    { id: 2, name: "Snake Plant", price: 15, image: "https://images.unsplash.com/photo-1614597462780-5d8a46488c96?auto=format&fit=crop&w=400&q=80" },
    { id: 3, name: "Peace Lily", price: 18, image: "https://images.unsplash.com/photo-1601297183305-6df14244b2d2?auto=format&fit=crop&w=400&q=80" },
    { id: 4, name: "Aloe Vera", price: 12, image: "https://images.unsplash.com/photo-1616627563549-f4b0b3b2b3b2?auto=format&fit=crop&w=400&q=80" },
  ];

  const [cart, setCart] = useState([]);

  // Add to cart
  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  // Remove item
  const removeFromCart = (index) => {
    const updatedCart = [...cart];
    updatedCart.splice(index, 1);
    setCart(updatedCart);
  };

  // Calculate total
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="App">
      <header>
        <h1>🌿 Paradise Nursery</h1>
        <p>Shop your favorite houseplants</p>
      </header>

      <main>
        <div className="product-list">
          {products.map((p) => (
            <div className="product-card" key={p.id}>
              <img src={p.image} alt={p.name} />
              <h3>{p.name}</h3>
              <p>${p.price}</p>
              <button onClick={() => addToCart(p)}>Add to Cart</button>
            </div>
          ))}
        </div>

        <div className="cart">
          <h2>🛒 Your Cart</h2>
          {cart.length === 0 ? (
            <p>No items yet.</p>
          ) : (
            <ul>
              {cart.map((item, index) => (
                <li key={index}>
                  {item.name} - ${item.price}{" "}
                  <button onClick={() => removeFromCart(index)}>❌</button>
                </li>
              ))}
            </ul>
          )}
          <h3>Total: ${total}</h3>
        </div>
      </main>

      <footer>
        <p>© 2025 Paradise Nursery | Built with React 🌱</p>
      </footer>
    </div>
  );
}

export default App;
