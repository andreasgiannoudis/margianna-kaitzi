'use client';

import React from 'react';
import { Video, Calendar, Lock, ArrowUpRight } from 'lucide-react';

interface ServicesProps {
  onBookClick: () => void;
}

export default function Services({ onBookClick }: ServicesProps) {
  return (
    <section id="services" className="services-section">
      <div className="services-header-wrapper">
        <span className="services-subtitle">Clinical Specializations</span>
        <h2 className="services-heading">Tailored psychological support for your journey</h2>
      </div>

      <div className="services-grid">
        <div className="service-card">
          <div className="service-card__icon">
            <Video size={22} />
          </div>
          <h3 className="service-card__title">Online Psychotherapy</h3>
          <p className="service-card__text">
            Individual sessions tailored to navigate anxiety, life transitions, and emotional wellbeing through secure, HD video.
          </p>
          <button onClick={onBookClick} className="service-card__action">
            <span>Learn More</span>
            <ArrowUpRight size={16} />
          </button>
        </div>

        <div className="service-card">
          <div className="service-card__icon">
            <Calendar size={22} />
          </div>
          <h3 className="service-card__title">Flexible Scheduling</h3>
          <p className="service-card__text">
            Seamless calendar booking with automated timezone conversion, easy rescheduling, and automated reminders.
          </p>
          <button onClick={onBookClick} className="service-card__action">
            <span>Book Session</span>
            <ArrowUpRight size={16} />
          </button>
        </div>

        <div className="service-card">
          <div className="service-card__icon">
            <Lock size={22} />
          </div>
          <h3 className="service-card__title">Strict Confidentiality</h3>
          <p className="service-card__text">
            Complete privacy protection adhering to strict medical-grade data standards and secure encrypted storage.
          </p>
          <button onClick={onBookClick} className="service-card__action">
            <span>Our Standards</span>
            <ArrowUpRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}