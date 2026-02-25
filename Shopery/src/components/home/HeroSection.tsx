import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <section className="hero-section">
      <div className="hero-inner">
        <div className="hero-content">
    
          <h1 className="hero-title">
            Fresh & Healthy<br />
            <span>Organic Food</span>
          </h1>
          <p className="hero-text">
         Fresh Deals. Fast Delivery. <strong>Happy Homes. </strong>
          </p>
          <Link to="/shop" className="hero-btn">
            Lets Shop now <ArrowRight size={18} />
          </Link>
        </div>
        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=600&h=500&fit=crop"
            alt="Fresh organic fruits and vegetables"
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
