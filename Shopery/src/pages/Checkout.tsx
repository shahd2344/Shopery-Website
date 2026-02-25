import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useCart } from "@/context/CartContext";
import { ChevronRight } from "lucide-react";
import "@/styles/Checkout.css";

const Checkout = () => {
  const { items, subtotal, clearCart } = useCart();
  const navigate = useNavigate();
  const shipping = subtotal > 50 ? 0 : 5.00;
  const total = subtotal + shipping;
  const [payment, setPayment] = useState("cod");

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    clearCart();
    navigate("/");
  };

  if (items.length === 0) {
    return (
      <div>
        <Header />
        <main className="checkout-page">
          <div className="checkout-empty">
            <p>Your cart is empty. Add some products first.</p>
            <Link to="/shop">Go to Shop</Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div>
      <Header />
      <main className="checkout-page">
        <div className="checkout-breadcrumb">
          <Link to="/">Home</Link>
          <ChevronRight size={14} />
          <Link to="/cart">Cart</Link>
          <ChevronRight size={14} />
          <span className="active">Checkout</span>
        </div>
        <h1>Checkout</h1>

        <form className="checkout-content" onSubmit={handlePlaceOrder}>
          <div>
            <div className="checkout-form">
              <h2>Billing Information</h2>
              <div className="checkout-form-grid">
                <div className="checkout-field">
                  <label>First Name</label>
                  <input type="text" placeholder="Your first name" required />
                </div>
                <div className="checkout-field">
                  <label>Last Name</label>
                  <input type="text" placeholder="Your last name" required />
                </div>
                <div className="checkout-field full-width">
                  <label>Company Name (optional)</label>
                  <input type="text" placeholder="Company name" />
                </div>
                <div className="checkout-field full-width">
                  <label>Street Address</label>
                  <input type="text" placeholder="Street address" required />
                </div>
                <div className="checkout-field">
                  <label>Country / Region</label>
                  <select required>
                    <option value="">Select country</option>
                    <option>United States</option>
                    <option>United Kingdom</option>
                    <option>Canada</option>
                    <option>Australia</option>
                  </select>
                </div>
                <div className="checkout-field">
                  <label>State</label>
                  <input type="text" placeholder="State" required />
                </div>
                <div className="checkout-field">
                  <label>Zip Code</label>
                  <input type="text" placeholder="Zip Code" required />
                </div>
                <div className="checkout-field">
                  <label>Email</label>
                  <input type="email" placeholder="Email address" required />
                </div>
                <div className="checkout-field">
                  <label>Phone</label>
                  <input type="tel" placeholder="Phone number" required />
                </div>
                <div className="checkout-field full-width">
                  <label>Order Notes (optional)</label>
                  <textarea placeholder="Notes about your order, e.g. special delivery instructions" />
                </div>
              </div>
            </div>

            <div className="checkout-payment">
              <h2>Payment Method</h2>
              <div
                className={`payment-option ${payment === "cod" ? "selected" : ""}`}
                onClick={() => setPayment("cod")}
              >
                <input type="radio" name="payment" value="cod" checked={payment === "cod"} readOnly />
                <label>Cash on Delivery</label>
              </div>
              <div
                className={`payment-option ${payment === "paypal" ? "selected" : ""}`}
                onClick={() => setPayment("paypal")}
              >
                <input type="radio" name="payment" value="paypal" checked={payment === "paypal"} readOnly />
                <label>PayPal</label>
              </div>
              <div
                className={`payment-option ${payment === "card" ? "selected" : ""}`}
                onClick={() => setPayment("card")}
              >
                <input type="radio" name="payment" value="card" checked={payment === "card"} readOnly />
                <label>Debit / Credit Card</label>
              </div>
            </div>
          </div>

          <div className="checkout-summary">
            <h3>Order Summary</h3>
            {items.map((item) => (
              <div className="checkout-item" key={item.product.id}>
                <img src={item.product.image} alt={item.product.name} />
                <div className="checkout-item-info">
                  <h4>{item.product.name}</h4>
                  <span>Qty: {item.quantity}</span>
                </div>
                <span className="checkout-item-price">
                  ${(item.product.price * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
            <div className="checkout-summary-row">
              <span>Subtotal:</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="checkout-summary-row">
              <span>Shipping:</span>
              <span>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span>
            </div>
            <div className="checkout-summary-row total">
              <span>Total:</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <button type="submit" className="checkout-place-btn">Place Order</button>
          </div>
        </form>
      </main>
      <Footer />
    </div>
  );
};

export default Checkout;
