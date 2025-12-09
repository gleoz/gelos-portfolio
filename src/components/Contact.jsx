import React, { useEffect, useState } from 'react';
import { FaPhoneAlt, FaFacebookF, FaInstagram } from 'react-icons/fa';
import { MdEmail } from 'react-icons/md';
import './Contact.css';
import { supabase } from "../supabaseClient";

// Helper to map DB "platform" names to Icons
const iconMap = {
  Email: <MdEmail />,
  Phone: <FaPhoneAlt />,
  Facebook: <FaFacebookF />,
  Instagram: <FaInstagram />
};

const Contact = () => {
  const [contacts, setContacts] = useState([]);

  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    const { data, error } = await supabase
      .from('contacts')
      .select('*')
      .order('id', { ascending: true });

    if (error) console.error('Error fetching contacts:', error);
    else setContacts(data);
  };

  return (
    <section id="contact" className="contact-section">
      <h2 className="contact-title">Get in Touch</h2>
      <p className="contact-subtitle">Let's build something amazing together.</p>

      <div className="contact-grid">
        {contacts.map((contact) => (
          <a 
            key={contact.id} 
            href={contact.link} 
            target={contact.platform !== 'Phone' && contact.platform !== 'Email' ? "_blank" : "_self"} 
            rel="noopener noreferrer" 
            className="contact-card"
          >
            <div className="icon-box">
              {/* Renders the icon based on the platform name in DB */}
              {iconMap[contact.platform] || <MdEmail />} 
            </div>
            <div className="info-box">
              <h3>{contact.platform}</h3>
              <span>{contact.display_text}</span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};

export default Contact;