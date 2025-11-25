import { FaPhoneAlt, FaFacebookF, FaInstagram } from 'react-icons/fa';
import { MdEmail } from 'react-icons/md';
import './Contact.css';

const Contact = () => {
  return (
    <section id="contact" className="contact-section">
      <h2 className="contact-title">Get in Touch</h2>
      <p className="contact-subtitle">Let's build something amazing together.</p>

      <div className="contact-grid">
        
        {/* Email */}
        <a href="mailto:gelogelosantosgelo@gmail.com" className="contact-card">
          <div className="icon-box">
            <MdEmail />
          </div>
          <div className="info-box">
            <h3>Email</h3>
            <span>gelogelosantosgelo@gmail.com</span>
          </div>
        </a>

        {/* Phone */}
        <a href="tel:09467160633" className="contact-card">
          <div className="icon-box">
            <FaPhoneAlt />
          </div>
          <div className="info-box">
            <h3>Phone</h3>
            <span>0946-716-0633</span>
          </div>
        </a>
        <a href="https://www.facebook.com/angelo.santos.8.9" target="_blank" rel="noopener noreferrer" className="contact-card">
          <div className="icon-box">
            <FaFacebookF />
          </div>
          <div className="info-box">
            <h3>Facebook</h3>
            <span>Message me</span>
          </div>
        </a>
        <a href="https://www.instagram.com/gleo.xle/" target="_blank" rel="noopener noreferrer" className="contact-card">
          <div className="icon-box">
            <FaInstagram />
          </div>
          <div className="info-box">
            <h3>Instagram</h3>
            <span>Follow me</span>
          </div>
        </a>

      </div>
    </section>
  );
};

export default Contact;