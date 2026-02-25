import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ChevronRight } from "lucide-react";
import "@/styles/About.css";

const teamMembers = [
  { name: "Robert Fox", role: "CEO & Founder", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face" },
  { name: "Dianne Russell", role: "Head of Operations", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face" },
  { name: "Eleanor Pena", role: "Marketing Lead", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face" },
  { name: "Jacob Jones", role: "Head Farmer", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=face" },
];

const About = () => {
  return (
    <div>
      <Header />
      <main className="about-page">
        <div className="about-breadcrumb">
          <Link to="/">Home</Link>
          <ChevronRight size={14} />
          <span className="active">About Us</span>
        </div>

        <div className="about-hero">
          <img
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&h=400&fit=crop"
            alt="Organic farming"
          />
          <div className="about-hero-text">
            <h1>100% Trusted Organic Food Store</h1>
            <p>
             Shopery is your one-stop destination for fresh, organic, and healthy food. We partner directly with local farmers to bring you the freshest produce straight from the farm to your table.
            </p>
            <p>
              Our mission is to make healthy, organic food accessible to everyone. We believe that good food is the foundation of a healthy life, and we're committed to providing the highest quality products at fair prices.
            </p>
          </div>
        </div>

        <div className="about-stats">
          <div className="about-stat">
            <div className="stat-icon">🍎</div>
            <h3>10K+</h3>
            <p>Products Available</p>
          </div>
          <div className="about-stat">
            <div className="stat-icon">👥</div>
            <h3>50K+</h3>
            <p>Happy Customers</p>
          </div>
          <div className="about-stat">
            <div className="stat-icon">🏆</div>
            <h3>15+</h3>
            <p>Awards Won</p>
          </div>
          <div className="about-stat">
            <div className="stat-icon">🌿</div>
            <h3>200+</h3>
            <p>Partner Farms</p>
          </div>
        </div>

        <div className="about-team">
          <h2>Our Team</h2>
          <div className="about-team-grid">
            {teamMembers.map((member) => (
              <div className="team-card" key={member.name}>
                <img src={member.avatar} alt={member.name} />
                <h3>{member.name}</h3>
                <p>{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default About;
