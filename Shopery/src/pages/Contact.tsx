import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ChevronRight, MapPin, Phone, Mail, Clock } from "lucide-react";
import "@/styles/Contact.css";

const Contact = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <div>
      <Header />
      <main className="contact-page">
        <div className="contact-breadcrumb">
          <Link to="/">Home</Link>
          <ChevronRight size={14} />
          <span className="active">Contact Us</span>
        </div>

        <div className="contact-content">
          <form className="contact-form" onSubmit={handleSubmit}>
            <h2>Get In Touch</h2>
            <div className="contact-form-grid">
              <div className="contact-field">
                <label>Your Name</label>
                <input type="text" placeholder="Full name" required />
              </div>
              <div className="contact-field">
                <label>Email</label>
                <input type="email" placeholder="Email address" required />
              </div>
              <div className="contact-field full-width">
                <label>Subject</label>
                <input type="text" placeholder="Subject" required />
              </div>
              <div className="contact-field full-width">
                <label>Message</label>
                <textarea placeholder="Write your message here..." required />
              </div>
            </div>
            <button type="submit" className="contact-submit-btn">Send Message</button>
          </form>

          <div className="contact-info">
            <h2>Contact Information</h2>
            <div className="contact-info-card">
              <div className="info-icon"><MapPin size={20} /></div>
              <div>
                <h4>Our Address</h4>
                <p>Mohammed Fathi Street , Cairo, Egypt</p>
              </div>
            </div>
            <div className="contact-info-card">
              <div className="info-icon"><Phone size={20} /></div>
              <div>
                <h4>Phone</h4>
                <p>(20) 100-754-2456<br />(20) 333-048-754</p>
              </div>
            </div>
            <div className="contact-info-card">
              <div className="info-icon"><Mail size={20} /></div>
              <div>
                <h4>Email</h4>
                <p>support@Shopery.com<br />info@shopery.com</p>
              </div>
            </div>
            <div className="contact-info-card">
              <div className="info-icon"><Clock size={20} /></div>
              <div>
                <h4>Working Hours</h4>
                <p>Mon - Fri: 8:00 AM - 8:00 PM<br />Sat - Sun: 10:00 AM - 6:00 PM</p>
              </div>
            </div>
          </div>
        </div>

      </main>
      <Footer />
    </div>
  );
};

export default Contact;
