import React, { useState } from "react";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import FilterBar from "./components/FilterBar";
import "./components/styles.css";

const App = () => {
  const [cart, setCart] = useState([]);
  const [filter, setFilter] = useState({ category: "All", price: "All" });

  const products = [
    { id: 1, name: "Laptop", price: 65000, category: "Electronics" },
    { id: 2, name: "Headphones", price: 3000, category: "Electronics" },
    { id: 3, name: "Shirt", price: 1200, category: "Clothing" },
    { id: 4, name: "Shoes", price: 2500, category: "Clothing" },
    { id: 5, name: "Book", price: 500, category: "Books" },
    { id: 6, name: "Watch", price: 4500, category: "Accessories" },
  ];

  const addToCart = (product) => setCart([...cart, product]);

  const filteredProducts = products.filter((product) => {
    let categoryMatch =
      filter.category === "All" || product.category === filter.category;
    let priceMatch =
      filter.price === "All" ||
      (filter.price === "Low" && product.price <= 2000) ||
      (filter.price === "Mid" &&
        product.price > 2000 &&
        product.price <= 5000) ||
      (filter.price === "High" && product.price > 5000);
    return categoryMatch && priceMatch;
  });

  // ✅ Correct onRemove function
  const removeFromCart = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  return (
    <div className="app-container">
      <h1 className="title">🛍️ E-Commerce Product List</h1>
      <FilterBar setFilter={setFilter} />
      <div className="content">
        <ProductList products={filteredProducts} addToCart={addToCart} />
        <Cart cart={cart} onRemove={removeFromCart} />
      </div>
    </div>
  );
};

export default App;
