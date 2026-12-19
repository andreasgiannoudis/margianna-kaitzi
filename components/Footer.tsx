'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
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
            <span className="footer-eyebrow">Ξεκινήστε στον δικό σας ρυθμό</span>
            <h2 className="footer-cta-heading">
              Ένας ήσυχος, αφιερωμένος χώρος για διαύγεια και φροντίδα.
            </h2>
          </div>

          <button
            type="button"
            onClick={onBookClick}
            className="btn-primary footer-cta-btn"
          >
            <span>Κλείστε Συνεδρία</span>
            <ArrowUpRight size={16} strokeWidth={1.75} />
          </button>
        </div>

        {/* Main Footer Columns */}
        <div className="footer-grid">
          {/* Brand & Confidentiality Note */}
          <div className="footer-brand-col footer-stagger">
            <Link href="/" className="footer-logo">
              Δρ. Μαρία-Ιωάννα Καϊτζή
            </Link>
            <p className="footer-bio">
              Κλινική Ψυχολόγος που προσφέρει ουσιαστική, επιστημονικά
              τεκμηριωμένη διαδικτυακή ψυχοθεραπεία σε ένα ήρεμο και απόλυτα
              εχέμυθο περιβάλλον.
            </p>
            <div className="footer-privacy-pill">
              <Lock size={13} />
              <span>Συμμόρφωση με τον GDPR &amp; κρυπτογραφημένη φροντίδα</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="footer-col footer-stagger">
            <h3 className="footer-col__title">Ιατρείο</h3>
            <ul className="footer-links">
              <li>
                <Link href="/#about" className="footer-link">
                  Σχετικά
                </Link>
              </li>
              <li>
                <Link href="/#services" className="footer-link">
                  Υπηρεσίες
                </Link>
              </li>
              <li>
                <Link href="/#support-areas" className="footer-link">
                  Τομείς Εστίασης
                </Link>
              </li>
              <li>
                <Link href="/#process" className="footer-link">
                  Πώς Λειτουργεί
                </Link>
              </li>
            </ul>
          </div>

          {/* Client Info & Booking */}
          <div className="footer-col footer-stagger">
            <h3 className="footer-col__title">Συνεδρίες</h3>
            <ul className="footer-links">
              <li>
                <button
                  type="button"
                  onClick={onBookClick}
                  className="footer-link footer-link--btn"
                >
                  Προγραμματισμός Συνεδρίας
                </button>
              </li>
              <li>
                <Link href="/#process" className="footer-link">
                  Εχέμυθη Λήψη Ιστορικού
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="footer-link">
                  Απόρρητο &amp; Πρότυπα
                </Link>
              </li>
            </ul>
          </div>

          {/* Urgent Support Note */}
          <div className="footer-col footer-support-col footer-stagger">
            <h3 className="footer-col__title">Επείγουσα Υποστήριξη</h3>
            <p className="footer-support-text">
              Η διαδικτυακή ψυχοθεραπεία δεν αποτελεί υπηρεσία έκτακτης ανάγκης.
              Εάν εσείς ή κάποιο οικείο σας πρόσωπο βρίσκεστε σε άμεση ψυχική
              δυσκολία, επικοινωνήστε με τις τοπικές υπηρεσίες έκτακτης ανάγκης
              ή μια γραμμή ψυχολογικής βοήθειας στην περιοχή σας.
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom footer-stagger">
          <div className="footer-bottom__left">
            <p className="footer-copyright">
              © {currentYear} Δρ. Μαρία-Ιωάννα Καϊτζή. All rights reserved.
            </p>
            <span className="footer-divider" aria-hidden="true">
              ·
            </span>
            <p className="footer-credit">
              By{' '}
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
            aria-label="Επιστροφή στην κορυφή"
          >
            <span>Επιστροφή στην κορυφή</span>
            <span className="footer-back-to-top__icon" aria-hidden="true">
              <ArrowUp size={14} />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}