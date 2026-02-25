import { useState, useEffect } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const SaleBanner = () => {
  const [time, setTime] = useState({ days: 0, hours: 0, mins: 0, secs: 0 });

  useEffect(() => {
    const target = new Date();
    target.setDate(target.getDate() + 3);

    const interval = setInterval(() => {
      const diff = target.getTime() - Date.now();
      if (diff <= 0) return;
      setTime({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        mins: Math.floor((diff % 3600000) / 60000),
        secs: Math.floor((diff % 60000) / 1000),
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="sale-banner">
      <div className="sale-banner-inner">
        <div className="sale-banner-card">
          <div className="sale-banner-content">
            <span className="sale-badge">Best Deals</span>
            <h2 className="sale-title">Sale of the Month</h2>
            <div className="sale-countdown">
              {[
                { val: time.days, label: "Days" },
                { val: time.hours, label: "Hours" },
                { val: time.mins, label: "Mins" },
                { val: time.secs, label: "Secs" },
              ].map((item) => (
                <div className="countdown-item" key={item.label}>
                  <span className="countdown-number">{String(item.val).padStart(2, "0")}</span>
                  <span className="countdown-label">{item.label}</span>
                </div>
              ))}
            </div>
            <Link to="/shop" className="hero-btn">
              Shop Now <ArrowRight size={18} />
            </Link>
          </div>
      
        </div>
      </div>
    </section>
  );
};

export default SaleBanner;
