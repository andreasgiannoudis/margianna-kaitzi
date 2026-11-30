'use client';

import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface AreasOfSupportProps {
  onBookClick: () => void;
}

const helpAreas = [
  {
    title: 'Anxiety & Chronic Stress',
    description: 'Navigating overwhelming worry, panic responses, physical tension, and daily burnout with proven cognitive techniques.',
  },
  {
    title: 'Life Transitions & Adjustment',
    description: 'Supporting you through career shifts, relocations, relationship changes, or major identity milestones.',
  },
  {
    title: 'Depression & Low Mood',
    description: 'Finding a compassionate, structured space to unpack emotional heaviness, fatigue, and a loss of motivation.',
  },
  {
    title: 'Relationship & Interpersonal Dynamics',
    description: 'Exploring communication patterns, boundary setting, attachment styles, and navigating relational conflict.',
  },
  {
    title: 'Self-Esteem & Personal Growth',
    description: 'Overcoming internal criticism, imposter syndrome, perfectionism, and cultivating a deeper sense of self-worth.',
  },
  {
    title: 'Grief & Emotional Regulation',
    description: 'Processing loss, emotional overwhelm, and learning effective strategies to ground your nervous system.',
  },
];

export default function AreasOfSupport({ onBookClick }: AreasOfSupportProps) {
  return (
    <section id="support-areas" className="support-section">
      <div className="support-header-wrapper">
        <span className="support-subtitle">Areas of Focus</span>
        <h2 className="support-heading">What we can work through together</h2>
        <p className="support-subtext">
          Therapy is a collaborative process tailored to your unique lived experience. Here are some of the primary areas clients bring to our sessions.
        </p>
      </div>

      <div className="support-grid">
        {helpAreas.map((area, index) => (
          <div key={index} className="support-card" onClick={onBookClick}>
            <div className="support-card-content">
              <h3 className="support-card__title">{area.title}</h3>
              <p className="support-card__text">{area.description}</p>
            </div>
            <div className="support-card__action-icon">
              <ArrowUpRight size={18} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}