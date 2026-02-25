import { Link } from "react-router-dom";
import { Leaf } from "lucide-react";
import "@/styles/Footer.css";

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div>
            <div className="footer-logo">
              <Leaf size={28} color="hsl(120, 100%, 35%)" />
              <span className="footer-logo-text">Shopery</span>
            </div>
            <p className="footer-desc">
              We bring you the freshest products every day, carefully selected and delivered straight to your doorstep with quality you can trust
            </p>
            <div className="footer-contact-item">📞(20) 100-754-2456</div>
            <div className="footer-contact-item">✉️Shopery@gmail.com</div>
            <div className="footer-social">
              <a href="#">f</a>
              <a href="#">t</a>
              <a href="#">in</a>
              <a href="#">ig</a>
            </div>
          </div>

          <div>
            <h4 className="footer-heading">My Account</h4>
            <ul className="footer-links">
              <li><Link to="/">My Account</Link></li>
              <li><Link to="/cart">Order History</Link></li>
              <li><Link to="/cart">Shopping Cart</Link></li>
              <li><Link to="/">Wishlist</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">Helps</h4>
            <ul className="footer-links">
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/">FAQs</Link></li>
              <li><Link to="/">Terms & Condition</Link></li>
              <li><Link to="/">Privacy Policy</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">Proxy</h4>
            <ul className="footer-links">
              <li><Link to="/about">About</Link></li>
              <li><Link to="/shop">Shop</Link></li>
              <li><Link to="/">Product</Link></li>
              <li><Link to="/blog">Blog</Link></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>Shopery eCommerce © 2026. All Rights Reserved</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
