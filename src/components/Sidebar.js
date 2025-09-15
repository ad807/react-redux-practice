import React from 'react';

const Sidebar = () => {
  const menuItems = [
    { id: 'user-account', label: 'User Account', icon: 'fas fa-user' },
    { id: 'wallet', label: 'Wallet', icon: 'fas fa-wallet' },
    { id: 'cards-address', label: 'Cards & Address', icon: 'fas fa-credit-card' },
    { id: 'order-history', label: 'Order History', icon: 'fas fa-calendar-alt' },
    { id: 'track-order', label: 'Track Order', icon: 'fas fa-map-marker-alt', active: true },
    { id: 'wishlist', label: 'Wishlist', icon: 'fas fa-heart' },
    { id: 'signout', label: 'Signout', icon: 'fas fa-sign-out-alt' },
  ];

  return (
    <aside className="sidebar">
      <h2 className="sidebar-title">User Account</h2>
      <ul className="sidebar-menu">
        {menuItems.map((item) => (
          <li 
            key={item.id} 
            className={`sidebar-item ${item.active ? 'active' : ''}`}
          >
            <i className={`${item.icon} sidebar-icon`}></i>
            <span>{item.label}</span>
          </li>
        ))}
      </ul>
    </aside>
  );
};

export default Sidebar;
