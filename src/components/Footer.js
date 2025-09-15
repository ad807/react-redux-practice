import React from 'react';

const Footer = () => {
  const footerSections = [
    {
      title: 'ABOUT',
      links: [
        'Our Story',
        'Customer Reviews',
        'Quality & Certification'
      ]
    },
    {
      title: 'CUSTOMER SERVICE',
      links: [
        'FAQs',
        'Jewellery Financing',
        'Promo Codes & Offers',
        'Refer A Friend'
      ]
    },
    {
      title: 'CONTACT US',
      links: [
        '+91 8928610682',
        'enquires@kynajewellery.com',
        'Book Virtual Appointment'
      ]
    },
    {
      title: 'ORDER',
      links: [
        'Track Your Order'
      ]
    },
    {
      title: 'EDUCATION',
      links: []
    },
    {
      title: 'POLICIES',
      links: []
    }
  ];

  return (
    <footer className="footer">
      <div className="footer-content">
        {footerSections.map((section, index) => (
          <div key={index} className="footer-section">
            <h3>{section.title}</h3>
            <ul className="footer-links">
              {section.links.map((link, linkIndex) => (
                <li key={linkIndex}>
                  <a href="#">{link}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="footer-bottom">
        <p>&copy; 2024 KYNA. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
