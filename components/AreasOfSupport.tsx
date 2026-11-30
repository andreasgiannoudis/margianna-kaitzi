'use client';

import React, { useState } from 'react';
import { ArrowUpRight, Plus } from 'lucide-react';

interface AreasOfSupportProps {
  onBookClick: () => void;
  imageSrc?: string;
}

const helpAreas = [
  {
    number: '01',
    title: 'Anxiety & Chronic Stress',
    description:
      'Navigating overwhelming worry, panic responses, physical tension, and daily burnout with proven cognitive and somatic techniques.',
  },
  {
    number: '02',
    title: 'Life Transitions & Adjustment',
    description:
      'Supporting you through career shifts, relocations, relationship changes, or major identity milestones.',
  },
  {
    number: '03',
    title: 'Depression & Low Mood',
    description:
      'Finding a compassionate, structured space to unpack emotional heaviness, fatigue, and a loss of motivation.',
  },
  {
    number: '04',
    title: 'Relationship & Interpersonal Dynamics',
    description:
      'Exploring communication patterns, boundary setting, attachment styles, and navigating relational conflict.',
  },
  {
    number: '05',
    title: 'Self-Esteem & Personal Growth',
    description:
      'Overcoming internal criticism, imposter syndrome, perfectionism, and cultivating a deeper sense of self-worth.',
  },
  {
    number: '06',
    title: 'Grief & Emotional Regulation',
    description:
      'Processing loss, emotional overwhelm, and learning effective strategies to ground your nervous system.',
  },
];

export default function AreasOfSupport({
  onBookClick,
  imageSrc = 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1000&q=85',
}: AreasOfSupportProps) {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  return (
    <section id="support-areas" className="support-section">
      <div className="support-layout">
        {/* Left Sticky Column: Heading + Editorial Image */}
        <div className="support-visual-col">
          <div className="support-header">
            <span className="support-subtitle">Areas of Focus</span>
            <h2 className="support-heading">
              What we can work through together
            </h2>
            <p className="support-subtext">
              Therapy is a collaborative process tailored to your unique lived
              experience. Here are the primary areas clients bring to our
              sessions.
            </p>
          </div>

          <figure className="support-image-frame">
            <img
              src={imageSrc}
              alt="Calm, sunlit minimalist therapy space with warm natural textures"
              className="support-image"
              loading="lazy"
            />
            <figcaption className="support-image-caption">
              Evidence-based, compassionate care at your own pace
            </figcaption>
          </figure>
        </div>

        {/* Right Column: Editorial Interactive List */}
        <div className="support-list-col">
          <div className="support-accordion" role="list">
            {helpAreas.map((area, index) => {
              const isOpen = activeIndex === index;

              return (
                <div
                  key={area.number}
                  role="listitem"
                  className={`support-item ${isOpen ? 'is-open' : ''}`}
                  onMouseEnter={() => setActiveIndex(index)}
                >
                  <button
                    type="button"
                    className="support-item__trigger"
                    onClick={() => setActiveIndex(isOpen ? -1 : index)}
                    aria-expanded={isOpen}
                  >
                    <span className="support-item__number">{area.number}</span>
                    <h3 className="support-item__title">{area.title}</h3>
                    <span className="support-item__icon" aria-hidden="true">
                      <Plus size={18} strokeWidth={1.6} />
                    </span>
                  </button>

                  <div className="support-item__body">
                    <div className="support-item__body-inner">
                      <p className="support-item__text">{area.description}</p>
                      <button
                        type="button"
                        onClick={onBookClick}
                        className="support-item__cta"
                      >
                        <span>Discuss in a session</span>
                        <ArrowUpRight size={15} strokeWidth={1.75} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}