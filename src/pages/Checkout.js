import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { AddressContext } from "../context/AddressContext";
import { OrderContext } from "../context/OrderContext";
import { sendWhatsAppOrder } from "../utils/whatsappMessage";
import "./Checkout.css";

function Checkout() {
  const navigate = useNavigate();
  const [message, setMessage] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("UPI");

  const { cart, clearCart, cartTotal } = useContext(CartContext);
  const { addresses } = useContext(AddressContext);
  const { placeOrder } = useContext(OrderContext);

  const defaultAddress = addresses.find((item) => item.isDefault);

  const handleOrder = () => {
    if (!defaultAddress) {
      setMessage("Please save a delivery address in Orders first.");
      setTimeout(() => navigate("/orders"), 900);
      return;
    }

    if (cart.length === 0) {
      setMessage("Your cart is empty.");
      setTimeout(() => navigate("/cart"), 900);
      return;
    }

    const order = {
      items: cart,
      address: defaultAddress,
      total: cartTotal,
      paymentMethod,
      paymentStatus: "Paid",
      status: "Order Success",
    };

    placeOrder(order);
    sendWhatsAppOrder(order);
    clearCart();
    setMessage("Order placed successfully. Redirecting to orders...");

    setTimeout(() => navigate("/orders"), 1200);
  };

  return (
    <div className="checkout">
      {message && <div className="checkout-toast">{message}</div>}

      <div className="left">
        <h2>Checkout</h2>
        <div className="checkout-steps">
          <span className="active">Checkout</span>
          <span className="active">Payment</span>
          <span>Order Success</span>
        </div>

        <h2>Delivery Address</h2>

        {defaultAddress ? (
          <div className="address-box">
            <h3>{defaultAddress.fullName}</h3>
            <p>{defaultAddress.phone}</p>
            <p>{defaultAddress.college}</p>
            <p>{defaultAddress.address}</p>
            <p>
              {defaultAddress.city}, {defaultAddress.state}
            </p>
            <p>{defaultAddress.pincode}</p>
          </div>
        ) : (
          <div className="address-box">
            <h3>No Default Address Found</h3>
            <button type="button" onClick={() => navigate("/orders")}>
              Add Address in Orders
            </button>
          </div>
        )}

        <div className="payment-box">
          <h2>Payment</h2>
          <label>
            <input
              type="radio"
              name="payment"
              checked={paymentMethod === "UPI"}
              onChange={() => setPaymentMethod("UPI")}
            />
            UPI / QR Payment
          </label>
          <label>
            <input
              type="radio"
              name="payment"
              checked={paymentMethod === "Card"}
              onChange={() => setPaymentMethod("Card")}
            />
            Debit / Credit Card
          </label>
        </div>
      </div>

      <div className="right">
        <h2>Order Summary</h2>

        {cart.length === 0 ? (
          <p>No Items in Cart</p>
        ) : (
          <>
            {cart.map((item) => (
              <div className="summary-item" key={item.id}>
                <span>
                  {item.name} x {item.quantity}
                </span>
                <span>₹ {item.price * item.quantity}</span>
              </div>
            ))}

            <hr />

            <h2>Total : ₹ {cartTotal}</h2>

            <button type="button" onClick={handleOrder}>
              Pay & Place Order
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default Checkout;
