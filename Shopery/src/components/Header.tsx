import { useState } from "react";
import { Link } from "react-router-dom";
import { NavLink } from "@/components/NavLink";
import { Search, Heart, ShoppingCart, User, Phone, MapPin, Menu, Leaf } from "lucide-react";
import { useCart } from "@/context/CartContext";
import "@/styles/Header.css";

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { totalItems } = useCart();

  return (
    <header>
      {/* Top Bar */}
      <div className="top-bar">
        <div className="top-bar-inner">
          <div className="top-bar-left">
            <MapPin size={14} />
            <span>Store Location: Mohammed Fathi Street , Cairo, Egypt</span>
          </div>
        
        </div>
      </div>

      {/* Main Header */}
      <div className="main-header">
        <div className="main-header-inner">
          <Link to="/" className="header-logo">
            <Leaf className="header-logo-icon" />
            <span className="header-logo-text">Shopery</span>
          </Link>

          <div className="header-search">
            <input type="text" placeholder="Search for anything..." />
            <button className="header-search-btn">
              <Search size={18} />
            </button>
          </div>

          <div className="header-actions">
            <button className="header-action-btn">
              <Heart size={22} />
              <span className="header-action-badge">4</span>
            </button>
            <Link to="/cart" className="header-action-btn">
              <ShoppingCart size={22} />
              {totalItems > 0 && <span className="header-action-badge">{totalItems}</span>}
            </Link>
            <button className="header-action-btn">
              <User size={22} />
            </button>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="main-nav">
        <div className="main-nav-inner">
          <button className="mobile-menu-btn" onClick={() => setMobileOpen(!mobileOpen)}>
            <Menu size={24} />
          </button>
          <div className={`nav-links ${mobileOpen ? "open" : ""}`}>
            <NavLink to="/" className="nav-link" activeClassName="active" end>Home</NavLink>
            <NavLink to="/shop" className="nav-link" activeClassName="active">Shop</NavLink>
            <NavLink to="/blog" className="nav-link" activeClassName="active">Blog</NavLink>
            <NavLink to="/about" className="nav-link" activeClassName="active">About Us</NavLink>
            <NavLink to="/contact" className="nav-link" activeClassName="active">Contact Us</NavLink>
          </div>
          <div className="nav-phone">
            <Phone size={16} />
            <span>(20) 100-754-2456</span>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
