'use client';

import React, { useEffect, useState } from 'react';

interface HeaderProps {
  onBookClick: () => void;
}

export default function Header({ onBookClick }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleNavClick = () => {
    setIsMobileMenuOpen(false);
  };

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isMobileMenuOpen]);

  return (
    <>
      <header className="nav-wrapper">
        <nav className="nav-header" aria-label="Κύρια πλοήγηση">
          <a href="#" className="nav-logo" onClick={handleNavClick}>
            Δρ. Μαρία-Ιωάννα Καϊτζή
          </a>

          <div className="nav-links">
            <a href="#about" className="nav-link">
              Σχετικά
            </a>
            <a href="#services" className="nav-link">
              Υπηρεσίες
            </a>
            <a href="#privacy" className="nav-link">
              Εχεμύθεια
            </a>
            <button
              type="button"
              onClick={onBookClick}
              className="btn-primary-small"
            >
              Κλείστε Συνεδρία
            </button>
          </div>

          <button
            type="button"
            className={`mobile-menu-toggle ${isMobileMenuOpen ? 'is-open' : ''}`}
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-label={isMobileMenuOpen ? 'Κλείσιμο μενού' : 'Άνοιγμα μενού'}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-fullscreen-menu"
          >
            <span className="hamburger-box" aria-hidden="true">
              <span className="hamburger-line" />
              <span className="hamburger-line" />
            </span>
          </button>
        </nav>
      </header>

      <div
        id="mobile-fullscreen-menu"
        className={`mobile-fullscreen-overlay ${isMobileMenuOpen ? 'is-open' : ''}`}
        aria-hidden={!isMobileMenuOpen}
      >
        <div className="mobile-fullscreen-inner">
          <div className="mobile-fullscreen-links">
            <a
              href="/#about"
              className="mobile-fullscreen-link"
              onClick={handleNavClick}
              tabIndex={isMobileMenuOpen ? 0 : -1}
            >
              Σχετικά
            </a>
            <a
              href="/#services"
              className="mobile-fullscreen-link"
              onClick={handleNavClick}
              tabIndex={isMobileMenuOpen ? 0 : -1}
            >
              Υπηρεσίες
            </a>
            <a
              href="/#privacy"
              className="mobile-fullscreen-link"
              onClick={handleNavClick}
              tabIndex={isMobileMenuOpen ? 0 : -1}
            >
              Εχεμύθεια
            </a>
          </div>

          <div className="mobile-fullscreen-footer">
            <button
              type="button"
              onClick={() => {
                setIsMobileMenuOpen(false);
                onBookClick();
              }}
              className="btn-primary-small mobile-fullscreen-cta"
              tabIndex={isMobileMenuOpen ? 0 : -1}
            >
              Κλείστε Συνεδρία
            </button>
            <span className="mobile-fullscreen-note">
              Διαδικτυακή Ψυχοθεραπεία &bull; Απόλυτη Εχεμύθεια
            </span>
          </div>
        </div>
      </div>
    </>
  );
}