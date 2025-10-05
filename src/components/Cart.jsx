import React from "react";

const Cart = ({ cart, onRemove }) => {
  const total = cart.reduce((acc, item) => acc + item.price, 0);

  return (
    <div className="cart">
      <h2>🛒 Cart</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <>
          <ul>
            {cart.map((item, index) => (
              <li key={index} className="cart-item">
                <span>
                  {item.name} — ₹{item.price}
                </span>
                <button
                  className="btn-delete"
                  onClick={() => onRemove(item.id)}
                >
                  🗑️
                </button>
              </li>
            ))}
          </ul>
          <h3>Total: ₹{total}</h3>
        </>
      )}
    </div>
  );
};

export default Cart;
