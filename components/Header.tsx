'use client';

import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  onBookClick: () => void;
}

export default function Header({ onBookClick }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleNavClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="nav-wrapper">
      <nav className="nav-header">
        <div className="nav-logo">Dr. Maria-Ioanna Kaitzi</div>

        {/* Desktop Navigation Links */}
        <div className="nav-links">
          <a href="#about" className="nav-link">About</a>
          <a href="#services" className="nav-link">Services</a>
          <a href="#privacy" className="nav-link">Confidentiality</a>
          <button onClick={onBookClick} className="btn-primary-small">
            Book Consultation
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <button 
          className="mobile-menu-toggle"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle mobile menu"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Dropdown Menu */}
      {isMobileMenuOpen && (
        <div className="mobile-dropdown">
          <a href="#about" className="mobile-nav-link" onClick={handleNavClick}>About</a>
          <a href="#services" className="mobile-nav-link" onClick={handleNavClick}>Services</a>
          <a href="#privacy" className="mobile-nav-link" onClick={handleNavClick}>Confidentiality</a>
          <button 
            onClick={() => { setIsMobileMenuOpen(false); onBookClick(); }} 
            className="btn-primary-small mobile-btn"
          >
            Book Consultation
          </button>
        </div>
      )}
    </header>
  );
}