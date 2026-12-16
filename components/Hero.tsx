'use client';

import React from 'react';
import Image from 'next/image';
import { ShieldCheck, ArrowUpRight } from 'lucide-react';

interface HeroProps {
  onBookClick: () => void;
}

export default function Hero({ onBookClick }: HeroProps) {
  return (
    <section className="hero-container">
      <div className="hero-grid">
        <div className="hero-content">
          <div className="hero-badge">
            <ShieldCheck size={15} className="text-accent" />
            <span>Διαδικτυακή Ψυχοθεραπεία &bull; Απόλυτη Εχεμύθεια</span>
          </div>

          <h1 className="hero-title">
            Ένας ασφαλής χώρος για να ακουστείτε, να κατανοήσετε και να προχωρήσετε.
          </h1>

          <p className="hero-description">
            Ατομική διαδικτυακή ψυχοθεραπεία με επιστημονική συνέπεια, σεβασμό στον δικό σας ρυθμό και ουσιαστική ανθρώπινη παρουσία.
          </p>

          <div className="hero-actions">
            <button onClick={onBookClick} className="btn-primary">
              <span>Κλείστε Συνεδρία</span>
              <ArrowUpRight size={16} />
            </button>
            <a href="#about" className="btn-secondary">
              Η Προσέγγισή Μου
            </a>
          </div>
        </div>

        <div className="hero-portrait-wrapper">
          <div className="portrait-frame">
            <Image
              src="/portrait.jpeg"
              alt="Πορτρέτο Κλινικής Ψυχολόγου"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="portrait-image"
            />
            <div className="portrait-overlay-gradient"></div>
          </div>
          <div className="portrait-backdrop"></div>
          <div className="portrait-floating-badge">
            <span className="badge-title">Πιστοποιημένη Κλινική Ψυχολόγος</span>
            <span className="badge-sub">Ευρωπαϊκά &amp; Διεθνή Πρότυπα</span>
          </div>
        </div>
      </div>
    </section>
  );
}