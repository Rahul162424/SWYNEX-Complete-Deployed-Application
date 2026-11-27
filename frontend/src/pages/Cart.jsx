import { useState } from "react";
import { useCart } from "../context/CartContext";
import { ShoppingCart, Trash2, CheckCircle } from "lucide-react";

function Cart() {
  const { cart, removeFromCart, updateQuantity } = useCart();

  const [showCheckout, setShowCheckout] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    address: ""
  });

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const handleChange = (e) => {
    setCustomer({
      ...customer,
      [e.target.name]: e.target.value
    });
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    setOrderPlaced(true);
  };

  if (orderPlaced) {
    return (
      <section className="cart-page order-success">
        <CheckCircle size={60} />
        <h2>Order Placed Successfully!</h2>
        <p>Thank you for shopping with GroceryGo.</p>
        <p>Your order total is ₹{totalPrice}.</p>
      </section>
    );
  }

  return (
    <section className="cart-page">
      <h2>My Shopping Cart</h2>

      {cart.length === 0 ? (
        <p>Your cart is empty. Start shopping!</p>
      ) : (
        <>
          {cart.map((item) => (
            <div className="cart-item" key={item._id}>
              <div>
                <h3>{item.name}</h3>
                <p>₹{item.price} each</p>
              </div>

              <div className="cart-controls">
                <button
                  onClick={() =>
                    updateQuantity(item._id, item.quantity - 1)
                  }
                >
                  -
                </button>

                <span>{item.quantity}</span>

                <button
                  onClick={() =>
                    updateQuantity(item._id, item.quantity + 1)
                  }
                >
                  +
                </button>

                <button onClick={() => removeFromCart(item._id)}>
                  <Trash2 size={18} />
                </button>
              </div>

              <strong>₹{item.price * item.quantity}</strong>
            </div>
          ))}

          <div className="cart-total">
            <h3>Total: ₹{totalPrice}</h3>

            {!showCheckout && (
              <button
                className="checkout-btn"
                onClick={() => setShowCheckout(true)}
              >
                Proceed to Checkout
              </button>
            )}
          </div>

          {showCheckout && (
            <div className="checkout-section">
              <h2>Delivery Details</h2>

              <form onSubmit={handlePlaceOrder}>
                <input
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  value={customer.name}
                  onChange={handleChange}
                  required
                />

                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  value={customer.phone}
                  onChange={handleChange}
                  pattern="[0-9]{10}"
                  title="Enter a valid 10-digit phone number"
                  required
                />

                <textarea
                  name="address"
                  placeholder="Complete Delivery Address"
                  value={customer.address}
                  onChange={handleChange}
                  required
                />

                <div className="order-summary">
                  <h3>Order Summary</h3>
                  <p>Total Items: {cart.reduce(
                    (total, item) => total + item.quantity,
                    0
                  )}</p>
                  <h3>Amount to Pay: ₹{totalPrice}</h3>
                </div>

                <button type="submit" className="checkout-btn">
                  <ShoppingCart size={18} />
                  Place Order
                </button>
              </form>
            </div>
          )}
        </>
      )}
    </section>
  );
}

export default Cart;