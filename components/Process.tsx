'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  Check,
  ChevronDown,
  Clock,
  Globe,
  Lock,
  Mic,
  ShieldCheck,
  Video,
} from 'lucide-react';
import gsap from 'gsap';

interface ProcessProps {
  onBookClick: () => void;
}

const steps = [
  {
    number: '01',
    title: 'Schedule Your Time',
    description:
      'Select an available time slot that fits your schedule via our secure calendar. Timezones convert automatically.',
    meta: '50 min · Initial or ongoing session',
  },
  {
    number: '02',
    title: 'Confidential Intake',
    description:
      'Complete a brief, encrypted intake form before your session to share your goals and what you wish to focus on.',
    meta: 'End-to-end encrypted · ~5 mins',
  },
  {
    number: '03',
    title: 'Begin Your Session',
    description:
      'Join your private, encrypted HD video room from the comfort of your chosen sanctuary with a single click.',
    meta: 'No downloads · Private browser link',
  },
];

export default function Process({ onBookClick }: ProcessProps) {
  const [activeStep, setActiveStep] = useState<number>(0);
  const [selectedSlot, setSelectedSlot] = useState<string>('17:00');
  const sectionRef = useRef<HTMLElement>(null);

  // Subtle GSAP crossfade + lift when switching steps
  useEffect(() => {
    if (!sectionRef.current) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.preview-animate',
        { opacity: 0, y: 8 },
        {
          opacity: 1,
          y: 0,
          duration: 0.4,
          stagger: 0.04,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [activeStep]);

  const handleStepSelect = (index: number) => {
    setActiveStep(index);
  };

  const renderPreview = (stepIndex: number) => (
    <div className="process-preview-card">
      {/* Top Window Bar */}
      <div className="preview-topbar">
        <div className="preview-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className="preview-badge">
          <Lock size={12} />
          <span>Encrypted Client Portal</span>
        </div>
      </div>

      {/* STEP 01 PREVIEW: Calendar Slot Selector */}
      {stepIndex === 0 && (
        <div className="preview-body">
          <div className="preview-header-row preview-animate">
            <div>
              <span className="preview-eyebrow">Step 01 · Booking</span>
              <h4 className="preview-title">Individual Psychotherapy</h4>
            </div>
            <span className="preview-pill">
              <Clock size={13} /> 50 min
            </span>
          </div>

          <div className="preview-timezone preview-animate">
            <Globe size={14} />
            <span>Europe / Athens (EET) · Auto-detected</span>
          </div>

          <div className="preview-slots-grid preview-animate">
            {['11:00', '14:30', '17:00', '18:30'].map((slot) => (
              <button
                key={slot}
                type="button"
                onClick={() => setSelectedSlot(slot)}
                className={`preview-slot ${
                  selectedSlot === slot ? 'is-selected' : ''
                }`}
              >
                <Calendar size={14} />
                <span>Thu · {slot}</span>
              </button>
            ))}
          </div>

          <div className="preview-footer-bar preview-animate">
            <span className="preview-footer-note">
              Free rescheduling up to 24h prior
            </span>
            <button
              type="button"
              onClick={onBookClick}
              className="preview-inline-btn"
            >
              <span>Continue with {selectedSlot}</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      )}

      {/* STEP 02 PREVIEW: Confidential Intake */}
      {stepIndex === 1 && (
        <div className="preview-body">
          <div className="preview-header-row preview-animate">
            <div>
              <span className="preview-eyebrow">Step 02 · Pre-Session</span>
              <h4 className="preview-title">Confidential Reflection</h4>
            </div>
            <span className="preview-pill">
              <ShieldCheck size={13} /> GDPR &amp; HIPAA
            </span>
          </div>

          <div className="preview-form-mock preview-animate">
            <div className="preview-field">
              <span className="preview-field__label">
                What brings you to therapy at this moment?
              </span>
              <div className="preview-field__box">
                “Navigating a recent career transition and looking for grounded
                tools to manage daily anxiety...”
              </div>
            </div>

            <div className="preview-checklist">
              <div className="preview-check-item">
                <span className="preview-check-icon">
                  <Check size={12} />
                </span>
                <span>Zero third-party analytics or tracking</span>
              </div>
              <div className="preview-check-item">
                <span className="preview-check-icon">
                  <Check size={12} />
                </span>
                <span>Reviewed privately prior to our session</span>
              </div>
            </div>
          </div>

          <div className="preview-footer-bar preview-animate">
            <span className="preview-footer-note">
              Takes less than 5 minutes
            </span>
            <button
              type="button"
              onClick={onBookClick}
              className="preview-inline-btn"
            >
              <span>Book &amp; Access Form</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      )}

      {/* STEP 03 PREVIEW: Private Video Sanctuary */}
      {stepIndex === 2 && (
        <div className="preview-body">
          <div className="preview-header-row preview-animate">
            <div>
              <span className="preview-eyebrow">Step 03 · Live Session</span>
              <h4 className="preview-title">Private Consultation Room</h4>
            </div>
            <span className="preview-pill is-live">
              <span className="live-dot" /> End-to-End Encrypted
            </span>
          </div>

          <div className="preview-video-room preview-animate">
            <div className="preview-video-ring">
              <div className="preview-video-avatar">MK</div>
            </div>
            <p className="preview-video-name">Dr. Maria-Ioanna Kaitzi</p>
            <p className="preview-video-status">
              Your private room is ready · HD Encrypted Stream
            </p>

            <div className="preview-video-controls">
              <span className="control-pill">
                <Mic size={14} /> Audio Ready
              </span>
              <span className="control-pill">
                <Video size={14} /> HD Video
              </span>
            </div>
          </div>

          <div className="preview-footer-bar preview-animate">
            <span className="preview-footer-note">
              Works directly in your browser
            </span>
            <button
              type="button"
              onClick={onBookClick}
              className="preview-inline-btn"
            >
              <span>Schedule First Session</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <section ref={sectionRef} id="process" className="process-section">
      <div className="process-container">
        {/* Section Header */}
        <div className="process-header">
          <span className="process-subtitle">The Client Journey</span>
          <h2 className="process-heading">How getting started works</h2>
          <p className="process-subtext">
            A seamless, transparent pathway designed to ensure your privacy and
            comfort from the very first click.
          </p>
        </div>

        {/* Interactive Split Showcase */}
        <div className="process-showcase">
          {/* Left Column: Step Selector */}
          <div
            className="process-steps"
            role="tablist"
            aria-label="Client journey steps"
          >
            {steps.map((step, index) => {
              const isActive = activeStep === index;

              return (
                <div
                  key={step.number}
                  className={`process-step-item ${isActive ? 'is-active' : ''}`}
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className="process-step-btn"
                    onClick={() => handleStepSelect(index)}
                    onMouseEnter={() => {
                      // Only trigger hover switch on desktop pointers
                      if (window.innerWidth >= 1024) {
                        handleStepSelect(index);
                      }
                    }}
                  >
                    <div className="process-step-btn__rail" aria-hidden="true">
                      <span className="process-step-btn__num">
                        {step.number}
                      </span>
                      {index < steps.length - 1 && (
                        <span className="process-step-btn__line" />
                      )}
                    </div>

                    <div className="process-step-btn__content">
                      <div className="process-step-btn__header">
                        <h3 className="process-step-btn__title">
                          {step.title}
                        </h3>
                        <ChevronDown
                          size={18}
                          className="process-step-btn__chevron"
                          aria-hidden="true"
                        />
                      </div>
                      <p className="process-step-btn__text">
                        {step.description}
                      </p>
                      <span className="process-step-btn__meta">
                        {step.meta}
                      </span>
                    </div>
                  </button>

                  {/* Mobile-only Inline Preview Drawer */}
                  {isActive && (
                    <div className="process-mobile-stage">
                      {renderPreview(index)}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Desktop-only Sticky Right Preview Stage */}
          <div className="process-stage process-desktop-stage">
            {renderPreview(activeStep)}
          </div>
        </div>

        {/* Bottom Primary CTA */}
        <div className="process-cta-wrapper">
          <button onClick={onBookClick} className="btn-primary">
            Schedule Your First Consultation
          </button>
        </div>
      </div>
    </section>
  );
}