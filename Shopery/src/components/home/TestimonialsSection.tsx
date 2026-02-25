import { testimonials } from "@/data/mockData";

const TestimonialsSection = () => {
  return (
    <section className="testimonials-section">
      <div className="section-inner">
        <div className="section-header">
          <h2 className="section-title">Client Testimonials</h2>
        </div>
        <div className="testimonials-grid">
          {testimonials.map((t) => (
            <div className="testimonial-card" key={t.id}>
              <div className="testimonial-header">
                <img src={t.avatar} alt={t.name} className="testimonial-avatar" />
                <div>
                  <div className="testimonial-name">{t.name}</div>
                  <div className="testimonial-role">{t.role}</div>
                </div>
              </div>
              <div className="product-rating" style={{ marginBottom: "0.5rem" }}>
                {Array.from({ length: 5 }, (_, i) => (
                  <span key={i} className={`star ${i < t.rating ? "" : "empty"}`}>★</span>
                ))}
              </div>
              <p className="testimonial-text">{t.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
