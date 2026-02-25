import { Truck, Headphones, ShieldCheck, Package } from "lucide-react";

const features = [
  { icon: Truck, title: "Free Shipping", desc: "Free shipping on all orders" },
  { icon: Headphones, title: "Customer Support 24/7", desc: "Instant access to support" },
  { icon: ShieldCheck, title: "100% Secure Payment", desc: "We ensure your money is safe" },
  { icon: Package, title: "Money-Back Guarantee", desc: "30 days money-back guarantee" },
];

const FeaturesSection = () => {
  return (
    <section className="features-section">
      <div className="features-inner">
        {features.map((f, i) => (
          <div className="feature-card" key={i}>
            <f.icon className="feature-icon" />
            <div>
              <div className="feature-title">{f.title}</div>
              <div className="feature-desc">{f.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturesSection;
