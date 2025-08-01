import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Products from "./Component/ProductList";
import Cart from "./Component/Cart";
import ProductDetails from "./Component/ProductDetails";

const App = () => {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (product) => {
    setCartItems([...cartItems, product]);
  };

  const removeFromCart = (index) => {
    const updatedCart = [...cartItems];
    updatedCart.splice(index, 1);
    setCartItems(updatedCart);
  };

  return (
    <Router>
      {/* ✅ Navbar */}
      <div className="navbar">
        <Link to="/">🏠 Home</Link>
        <Link to="/cart">🛒 Cart ({cartItems.length})</Link>
      </div>

      {/* ✅ Routes */}

      <Routes>
        <Route path="/" element={<Products addToCart={addToCart} />} />
        <Route
          path="/cart"
          element={<Cart cartItems={cartItems} removeFromCart={removeFromCart} />}
        />
        <Route
          path="/product/:id"
          element={<ProductDetails addToCart={addToCart} />}
        />
      </Routes>
      {/* ✅ Toast Container */}
      <ToastContainer position="top-right" autoClose={2000} theme="dark" />
    </Router>
  );
};

export default App;
