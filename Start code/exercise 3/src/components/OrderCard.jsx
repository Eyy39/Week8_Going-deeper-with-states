import React from "react";

export default function OrderCard({product, price,qty, incQty, decQty}) {
  return (
    <div className="order">
      <div>
        <h4>{product}</h4>
        <small>{price}</small>
      </div>

      <div className="order-quantity">
        <div className="order-button" onClick={decQty}>-</div>
        <h4>{qty}</h4>
        <div className="order-button" onClick={incQty}>+</div>
      </div>
    </div>
  );
}
