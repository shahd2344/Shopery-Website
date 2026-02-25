import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ShoppingCart, Heart, Minus, Plus } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/home/ProductCard";
import { products, productReviews } from "@/data/mockData";
import { useCart } from "@/context/CartContext";
import "@/styles/ProductDetail.css";

const tabs = ["Description", "Additional Info", "Reviews"];

const ProductDetail = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("Description");
  const { addToCart } = useCart();

  if (!product) {
    return (
      <div className="product-detail-page">
        <Header />
        <div className="product-detail-content" style={{ textAlign: "center", padding: "4rem 1rem" }}>
          <h2>Product Not Found</h2>
          <Link to="/shop" style={{ color: "hsl(var(--primary))" }}>Back to Shop</Link>
        </div>
        <Footer />
      </div>
    );
  }

  const allImages = product.images || [product.image];
  const relatedProducts = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);
  const stars = Array.from({ length: 5 }, (_, i) => i < Math.floor(product.rating));
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="product-detail-page">
      <Header />
      <div className="breadcrumb-section">
        <div className="breadcrumb-inner">
          <Link to="/">Home</Link>
          <span className="breadcrumb-separator">/</span>
          <Link to="/shop">Shop</Link>
          <span className="breadcrumb-separator">/</span>
          <span className="breadcrumb-current">{product.name}</span>
        </div>
      </div>

      <div className="product-detail-content">
        <div className="product-detail-main">
          {/* Image Gallery */}
          <div className="product-gallery">
            <div className="product-gallery-main">
              <img src={allImages[selectedImage]} alt={product.name} />
            </div>
            {allImages.length > 1 && (
              <div className="product-gallery-thumbs">
                {allImages.map((img, idx) => (
                  <div
                    key={idx}
                    className={`product-thumb ${idx === selectedImage ? "active" : ""}`}
                    onClick={() => setSelectedImage(idx)}
                  >
                    <img src={img} alt={`${product.name} ${idx + 1}`} />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="product-detail-info">
            <h1 className="product-detail-title">{product.name}</h1>
            <div className="product-detail-rating">
              <span className="stars">
                {stars.map((filled, i) => (
                  <span key={i} className={`star ${filled ? "" : "empty"}`}>★</span>
                ))}
              </span>
              <span className="review-count">{product.reviews} Reviews</span>
            </div>

            <div className="product-detail-prices">
              <span className="product-detail-price">${product.price.toFixed(2)}</span>
              {product.originalPrice && (
                <>
                  <span className="product-detail-original-price">${product.originalPrice.toFixed(2)}</span>
                  <span className="product-detail-discount">{discount}% Off</span>
                </>
              )}
            </div>

            {product.stock && (
              <div className="product-detail-stock">
                <span className="stock-badge in-stock">✓ In Stock ({product.stock})</span>
              </div>
            )}

            <p className="product-detail-desc">{product.description}</p>

            <div className="product-detail-actions">
              <div className="quantity-selector">
                <button className="quantity-btn" onClick={() => setQuantity(Math.max(1, quantity - 1))}>
                  <Minus size={16} />
                </button>
                <span className="quantity-value">{quantity}</span>
                <button className="quantity-btn" onClick={() => setQuantity(quantity + 1)}>
                  <Plus size={16} />
                </button>
              </div>
              <button className="add-to-cart-btn" onClick={() => addToCart(product, quantity)}>
                <ShoppingCart size={16} />
                Add to Cart
              </button>
              <button className="wishlist-btn">
                <Heart size={16} />
              </button>
            </div>

            <div className="product-detail-meta">
              {product.sku && (
                <div className="meta-row">
                  <span className="meta-label">SKU:</span>
                  <span className="meta-value">{product.sku}</span>
                </div>
              )}
              <div className="meta-row">
                <span className="meta-label">Category:</span>
                <span className="meta-value">{product.category}</span>
              </div>
              {product.tags && (
                <div className="meta-row">
                  <span className="meta-label">Tags:</span>
                  <span className="meta-value">
                    {product.tags.map((tag) => (
                      <span key={tag} className="tag">{tag}</span>
                    ))}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="product-tabs-section">
          <div className="product-tabs-nav">
            {tabs.map((tab) => (
              <button
                key={tab}
                className={`product-tab-btn ${activeTab === tab ? "active" : ""}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="product-tab-content">
            {activeTab === "Description" && (
              <p className="tab-description">
                {product.description}<br /><br />
                Our organic products are sourced directly from trusted local farmers who practice sustainable agriculture. Each product undergoes strict quality checks to ensure freshness and nutritional value. We believe in delivering nature's best to your doorstep.
              </p>
            )}
            {activeTab === "Additional Info" && (
              <table className="tab-info-table">
                <tbody>
                  {product.weight && <tr><td>Weight</td><td>{product.weight}</td></tr>}
                  {product.sku && <tr><td>SKU</td><td>{product.sku}</td></tr>}
                  <tr><td>Category</td><td>{product.category}</td></tr>
                  {product.stock && <tr><td>Stock</td><td>{product.stock} items</td></tr>}
                  {product.tags && <tr><td>Tags</td><td>{product.tags.join(", ")}</td></tr>}
                </tbody>
              </table>
            )}
            {activeTab === "Reviews" && (
              <div className="reviews-list">
                {productReviews.map((review) => (
                  <div key={review.id} className="review-item">
                    <div className="review-avatar">
                      <img src={review.avatar} alt={review.userName} />
                    </div>
                    <div className="review-content">
                      <div className="review-header">
                        <span className="review-name">{review.userName}</span>
                        <span className="review-date">{review.date}</span>
                      </div>
                      <div className="review-stars">
                        {Array.from({ length: 5 }, (_, i) => (
                          <span key={i} className={`star ${i < review.rating ? "" : "empty"}`}>★</span>
                        ))}
                      </div>
                      <p className="review-text">{review.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="related-products-section">
            <h2 className="section-title">Related Products</h2>
            <div className="products-grid">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default ProductDetail;
