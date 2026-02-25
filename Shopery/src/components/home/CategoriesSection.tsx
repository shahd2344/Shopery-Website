import { categories } from "@/data/mockData";
import { ArrowRight } from "lucide-react";

const CategoriesSection = () => {
  return (
    <section className="categories-section">
      <div className="section-inner">
        <div className="section-header">
          <h2 className="section-title">Popular Categories</h2>
          <a href="#" className="section-link">
            View All <ArrowRight size={16} />
          </a>
        </div>
        <div className="categories-grid">
          {categories.slice(0, 12).map((cat) => (
            <div className="category-card" key={cat.id}>
              <span className="category-icon">{cat.icon}</span>
              <span className="category-name">{cat.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;
