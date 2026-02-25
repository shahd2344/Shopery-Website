import { partners } from "@/data/mockData";

const PartnersSection = () => {
  return (
    <section className="partners-section">
      <div className="partners-inner">
        {partners.map((p, i) => (
          <span className="partner-logo" key={i}>{p}</span>
        ))}
      </div>
    </section>
  );
};

export default PartnersSection;
