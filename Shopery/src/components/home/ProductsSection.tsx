import { useState } from "react";
import { products } from "@/data/mockData";
import ProductCard from "./ProductCard";
import { ArrowRight } from "lucide-react";

const tabs = ["All", "Fresh Fruit", "Fresh Vegetables", "Meat & Fish"];

const ProductsSection = () => {
  const [activeTab, setActiveTab] = useState("All");

  const filtered = activeTab === "All"
    ? products.slice(0, 8)
    : products.filter((p) => p.category === activeTab).slice(0, 8);

  return (
    <section className="products-section">
      <div className="section-inner">
        <div className="section-header">
          <h2 className="section-title">Featured Products</h2>
          <a href="#" className="section-link">
            View All <ArrowRight size={16} />
          </a>
        </div>
        <div className="products-tabs">
          {tabs.map((tab) => (
            <button
              key={tab}
              className={`products-tab ${activeTab === tab ? "active" : ""}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>
        <div className="products-grid">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
