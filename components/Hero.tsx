'use client';

import React from 'react';
import Image from 'next/image';
import { ShieldCheck, ArrowUpRight } from 'lucide-react';

interface HeroProps {
  onBookClick: () => void;
}

export default function Hero({ onBookClick }: HeroProps) {
  return (
    <section className="hero-section" aria-labelledby="hero-heading">
      <div className="hero-container">
        <div className="hero-grid">
          <div className="hero-content">
            <p className="hero-eyebrow">
              <ShieldCheck size={14} strokeWidth={1.75} aria-hidden="true" />
              <span>Διαδικτυακή ψυχοθεραπεία · Εχεμύθεια</span>
            </p>

            <h1 id="hero-heading" className="hero-title">
              Ένας ασφαλής χώρος για να ακουστείτε και να προχωρήσετε.
            </h1>

            <p className="hero-description">
              Ατομική διαδικτυακή ψυχοθεραπεία με επιστημονική συνέπεια, σεβασμό στον δικό σας
              ρυθμό και σταθερή ανθρώπινη παρουσία.
            </p>

            <div className="hero-actions">
              <button type="button" onClick={onBookClick} className="hero-cta-primary">
                <span>Κλείστε συνεδρία</span>
                <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
              </button>
              <a href="#about" className="hero-cta-secondary">
                Η προσέγγισή μου
              </a>
            </div>

            <div className="hero-credentials" aria-label="Στοιχεία πρακτικής">
              <span>Κλινική Ψυχολόγος</span>
              <span className="hero-dot" aria-hidden="true">
                /
              </span>
              <span>Ευρωπαϊκά &amp; διεθνή πρότυπα</span>
            </div>
          </div>

          <div className="hero-portrait-col">
            <figure className="hero-portrait-figure">
              <div className="portrait-frame">
                <Image
                  src="/portrait.jpeg"
                  alt="Πορτρέτο Κλινικής Ψυχολόγου"
                  fill
                  priority
                  sizes="(max-width: 960px) 100vw, 40vw"
                  className="portrait-image"
                />
              </div>
              <figcaption className="portrait-caption">
                <span className="caption-role">Πιστοποιημένη Κλινική Ψυχολόγος</span>
                <span className="caption-meta">Ατομικές συνεδρίες online</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}