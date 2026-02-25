import { Heart, Eye, ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";
import type { Product } from "@/data/mockData";
import { useCart } from "@/context/CartContext";

const ProductCard = ({ product }: { product: Product }) => {
  const { addToCart } = useCart();
  const stars = Array.from({ length: 5 }, (_, i) => i < Math.floor(product.rating));

  return (
    <div className="product-card">
      <div className="product-image-wrapper">
        {product.badge && <span className="product-badge">{product.badge}</span>}
        <img src={product.image} alt={product.name} />
        <div className="product-actions">
          <button className="product-action-btn"><Heart size={14} /></button>
          <button className="product-action-btn"><Eye size={14} /></button>
        </div>
      </div>
      <div className="product-info">
        <Link to={`/product/${product.id}`} className="product-name">{product.name}</Link>
        <div className="product-info-row">
          <div>
            <span className="product-price">${product.price.toFixed(2)}</span>
            {product.originalPrice && (
              <span className="product-original-price">${product.originalPrice.toFixed(2)}</span>
            )}
          </div>
          <button className="product-add-btn" onClick={() => addToCart(product)}>
            <ShoppingCart size={14} />
          </button>
        </div>
        <div className="product-rating">
          {stars.map((filled, i) => (
            <span key={i} className={`star ${filled ? "" : "empty"}`}>★</span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
