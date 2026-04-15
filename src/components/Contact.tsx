import React from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="contact-section">
      <div className="container contact-grid">
        <div className="contact-info">
          <h2>Ready To Start <br/>Your Next Infrastructure Project?</h2>
          <p>From complex commercial hubs to heavy industrial sites, we provide the structural foundation for progress.</p>
          
          <div className="contact-items">
            <div className="contact-item">
              <Phone size={24} className="accent-icon" />
              <span>+44 7728 622922</span>
            </div>
            <div className="contact-item">
              <Mail size={24} className="accent-icon" />
              <span>inquiry@vmm-structural.uk</span>
            </div>
            <div className="contact-item">
              <MapPin size={24} className="accent-icon" />
              <span>Brighton, United Kingdom</span>
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
          <div className="form-group">
            <label>Full Name</label>
            <input type="text" placeholder="John Doe" />
          </div>
          <div className="form-group">
            <label>Project Type</label>
            <select>
              <option>Hospital / Medical</option>
              <option>Bank / High Security</option>
              <option>Residential Complex</option>
              <option>Industrial Warehouse</option>
              <option>Other</option>
            </select>
          </div>
          <div className="form-group">
            <label>Your Message</label>
            <textarea placeholder="Tell us about your requirements..."></textarea>
          </div>
          <button type="submit" className="btn-primary">Send Inquiry <Send size={20} /></button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
