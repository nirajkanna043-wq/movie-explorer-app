import React from "react";

function Cart({ cartTotal, clearCart }) {
  return (
    <div className="card">
      <h2>Cart 🛒</h2>

      <p style={{ fontSize: "20px", fontWeight: "bold" }}>
        Total Amount: ₹{cartTotal}
      </p>

      <button className="clear-btn" onClick={clearCart}>
        Clear Cart
      </button>
    </div>
  );
}

export default Cart;