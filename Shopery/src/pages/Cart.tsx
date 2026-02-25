import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useCart } from "@/context/CartContext";
import { ShoppingCart, X, ChevronRight } from "lucide-react";
import "@/styles/Cart.css";

const Cart = () => {
  const { items, updateQuantity, removeFromCart, subtotal } = useCart();
  const shipping = subtotal > 50 ? 0 : 5.00;
  const total = subtotal + shipping;

  if (items.length === 0) {
    return (
      <div>
        <Header />
        <main className="cart-page">
          <div className="cart-empty">
            <ShoppingCart size={64} />
            <h2>Your cart is empty</h2>
            <p>Looks like you haven't added any products yet.</p>
            <Link to="/shop">Continue Shopping</Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div>
      <Header />
      <main className="cart-page">
        <div className="cart-breadcrumb">
          <Link to="/">Home</Link>
          <ChevronRight size={14} />
          <span className="active">Shopping Cart</span>
        </div>
        <h1>My Shopping Cart</h1>

        <div className="cart-content">
          <div>
            <table className="cart-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Subtotal</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.product.id}>
                    <td>
                      <div className="cart-product-cell">
                        <img src={item.product.image} alt={item.product.name} />
                        <span>{item.product.name}</span>
                      </div>
                    </td>
                    <td className="cart-price">${item.product.price.toFixed(2)}</td>
                    <td>
                      <div className="cart-quantity">
                        <button onClick={() => updateQuantity(item.product.id, item.quantity - 1)}>−</button>
                        <span>{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.product.id, item.quantity + 1)}>+</button>
                      </div>
                    </td>
                    <td className="cart-subtotal">${(item.product.price * item.quantity).toFixed(2)}</td>
                    <td>
                      <button className="cart-remove" onClick={() => removeFromCart(item.product.id)}>
                        <X size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="cart-coupon">
              <input type="text" placeholder="Coupon Code" />
              <button>Apply Coupon</button>
            </div>
          </div>

          <div className="cart-summary">
            <h3>Cart Total</h3>
            <div className="cart-summary-row">
              <span>Subtotal:</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="cart-summary-row">
              <span>Shipping:</span>
              <span>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span>
            </div>
            <div className="cart-summary-row total">
              <span>Total:</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <Link to="/checkout">
              <button className="cart-checkout-btn">Proceed to Checkout</button>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Cart;
