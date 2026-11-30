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
            <span>Private Clinical Practice &bull; Online & Confidential</span>
          </div>

          <h1 className="hero-title">
            Sanctuary for the mind, grounded in clinical precision.
          </h1>

          <p className="hero-description">
            Offering bespoke, evidence-based online psychotherapy in an atmosphere of absolute confidentiality, deep empathy, and calm introspection.
          </p>

          <div className="hero-actions">
            <button onClick={onBookClick} className="btn-primary">
              <span>Request Consultation</span>
              <ArrowUpRight size={16} />
            </button>
            <a href="#about" className="btn-secondary">
              Explore Philosophy
            </a>
          </div>
        </div>

        <div className="hero-portrait-wrapper">
          <div className="portrait-frame">
            <Image
              src="/portrait.jpg"
              alt="Clinical Psychologist Portrait"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="portrait-image"
            />
            <div className="portrait-overlay-gradient"></div>
          </div>
          <div className="portrait-backdrop"></div>
          <div className="portrait-floating-badge">
            <span className="badge-title">Licensed & Registered</span>
            <span className="badge-sub">EU & International Standards</span>
          </div>
        </div>
      </div>
    </section>
  );
}