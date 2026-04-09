import React from "react";

function FoodItem({ item, addItem }) {

  if (!item) return null; // ✅ prevents crash

  return (
    <div className="food-card">
      <p><b>{item.name}</b> - ₹{item.price}</p>

      <button className="btn" onClick={() => addItem(item.price)}>
        Add to Cart
      </button>
    </div>
  );
}

export default FoodItem;