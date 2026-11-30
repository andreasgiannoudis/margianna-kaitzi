'use client';

import React from 'react';
import { Sparkles, Compass, HeartHandshake } from 'lucide-react';

export default function Philosophy() {
  return (
    <section id="about" className="philosophy-section">
      <div className="philosophy-container">
        {/* Editorial Header & Quote */}
        <div className="philosophy-header">
          <span className="philosophy-subtitle">Clinical Philosophy</span>
          <h2 className="philosophy-heading">
            A sanctuary for self-discovery, grounded in evidence.
          </h2>
          <blockquote className="philosophy-quote">
            &ldquo;Psychotherapy is not about fixing what is broken, but about creating the quiet space required to understand your own story.&rdquo;
          </blockquote>
        </div>

        {/* Three Pillars Grid */}
        <div className="philosophy-pillars-grid">
          <div className="pillar-card">
            <div className="pillar-icon">
              <Compass size={20} />
            </div>
            <h3 className="pillar-title">Evidence-Based Practice</h3>
            <p className="pillar-text">
              Utilizing clinically proven modalities such as Cognitive Behavioral Therapy (CBT) and psychodynamic frameworks, tailored specifically to your cognitive patterns.
            </p>
          </div>

          <div className="pillar-card">
            <div className="pillar-icon">
              <HeartHandshake size={20} />
            </div>
            <h3 className="pillar-title">Collaborative Partnership</h3>
            <p className="pillar-text">
              Your lived experience guides our work. Sessions are structured as a safe, non-judgmental dialogue where your pace and autonomy are deeply respected.
            </p>
          </div>

          <div className="pillar-card">
            <div className="pillar-icon">
              <Sparkles size={20} />
            </div>
            <h3 className="pillar-title">Sustainable Growth</h3>
            <p className="pillar-text">
              Moving beyond symptom management to cultivate deep emotional resilience, authentic self-compassion, and lasting tools for life&apos;s transitions.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}