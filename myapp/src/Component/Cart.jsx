import React from "react";
import "../App.css";

const Cart = ({ cartItems, removeFromCart }) => {
  const totalPrice = cartItems.reduce((total, item) => total + item.price, 0);

  return (
    <div className="cart-container">
      <h2 className="heading">🛍️ Your Cart</h2>
      {cartItems.length === 0 ? (
        <p className="empty-cart">Your cart is empty</p>
      ) : (
        <div>
          {cartItems.map((item, index) => (
            <div key={index} className="cart-item">
              <img src={item.thumbnail} alt={item.title} />
              <div className="cart-info">
                <h4>{item.title}</h4>
                <p>💲 {item.price}</p>
              </div>
              <button className="remove-btn" onClick={() => removeFromCart(index)}>
                ❌ Remove
              </button>
            </div>
          ))}
          <h3 className="total">Total: 💲 {totalPrice}</h3>
        </div>
      )}
    </div>
  );
};

export default Cart;
