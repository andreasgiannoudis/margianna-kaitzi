'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';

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
          <Link href="/" className="nav-logo" onClick={handleNavClick}>
            Δρ. Μαρία-Ιωάννα Καϊτζή
          </Link>

          <div className="nav-links">
            <Link href="/" className="nav-link" onClick={handleNavClick}>
              Αρχική
            </Link>
            <Link href="/#about" className="nav-link" onClick={handleNavClick}>
              Σχετικά
            </Link>
            <Link href="/#services" className="nav-link" onClick={handleNavClick}>
              Υπηρεσίες
            </Link>
            <Link href="/#process" className="nav-link" onClick={handleNavClick}>
              Διαδικασία
            </Link>
            <Link href="/blog" className="nav-link" onClick={handleNavClick}>
              Blog
            </Link>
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
            <Link
              href="/"
              className="mobile-fullscreen-link"
              onClick={handleNavClick}
              tabIndex={isMobileMenuOpen ? 0 : -1}
            >
              Αρχική
            </Link>
            <Link
              href="/#about"
              className="mobile-fullscreen-link"
              onClick={handleNavClick}
              tabIndex={isMobileMenuOpen ? 0 : -1}
            >
              Σχετικά
            </Link>
            <Link
              href="/#services"
              className="mobile-fullscreen-link"
              onClick={handleNavClick}
              tabIndex={isMobileMenuOpen ? 0 : -1}
            >
              Υπηρεσίες
            </Link>
            <Link
              href="/#process"
              className="mobile-fullscreen-link"
              onClick={handleNavClick}
              tabIndex={isMobileMenuOpen ? 0 : -1}
            >
              Διαδικασία
            </Link>
            <Link
              href="/blog"
              className="mobile-fullscreen-link"
              onClick={handleNavClick}
              tabIndex={isMobileMenuOpen ? 0 : -1}
            >
              Blog
            </Link>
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