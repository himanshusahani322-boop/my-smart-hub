import { useContext, useState } from "react";
import { OrderContext } from "../context/OrderContext";
import { AddressContext } from "../context/AddressContext";
import "./Orders.css";

function Orders() {
  const { orders } = useContext(OrderContext);
  const {
    addresses,
    addAddress,
    updateAddress,
    deleteAddress,
    setDefaultAddress,
  } = useContext(AddressContext);

  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    college: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });
  const [message, setMessage] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [trackingOrderId, setTrackingOrderId] = useState("");
  const [trackingResult, setTrackingResult] = useState(null);
  const [trackMessage, setTrackMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({
      ...form,
      [name]: value,
    });
  };

  const resetForm = () => {
    setForm({
      fullName: "",
      phone: "",
      college: "",
      address: "",
      city: "",
      state: "",
      pincode: "",
    });
    setEditingId(null);
    setMessage("");
  };

  const handleSaveAddress = (e) => {
    e.preventDefault();

    if (editingId) {
      const current = addresses.find((item) => item.id === editingId);
      updateAddress({
        id: editingId,
        ...form,
        isDefault: current?.isDefault || false,
      });
      setMessage("Address updated successfully.");
    } else {
      addAddress(form);
      setMessage("Address saved successfully.");
    }

    resetForm();
    setTimeout(() => setMessage(""), 3000);
  };

  const handleEditAddress = (address) => {
    setForm({
      fullName: address.fullName,
      phone: address.phone,
      college: address.college,
      address: address.address,
      city: address.city,
      state: address.state,
      pincode: address.pincode,
    });
    setEditingId(address.id);
    setMessage("");
  };

  const handleTrackOrder = (e) => {
    e.preventDefault();
    const trimmedId = trackingOrderId.trim();
    if (!trimmedId) {
      setTrackMessage("Enter a valid Order ID to track.");
      setTrackingResult(null);
      return;
    }

    const order = orders.find((item) => String(item.id) === trimmedId);
    if (order) {
      setTrackingResult(order);
      setTrackMessage("");
    } else {
      setTrackingResult(null);
      setTrackMessage("No order found with this ID. Please check the number.");
    }
  };

  return (
    <div className="orders-page">

      <h1>My Orders</h1>

      <div className="track-panel">
        <h2>Track Your Order</h2>
        <p>Use the Order ID provided after checkout to track progress.</p>
        <form className="track-form" onSubmit={handleTrackOrder}>
          <input
            type="text"
            placeholder="Enter Order ID"
            value={trackingOrderId}
            onChange={(e) => setTrackingOrderId(e.target.value)}
          />
          <button type="submit">Track</button>
        </form>
        {trackMessage && <p className="track-message">{trackMessage}</p>}
        {trackingResult && (
          <div className="track-result">
            <h3>Order #{trackingResult.id}</h3>
            <p>Status: {trackingResult.status}</p>
            <p>Payment: {trackingResult.paymentStatus}</p>
            <p>Total: ₹ {trackingResult.total}</p>
            <p>
              Delivery: {trackingResult.address.fullName}, {trackingResult.address.address}, {trackingResult.address.city}
            </p>
          </div>
        )}
      </div>

      <div className="orders-top">
        <div className="orders-address-panel">
          <div className="address-panel-header">
            <h2>{editingId ? "Edit Delivery Address" : "Add Delivery Address"}</h2>
            {editingId && (
              <button type="button" className="cancel-edit" onClick={resetForm}>
                Cancel
              </button>
            )}
          </div>

          {message && <p className="form-message">{message}</p>}

          <form className="address-form" onSubmit={handleSaveAddress}>
            <input
              type="text"
              name="fullName"
              placeholder="Full Name"
              value={form.fullName}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="phone"
              placeholder="Phone Number"
              value={form.phone}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="college"
              placeholder="College / Company"
              value={form.college}
              onChange={handleChange}
            />

            <textarea
              name="address"
              placeholder="Address"
              value={form.address}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="city"
              placeholder="City"
              value={form.city}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="state"
              placeholder="State"
              value={form.state}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="pincode"
              placeholder="Pincode"
              value={form.pincode}
              onChange={handleChange}
              required
            />

            <button type="submit">{editingId ? "Update Address" : "Save Address"}</button>
          </form>

          {addresses.length > 0 && (
            <div className="saved-addresses">
              <h3>Saved Addresses</h3>
              {addresses.map((item) => (
                <div className="saved-address-card" key={item.id}>
                  {item.isDefault && <span className="default-badge">Default</span>}
                  <p className="address-name">{item.fullName}</p>
                  <p>{item.phone}</p>
                  <p>{item.address}</p>
                  <p>
                    {item.city}, {item.state} {item.pincode}
                  </p>
                  <div className="address-actions">
                    <button type="button" onClick={() => handleEditAddress(item)}>
                      Edit
                    </button>
                    <button type="button" onClick={() => setDefaultAddress(item.id)}>
                      Set Default
                    </button>
                    <button type="button" className="delete-btn" onClick={() => deleteAddress(item.id)}>
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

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

            <div className="order-details-grid">
              <div className="address-block">
                <h4>Delivery Address</h4>
                <p>{order.address.fullName}</p>
                <p>{order.address.phone}</p>
                <p>{order.address.address}</p>
                <p>
                  {order.address.city}, {order.address.state}
                </p>
                <p>{order.address.pincode}</p>
              </div>

              <div className="order-checklist">
                <h4>Order Checklist</h4>
                <ul>
                  {[
                    {
                      label: "Delivery address selected",
                      done: Boolean(order.address),
                    },
                    {
                      label: "Payment completed",
                      done: order.paymentStatus === "Paid",
                    },
                    {
                      label: "Order confirmed",
                      done: order.status !== "Pending",
                    },
                    {
                      label: "Preparing for dispatch",
                      done:
                        order.status === "Shipped" ||
                        order.status === "Delivered",
                    },
                    {
                      label: "Delivered",
                      done: order.status === "Delivered",
                    },
                  ].map((item) => (
                    <li
                      key={item.label}
                      className={item.done ? "done" : "pending"}
                    >
                      <span className="checkmark">
                        {item.done ? "✓" : "○"}
                      </span>
                      {item.label}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </div>
        ))
      )}

    </div>
  );
}

export default Orders;