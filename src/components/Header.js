import React from 'react';

const Header = () => {
  return (
    <header className="header">
      {/* Top Banner */}
      <div className="top-banner">
        <div className="container">
          Use promo code FIRST10 to avail 10% discount on your first order.
        </div>
      </div>

      {/* Main Header */}
      <div className="main-header">
        <div className="container">
          <div className="header-content">
            <div className="header-left">
              <span>+91 8928610682</span>
              <a href="#" className="text-white" style={{ textDecoration: 'none' }}>
                Book Virtual Appointment
              </a>
            </div>
            
            <div className="header-center">
              <a href="#" className="logo">KYNA</a>
            </div>
            
            <div className="header-right">
              <i className="fas fa-search header-icon"></i>
              <i className="fas fa-user header-icon"></i>
              <i className="fas fa-heart header-icon"></i>
              <i className="fas fa-shopping-cart header-icon"></i>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="navigation">
        <div className="container">
          <ul className="nav-list">
            <li className="nav-item">RINGS</li>
            <li className="nav-item">EARRINGS</li>
            <li className="nav-item">PENDANTS</li>
            <li className="nav-item">JEWELRY</li>
            <li className="nav-item">ENGRAVING</li>
            <li className="nav-item">DESIGN YOUR OWN</li>
            <li className="nav-item">GIFTING</li>
            <li className="nav-item">ABOUT</li>
          </ul>
        </div>
      </nav>
    </header>
  );
};

export default Header;
