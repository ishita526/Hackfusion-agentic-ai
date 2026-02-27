import { useState } from "react";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";

// Icons
const icons = {
  dashboard: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="7" height="7"></rect>
      <rect x="14" y="3" width="7" height="7"></rect>
      <rect x="14" y="14" width="7" height="7"></rect>
      <rect x="3" y="14" width="7" height="7"></rect>
    </svg>
  ),
  sales: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/>
      <rect x="9" y="3" width="6" height="4" rx="1"/>
      <path d="M9 12h6M9 16h4"/>
    </svg>
  ),
  purchase: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
    </svg>
  ),
  alerts: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
      <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
    </svg>
  ),
  customers: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
      <circle cx="9" cy="7" r="4"/>
      <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
      <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
    </svg>
  ),
  inventory: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M20 7H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z"/>
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
    </svg>
  ),
  dropdown: (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polyline points="6 9 12 15 18 9"/>
    </svg>
  ),
  logout: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
      <polyline points="16 17 21 12 16 7"></polyline>
      <line x1="21" y1="12" x2="9" y2="12"></line>
    </svg>
  ),
};

// Dropdown Menu Component
const DropdownMenu = ({ items }) => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <div style={dropdownStyles.menu}>
      {items.map((item, index) => (
        <div
          key={index}
          style={hoveredIndex === index ? dropdownStyles.itemHover : dropdownStyles.item}
          onMouseEnter={() => setHoveredIndex(index)}
          onMouseLeave={() => setHoveredIndex(null)}
          onClick={item.onClick}
        >
          {item.icon && <span style={dropdownStyles.itemIcon}>{item.icon}</span>}
          <span>{item.label}</span>
          {item.badge && <span style={dropdownStyles.badge}>{item.badge}</span>}
        </div>
      ))}
    </div>
  );
};

// Nav Item with Dropdown
const NavItem = ({ icon, label, items, onClick, isActive }) => {
  const [showDropdown, setShowDropdown] = useState(false);

  return (
    <div 
      style={navStyles.navItemContainer}
      onMouseEnter={() => items && setShowDropdown(true)}
      onMouseLeave={() => items && setShowDropdown(false)}
    >
      <button 
        style={isActive ? {...navStyles.navItem, ...navStyles.navItemActive} : navStyles.navItem}
        onClick={() => {
          if (onClick) onClick();
          else if (!items) handleNav(label);
        }}
      >
        <span style={navStyles.navIcon}>{icon}</span>
        <span>{label}</span>
        {items && <span style={navStyles.dropdownIcon}>{icons.dropdown}</span>}
      </button>
      {items && showDropdown && <DropdownMenu items={items} />}
    </div>
  );
};

// Helper function for navigation
let globalOnNavigate = null;
const handleNav = (label) => {
  if (globalOnNavigate) {
    globalOnNavigate(label);
  }
};

export default function Navbar({ user, onNavigate, onLogout, activePage }) {
  globalOnNavigate = onNavigate;

  const handleLogout = async () => {
    try {
      await signOut(auth);
      if (onLogout) onLogout();
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  const navItems = [
    {
      icon: icons.dashboard,
      label: "Dashboard",
      onClick: () => onNavigate && onNavigate("Dashboard"),
    },
    {
      icon: icons.sales,
      label: "Sales",
      items: [
        { label: "Billing / New Sale", onClick: () => onNavigate && onNavigate("Billing") },
        { label: "Sales History" },
        { label: "Returns & Refunds" },
      ]
    },
    {
      icon: icons.purchase,
      label: "Purchase",
      items: [
        { label: "Reorder Items", onClick: () => onNavigate && onNavigate("Reorder Items") },
        { label: "Add New Entry" },
        { label: "Purchase Invoice" },
      ]
    },
    {
      icon: icons.alerts,
      label: "AI Alerts",
      onClick: () => onNavigate && onNavigate("AI Alerts"),
    },
    {
      icon: icons.customers,
      label: "Customers",
      items: [
        { label: "Customer History", onClick: () => onNavigate && onNavigate("Customer History") },
        { label: "Purchase History" },
        { label: "Refill Alerts (Pending)" },
      ]
    },
    {
      icon: icons.inventory,
      label: "Inventory",
      items: [
        { label: "Product Master", onClick: () => onNavigate && onNavigate("Product Master") },
        { label: "Stock Ledger", onClick: () => onNavigate && onNavigate("Stock Ledger") },
      ]
    },
  ];

  return (
    <nav style={navStyles.navbar}>
      <div style={navStyles.container}>
        {/* Brand */}
        <div style={navStyles.brand}>
          <div style={navStyles.logo}>M</div>
          <span style={navStyles.brandName}>MedFlow</span>
        </div>

        {/* Nav Items */}
        <div style={navStyles.navItems}>
          {navItems.map((item, index) => (
            <NavItem 
              key={index}
              icon={item.icon}
              label={item.label}
              items={item.items}
              onClick={item.onClick}
              isActive={activePage === item.label}
            />
          ))}
        </div>

        {/* User Section */}
        <div style={navStyles.userSection}>
          <div style={navStyles.userInfo}>
            <div style={navStyles.userAvatar}>
              {user?.email?.charAt(0).toUpperCase()}
            </div>
            <span style={navStyles.userName}>{user?.email?.split('@')[0]}</span>
          </div>
          <button style={navStyles.logoutBtn} onClick={handleLogout} title="Logout">
            {icons.logout}
          </button>
        </div>
      </div>
    </nav>
  );
}

// Styles
const navStyles = {
  navbar: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    height: '60px',
    background: 'linear-gradient(135deg, #1A237E 0%, #1976D2 100%)',
    boxShadow: '0 2px 10px rgba(0,0,0,0.15)',
    zIndex: 1000,
  },
  container: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: '100%',
    padding: '0 24px',
    maxWidth: '1400px',
    margin: '0 auto',
  },
  brand: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  logo: {
    width: '36px',
    height: '36px',
    borderRadius: '8px',
    background: '#fff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '18px',
    fontWeight: '800',
    color: '#1A237E',
  },
  brandName: {
    fontSize: '20px',
    fontWeight: '700',
    color: '#fff',
    letterSpacing: '-0.5px',
  },
  navItems: {
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
  },
  navItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    padding: '8px 14px',
    background: 'transparent',
    border: 'none',
    borderRadius: '6px',
    color: 'rgba(255,255,255,0.75)',
    fontSize: '14px',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'all 0.2s',
    fontFamily: 'inherit',
  },
  navItemActive: {
    background: 'rgba(255,255,255,0.15)',
    color: '#fff',
  },
  navIcon: {
    display: 'flex',
    alignItems: 'center',
  },
  dropdownIcon: {
    display: 'flex',
    alignItems: 'center',
    marginLeft: '2px',
  },
  navItemContainer: {
    position: 'relative',
  },
  userSection: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  userInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  userAvatar: {
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    background: 'rgba(255,255,255,0.2)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#fff',
    fontSize: '13px',
    fontWeight: '600',
  },
  userName: {
    color: '#fff',
    fontSize: '13px',
    fontWeight: '500',
  },
  logoutBtn: {
    padding: '8px',
    background: 'rgba(255,255,255,0.1)',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    color: '#fff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.2s',
  },
};

const dropdownStyles = {
  menu: {
    position: 'absolute',
    top: '100%',
    left: 0,
    minWidth: '200px',
    background: '#fff',
    borderRadius: '8px',
    boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
    padding: '6px 0',
    marginTop: '4px',
    zIndex: 1001,
  },
  item: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    padding: '10px 16px',
    fontSize: '13px',
    color: '#424242',
    cursor: 'pointer',
    transition: 'all 0.15s',
  },
  itemHover: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    padding: '10px 16px',
    fontSize: '13px',
    color: '#1976D2',
    background: '#E3F2FD',
    cursor: 'pointer',
  },
  itemIcon: {
    display: 'flex',
    alignItems: 'center',
    width: '16px',
    height: '16px',
  },
  badge: {
    marginLeft: 'auto',
    background: '#dc2626',
    color: '#fff',
    fontSize: '10px',
    fontWeight: '600',
    padding: '2px 6px',
    borderRadius: '10px',
  },
};
