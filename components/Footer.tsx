'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ArrowUp, ArrowUpRight, Lock } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface FooterProps {
  onBookClick: () => void;
}

export default function Footer({ onBookClick }: FooterProps) {
  const footerRef = useRef<HTMLElement>(null);
  const [currentYear, setCurrentYear] = useState<number>(2026);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion || !footerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.footer-stagger', {
        y: 16,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 90%',
          once: true,
        },
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const scrollToTop = () => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <footer ref={footerRef} id="privacy" className="footer-wrapper">
      <div className="footer-container">
        {/* Top Editorial CTA Band */}
        <div className="footer-cta-band footer-stagger">
          <div className="footer-cta-copy">
            <span className="footer-eyebrow">Begin At Your Pace</span>
            <h2 className="footer-cta-heading">
              A quiet, dedicated space for clarity and care.
            </h2>
          </div>

          <button
            type="button"
            onClick={onBookClick}
            className="btn-primary footer-cta-btn"
          >
            <span>Book Consultation</span>
            <ArrowUpRight size={16} strokeWidth={1.75} />
          </button>
        </div>

        {/* Main Footer Columns */}
        <div className="footer-grid">
          {/* Brand & Confidentiality Note */}
          <div className="footer-brand-col footer-stagger">
            <a href="#" className="footer-logo">
              Dr. Maria-Ioanna Kaitzi
            </a>
            <p className="footer-bio">
              Clinical Psychologist offering thoughtful, evidence-based online
              psychotherapy in a calm and confidential setting.
            </p>
            <div className="footer-privacy-pill">
              <Lock size={13} />
              <span>GDPR-aligned &amp; encrypted client care</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="footer-col footer-stagger">
            <h3 className="footer-col__title">Practice</h3>
            <ul className="footer-links">
              <li>
                <a href="#about" className="footer-link">
                  About
                </a>
              </li>
              <li>
                <a href="#services" className="footer-link">
                  Services
                </a>
              </li>
              <li>
                <a href="#support-areas" className="footer-link">
                  Areas of Focus
                </a>
              </li>
              <li>
                <a href="#process" className="footer-link">
                  How It Works
                </a>
              </li>
            </ul>
          </div>

          {/* Client Info & Booking */}
          <div className="footer-col footer-stagger">
            <h3 className="footer-col__title">Sessions</h3>
            <ul className="footer-links">
              <li>
                <button
                  type="button"
                  onClick={onBookClick}
                  className="footer-link footer-link--btn"
                >
                  Schedule Consultation
                </button>
              </li>
              <li>
                <a href="#process" className="footer-link">
                  Confidential Intake
                </a>
              </li>
              <li>
                <a href="#privacy" className="footer-link">
                  Privacy &amp; Standards
                </a>
              </li>
            </ul>
          </div>

          {/* Urgent Support Note */}
          <div className="footer-col footer-support-col footer-stagger">
            <h3 className="footer-col__title">Urgent Support</h3>
            <p className="footer-support-text">
              Online psychotherapy is not an emergency service. If you or
              someone you know is in immediate distress, please contact local
              emergency services or a crisis helpline in your area.
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom footer-stagger">
          <div className="footer-bottom__left">
            <p className="footer-copyright">
              © {currentYear} Dr. Maria-Ioanna Kaitzi. All rights reserved.
            </p>
            <span className="footer-divider" aria-hidden="true">
              ·
            </span>
            <p className="footer-credit">
              Developed by{' '}
              <a
                href="https://andreasdigitalsolutions.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-credit__link"
              >
                Andreas Digital Solutions
              </a>
            </p>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="footer-back-to-top"
            aria-label="Back to top"
          >
            <span>Back to top</span>
            <span className="footer-back-to-top__icon" aria-hidden="true">
              <ArrowUp size={14} />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}