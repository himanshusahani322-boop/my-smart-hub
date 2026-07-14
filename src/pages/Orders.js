import { useContext } from "react";
import { OrderContext } from "../context/OrderContext";
import "./Orders.css";

function Orders() {
  const { orders } = useContext(OrderContext);

  return (
    <div className="orders-page">

      <h1>My Orders</h1>

      {orders.length === 0 ? (
        <div className="empty-orders">
          <h2>No Orders Found</h2>
          <p>Your placed orders will appear here.</p>
        </div>
      ) : (
        orders.map((order) => (
          <div className="order-card" key={order.id}>

            <div className="order-header">

              <h3>Order ID : #{order.id}</h3>

              <span className="status">
                {order.status}
              </span>

            </div>

            <p>
              <strong>Date :</strong> {order.date}
            </p>

            <p>
              <strong>Total :</strong> ₹ {order.total}
            </p>

            <hr />

            <h4>Products</h4>

            {order.items.map((item) => (
              <div
                className="order-item"
                key={item.id}
              >
                <span>{item.name}</span>

                <span>
                  {item.quantity} × ₹{item.price}
                </span>
              </div>
            ))}

            <hr />

            <h4>Delivery Address</h4>

            <p>{order.address.fullName}</p>

            <p>{order.address.phone}</p>

            <p>{order.address.address}</p>

            <p>
              {order.address.city}, {order.address.state}
            </p>

            <p>{order.address.pincode}</p>

          </div>
        ))
      )}

    </div>
  );
}

export default Orders;