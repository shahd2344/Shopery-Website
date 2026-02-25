import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/home/ProductCard";
import { products, categories } from "@/data/mockData";
import { Slider } from "@/components/ui/slider";
import "@/styles/Shop.css";

const PRODUCTS_PER_PAGE = 9;
const allTags = ["Organic", "Fresh", "Premium", "Healthy", "Seasonal"];

const Shop = () => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [priceRange, setPriceRange] = useState([0, 60]);
  const [selectedRating, setSelectedRating] = useState<number | null>(null);
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState("default");
  const [currentPage, setCurrentPage] = useState(1);

  const filtered = useMemo(() => {
    let result = [...products];
    if (selectedCategory) result = result.filter((p) => p.category === selectedCategory);
    result = result.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);
    if (selectedRating) result = result.filter((p) => Math.floor(p.rating) >= selectedRating);
    if (selectedTag) result = result.filter((p) => p.tags?.includes(selectedTag));

    switch (sortBy) {
      case "price-low": result.sort((a, b) => a.price - b.price); break;
      case "price-high": result.sort((a, b) => b.price - a.price); break;
      case "rating": result.sort((a, b) => b.rating - a.rating); break;
      case "name": result.sort((a, b) => a.name.localeCompare(b.name)); break;
    }
    return result;
  }, [selectedCategory, priceRange, selectedRating, selectedTag, sortBy]);

  const totalPages = Math.ceil(filtered.length / PRODUCTS_PER_PAGE);
  const paginatedProducts = filtered.slice(
    (currentPage - 1) * PRODUCTS_PER_PAGE,
    currentPage * PRODUCTS_PER_PAGE
  );

  const handleCategoryClick = (categoryName: string) => {
    setSelectedCategory(selectedCategory === categoryName ? null : categoryName);
    setCurrentPage(1);
  };

  return (
    <div className="shop-page">
      <Header />
      <div className="breadcrumb-section">
        <div className="breadcrumb-inner">
          <Link to="/">Home</Link>
          <span className="breadcrumb-separator">/</span>
          <span className="breadcrumb-current">Shop</span>
        </div>
      </div>

      <div className="shop-content">
        <aside className="shop-sidebar">
          {/* Categories */}
          <div className="sidebar-widget">
            <h3 className="sidebar-widget-title">All Categories</h3>
            <ul className="category-filter-list">
              {categories.map((cat) => (
                <li
                  key={cat.id}
                  className={`category-filter-item ${selectedCategory === cat.name ? "active" : ""}`}
                  onClick={() => handleCategoryClick(cat.name)}
                >
                  <span>{cat.icon} {cat.name}</span>
                  <span className="category-filter-count">({cat.count})</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Price Filter */}
          <div className="sidebar-widget">
            <h3 className="sidebar-widget-title">Price</h3>
            <Slider
              min={0}
              max={60}
              step={1}
              value={priceRange}
              onValueChange={(val) => { setPriceRange(val); setCurrentPage(1); }}
            />
            <div className="price-range-display">
              <span>${priceRange[0]}</span>
              <span>${priceRange[1]}</span>
            </div>
          </div>

          {/* Rating Filter */}
          <div className="sidebar-widget">
            <h3 className="sidebar-widget-title">Rating</h3>
            <ul className="rating-filter-list">
              {[5, 4, 3, 2, 1].map((r) => (
                <li
                  key={r}
                  className={`rating-filter-item ${selectedRating === r ? "active" : ""}`}
                  onClick={() => { setSelectedRating(selectedRating === r ? null : r); setCurrentPage(1); }}
                >
                  <span className="rating-stars">
                    {Array.from({ length: 5 }, (_, i) => (
                      <span key={i} className={`star ${i < r ? "" : "empty"}`}>★</span>
                    ))}
                  </span>
                  <span>& Up</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tags */}
          <div className="sidebar-widget">
            <h3 className="sidebar-widget-title">Popular Tags</h3>
            <div className="tag-filter-list">
              {allTags.map((tag) => (
                <button
                  key={tag}
                  className={`tag-filter-btn ${selectedTag === tag ? "active" : ""}`}
                  onClick={() => { setSelectedTag(selectedTag === tag ? null : tag); setCurrentPage(1); }}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </aside>

        <div className="shop-main">
          <div className="shop-toolbar">
            <div className="shop-results-info">
              Showing <strong>{paginatedProducts.length}</strong> of <strong>{filtered.length}</strong> results
            </div>
            <div className="shop-sort">
              <span>Sort by:</span>
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                <option value="default">Default</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Top Rated</option>
                <option value="name">Name A-Z</option>
              </select>
            </div>
          </div>

          <div className="shop-products-grid">
            {paginatedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {totalPages > 1 && (
            <div className="shop-pagination">
              <button
                className="pagination-arrow"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => p - 1)}
              >
                <ChevronLeft size={16} />
              </button>
              {Array.from({ length: totalPages }, (_, i) => (
                <button
                  key={i + 1}
                  className={`pagination-btn ${currentPage === i + 1 ? "active" : ""}`}
                  onClick={() => setCurrentPage(i + 1)}
                >
                  {i + 1}
                </button>
              ))}
              <button
                className="pagination-arrow"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((p) => p + 1)}
              >
                <ChevronRight size={16} />
              </button>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Shop;
