import React from "react";

import OrderCard from "./components/OrderCard";
import CheckoutButton from "./components/CheckoutButton";

const ORDERS = [
  {
    product: "Banana",
    price: 54.6,
    quantity: 3,
  },
  {
    product: "Computer",
    price: 100.5,
    quantity: 4,
  },
  {
    product: "Table",
    price: 1070,
    quantity: 3,
  },
];

export default function App() {
  const [orders, setOrders] = React.useState(ORDERS);
  function increaseQuantity(i) {
    const newOrders = [...orders];
    newOrders[i].quantity +=1;
    setOrders(newOrders);
  }
  function decreaseQuantity(i) {
    const newOrders = [...orders];
    if(newOrders[i].quantity > 0){
      newOrders[i].quantity -=1;
    }
    setOrders(newOrders);
  }
  return (
    <>
      <header>
        <h1>Your orders</h1>
      </header>

      <div className="order-list">
      { orders.map((order,i) => (
          <OrderCard 
          key={i}
          product={order.product}
          price={order.price}
          qty={order.quantity}
          incQty={() => increaseQuantity(i)}
          decQty={() => decreaseQuantity(i)}
          />
        ))
       }
      </div>

      <CheckoutButton total={orders.reduce((total, order)=>{
        return total += (order.quantity * order.price)}, 0
      )}>
      </CheckoutButton>
    </>
  );
}
