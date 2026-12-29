import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand" onClick={closeMenu} id="nav-brand-link">
          <span className="brand-mark" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <circle cx="11" cy="11" r="6" stroke="#FFFFFF" strokeWidth="2.2" />
              <path
                d="M15.8 15.8L20.5 20.5"
                stroke="#FBBF24"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <span>
            Campus Lost &amp; Found
            <span className="brand-subtitle">Student Item Portal</span>
          </span>
        </Link>

        <button
          type="button"
          className="mobile-menu-btn"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
          id="mobile-menu-toggle"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {menuOpen ? (
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            )}
          </svg>
        </button>

        <nav className={`nav-links ${menuOpen ? 'open' : ''}`} aria-label="Primary navigation">
          <NavLink
            to="/"
            end
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            onClick={closeMenu}
            id="nav-dashboard-link"
          >
            Dashboard
          </NavLink>
          <NavLink
            to="/items"
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            onClick={closeMenu}
            id="nav-browse-link"
          >
            Browse Items
          </NavLink>
          <NavLink
            to="/report"
            className={({ isActive }) => `nav-link nav-link-cta ${isActive ? 'active' : ''}`}
            onClick={closeMenu}
            id="nav-report-link"
          >
            + Report Item
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
