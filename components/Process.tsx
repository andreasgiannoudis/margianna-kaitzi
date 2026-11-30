'use client';

import React from 'react';
import { Calendar, ShieldCheck, Video } from 'lucide-react';

interface ProcessProps {
  onBookClick: () => void;
}

const steps = [
  {
    number: '01',
    icon: <Calendar size={20} />,
    title: 'Schedule Your Time',
    description: 'Select an available time slot that fits your schedule via our secure calendar. Timezones convert automatically.',
  },
  {
    number: '02',
    icon: <ShieldCheck size={20} />,
    title: 'Confidential Intake',
    description: 'Complete a brief, encrypted intake form before your session to share your goals and what you wish to focus on.',
  },
  {
    number: '03',
    icon: <Video size={20} />,
    title: 'Begin Your Session',
    description: 'Join your private, encrypted HD video room from the comfort of your chosen sanctuary with a single click.',
  },
];

export default function Process({ onBookClick }: ProcessProps) {
  return (
    <section id="process" className="process-section">
      <div className="process-container">
        {/* Section Header */}
        <div className="process-header">
          <span className="process-subtitle">The Client Journey</span>
          <h2 className="process-heading">How getting started works</h2>
          <p className="process-subtext">
            A seamless, transparent pathway designed to ensure your privacy and comfort from the very first click.
          </p>
        </div>

        {/* 3-Step Process Grid */}
        <div className="process-grid">
          {steps.map((step, index) => (
            <div key={index} className="process-card">
              <div className="process-card__top">
                <span className="process-card__number">{step.number}</span>
                <div className="process-card__icon">{step.icon}</div>
              </div>
              <h3 className="process-card__title">{step.title}</h3>
              <p className="process-card__text">{step.description}</p>
            </div>
          ))}
        </div>

        {/* Action Prompt */}
        <div className="process-cta-wrapper">
          <button onClick={onBookClick} className="btn-primary">
            Schedule Your First Consultation
          </button>
        </div>
      </div>
    </section>
  );
}