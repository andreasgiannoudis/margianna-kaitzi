'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import gsap from 'gsap';

interface HeaderProps {
  onBookClick: () => void;
}

export default function Header({ onBookClick }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const headerRef = useRef<HTMLElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  const handleNavClick = () => {
    setIsMobileMenuOpen(false);
  };

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const ctx = gsap.context(() => {
      if (!prefersReducedMotion) {
        gsap.from('.nav-stagger', {
          y: -10,
          opacity: 0,
          duration: 0.75,
          stagger: 0.07,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      }

      const updateScrollProgress = () => {
        if (!progressBarRef.current) return;
        const scrollTop = window.scrollY;
        const docHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? Math.min(scrollTop / docHeight, 1) : 0;

        gsap.set(progressBarRef.current, { scaleX: progress });
      };

      updateScrollProgress();
      window.addEventListener('scroll', updateScrollProgress, { passive: true });
      window.addEventListener('resize', updateScrollProgress, { passive: true });

      return () => {
        window.removeEventListener('scroll', updateScrollProgress);
        window.removeEventListener('resize', updateScrollProgress);
      };
    }, headerRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen || !mobileMenuRef.current) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.mobile-stagger', {
        y: -8,
        opacity: 0,
        duration: 0.35,
        stagger: 0.05,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
    }, mobileMenuRef);

    return () => ctx.revert();
  }, [isMobileMenuOpen]);

  return (
    <header ref={headerRef} className="nav-wrapper">
      <nav className="nav-header" aria-label="Primary Navigation">
        <a href="#" className="nav-logo nav-stagger">
          Dr. Maria-Ioanna Kaitzi
        </a>

        <div className="nav-links">
          <a href="#about" className="nav-link nav-stagger">
            About
          </a>
          <a href="#services" className="nav-link nav-stagger">
            Services
          </a>
          <a href="#privacy" className="nav-link nav-stagger">
            Confidentiality
          </a>
          <button
            onClick={onBookClick}
            className="btn-primary-small nav-stagger"
          >
            Book Consultation
          </button>
        </div>

        <button
          className="mobile-menu-toggle nav-stagger"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle mobile menu"
          aria-expanded={isMobileMenuOpen}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      <div className="nav-progress-track" aria-hidden="true">
        <div ref={progressBarRef} className="nav-progress-fill" />
      </div>

      {isMobileMenuOpen && (
        <div ref={mobileMenuRef} className="mobile-dropdown">
          <a
            href="#about"
            className="mobile-nav-link mobile-stagger"
            onClick={handleNavClick}
          >
            About
          </a>
          <a
            href="#services"
            className="mobile-nav-link mobile-stagger"
            onClick={handleNavClick}
          >
            Services
          </a>
          <a
            href="#privacy"
            className="mobile-nav-link mobile-stagger"
            onClick={handleNavClick}
          >
            Confidentiality
          </a>
          <button
            onClick={() => {
              setIsMobileMenuOpen(false);
              onBookClick();
            }}
            className="btn-primary-small mobile-btn mobile-stagger"
          >
            Book Consultation
          </button>
        </div>
      )}
    </header>
  );
}