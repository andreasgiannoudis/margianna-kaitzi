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
    title: 'Επιλέξτε την Ώρα σας',
    description:
      'Επιλέξτε μια διαθέσιμη ημέρα και ώρα που εξυπηρετεί το πρόγραμμά σας μέσω του ημερολογίου κρατήσεων. Οι ζώνες ώρας προσαρμόζονται αυτόματα.',
    meta: '50 λεπτά · Αρχική ή τακτική συνεδρία',
  },
  {
    number: '02',
    title: 'Εχέμυθη Λήψη Ιστορικού',
    description:
      'Συμπληρώστε ένα σύντομο ερωτηματολόγιο πριν από τη συνεδρία, ώστε να μοιραστείτε τους στόχους σας και όσα θα θέλατε να εστιάσουμε.',
    meta: 'Ιδιωτική προετοιμασία · ~5 λεπτά',
  },
  {
    number: '03',
    title: 'Ξεκινήστε τη Συνεδρία σας',
    description:
      'Συνδεθείτε μέσω Doxy.me (απευθείας από τον περιηγητή, χωρίς εγκατάσταση) ή Microsoft Teams με τον ιδιωτικό σύνδεσμο που θα λάβετε πριν τη συνεδρία.',
    meta: 'Doxy.me ή Microsoft Teams · Ιδιωτικός σύνδεσμος',
  },
];

// Calculates Orthodox Easter Sunday (Gregorian calendar) for a given year
function getOrthodoxEaster(year: number): Date {
  const a = year % 4;
  const b = year % 7;
  const c = year % 19;
  const d = (19 * c + 15) % 30;
  const e = (2 * a + 4 * b - d + 34) % 7;
  const month = Math.floor((d + e + 114) / 31); // 3 = March, 4 = April (Julian)
  const day = ((d + e + 114) % 31) + 1;

  // Convert Julian date to Gregorian (+13 days for 1900-2099)
  const easter = new Date(year, month - 1, day);
  easter.setDate(easter.getDate() + 13);
  return easter;
}

function toDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getGreekHolidays(year: number): Set<string> {
  const fixed = [
    `${year}-01-01`, // Πρωτοχρονιά
    `${year}-01-06`, // Θεοφάνια
    `${year}-03-25`, // 25η Μαρτίου
    `${year}-05-01`, // Εργατική Πρωτομαγιά
    `${year}-08-15`, // Κοίμηση της Θεοτόκου
    `${year}-10-28`, // 28η Οκτωβρίου
    `${year}-12-25`, // Χριστούγεννα
    `${year}-12-26`, // Σύναξη Θεοτόκου
  ];

  const easter = getOrthodoxEaster(year);
  const movableOffsets = [
    -48, // Καθαρά Δευτέρα
    -2, // Μεγάλη Παρασκευή
    1, // Δευτέρα του Πάσχα
    50, // Αγίου Πνεύματος
  ];

  const movable = movableOffsets.map((offset) => {
    const d = new Date(easter);
    d.setDate(d.getDate() + offset);
    return toDateKey(d);
  });

  return new Set([...fixed, ...movable]);
}

function getNextWorkingDayLabel(fromDate = new Date()): string {
  const candidate = new Date(fromDate);
  candidate.setHours(0, 0, 0, 0);

  // Start checking from tomorrow
  candidate.setDate(candidate.getDate() + 1);

  const holidayCache = new Map<number, Set<string>>();

  while (true) {
    const dayOfWeek = candidate.getDay();
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;

    const year = candidate.getFullYear();
    if (!holidayCache.has(year)) {
      holidayCache.set(year, getGreekHolidays(year));
    }
    const isHoliday = holidayCache.get(year)!.has(toDateKey(candidate));

    if (!isWeekend && !isHoliday) {
      break;
    }

    candidate.setDate(candidate.getDate() + 1);
  }

  const weekday = new Intl.DateTimeFormat('el-GR', {
    weekday: 'short',
  })
    .format(candidate)
    .replace('.', '');

  return weekday;
}

export default function Process({ onBookClick }: ProcessProps) {
  const [activeStep, setActiveStep] = useState<number>(0);
  const [selectedSlot, setSelectedSlot] = useState<string>('17:00');
  const [nextDayLabel, setNextDayLabel] = useState<string>('Δευ');
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setNextDayLabel(getNextWorkingDayLabel());
  }, []);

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
        <span className="preview-topbar-label">Ροή Συνεδρίας</span>
        <div className="preview-badge">
          <Lock size={12} />
          <span>Πύλη Θεραπευόμενου</span>
        </div>
      </div>

      {/* STEP 01 PREVIEW: Calendar Slot Selector */}
      {stepIndex === 0 && (
        <div className="preview-body">
          <div className="preview-header-row preview-animate">
            <div>
              <span className="preview-eyebrow">Βήμα 01 · Κράτηση</span>
              <h4 className="preview-title">Ατομική Ψυχοθεραπεία</h4>
            </div>
            <span className="preview-pill">
              <Clock size={13} /> 50 λεπτά
            </span>
          </div>

          <div className="preview-timezone preview-animate">
            <Globe size={14} />
            <span>Ευρώπη / Αθήνα (EET) · Αυτόματος εντοπισμός</span>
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
                <span>
                  {nextDayLabel} · {slot}
                </span>
              </button>
            ))}
          </div>

          <div className="preview-footer-bar preview-animate">
            <span className="preview-footer-note">
              Αλλαγή ώρας έως και 24 ώρες νωρίτερα
            </span>
            <button
              type="button"
              onClick={onBookClick}
              className="preview-inline-btn"
            >
              <span>Συνέχεια στις {selectedSlot}</span>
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
              <span className="preview-eyebrow">Βήμα 02 · Προετοιμασία</span>
              <h4 className="preview-title">Εχέμυθος Αναστοχασμός</h4>
            </div>
            <span className="preview-pill">
              <ShieldCheck size={13} /> GDPR
            </span>
          </div>

          <div className="preview-form-mock preview-animate">
            <div className="preview-field">
              <span className="preview-field__label">
                Τι σας φέρνει στην ψυχοθεραπεία αυτή τη στιγμή;
              </span>
              <div className="preview-field__box">
                «Διανύω μια πρόσφατη επαγγελματική μετάβαση και αναζητώ
                καθαρότερο πλαίσιο για να διαχειριστώ το καθημερινό άγχος...»
              </div>
            </div>

            <div className="preview-checklist">
              <div className="preview-check-item">
                <span className="preview-check-icon">
                  <Check size={12} />
                </span>
                <span>Καμία κοινοποίηση στοιχείων σε τρίτους</span>
              </div>
              <div className="preview-check-item">
                <span className="preview-check-icon">
                  <Check size={12} />
                </span>
                <span>Διαβάζεται ιδιωτικά πριν από τη συνεδρία μας</span>
              </div>
            </div>
          </div>

          <div className="preview-footer-bar preview-animate">
            <span className="preview-footer-note">
              Διαρκεί περίπου 5 λεπτά
            </span>
            <button
              type="button"
              onClick={onBookClick}
              className="preview-inline-btn"
            >
              <span>Κράτηση &amp; Φόρμα</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      )}

      {/* STEP 03 PREVIEW: Doxy.me / Microsoft Teams */}
      {stepIndex === 2 && (
        <div className="preview-body">
          <div className="preview-header-row preview-animate">
            <div>
              <span className="preview-eyebrow">Βήμα 03 · Ζωντανή Συνεδρία</span>
              <h4 className="preview-title">Doxy.me ή Microsoft Teams</h4>
            </div>
            <span className="preview-pill is-live">
              <span className="live-dot" /> Ιδιωτικός Σύνδεσμος
            </span>
          </div>

          <div className="preview-video-room preview-animate">
            <div className="preview-video-ring">
              <div className="preview-video-avatar">ΜΚ</div>
            </div>
            <p className="preview-video-name">Δρ. Μαρία-Ιωάννα Καϊτζή</p>
            <p className="preview-video-status">
              Σύνδεση μέσω Doxy.me (χωρίς λήψη) ή Microsoft Teams κατόπιν
              επιλογής
            </p>

            <div className="preview-video-controls">
              <span className="control-pill">
                <Mic size={14} /> Μικρόφωνο
              </span>
              <span className="control-pill">
                <Video size={14} /> Κάμερα HD
              </span>
            </div>
          </div>

          <div className="preview-footer-bar preview-animate">
            <span className="preview-footer-note">
              Ο σύνδεσμος αποστέλλεται μετά την επιβεβαίωση
            </span>
            <button
              type="button"
              onClick={onBookClick}
              className="preview-inline-btn"
            >
              <span>Προγραμματισμός Πρώτης Συνεδρίας</span>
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
          <span className="process-subtitle">Η Διαδρομή του Θεραπευόμενου</span>
          <h2 className="process-heading">Πώς ξεκινάμε μαζί</h2>
          <p className="process-subtext">
            Μια απλή, διαφανής διαδικασία από την επιλογή ώρας έως τη σύνδεση
            σε Doxy.me ή Microsoft Teams.
          </p>
        </div>

        {/* Interactive Split Showcase */}
        <div className="process-showcase">
          {/* Left Column: Step Selector */}
          <div
            className="process-steps"
            role="tablist"
            aria-label="Βήματα διαδικασίας συνεδρίας"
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
            Προγραμματίστε την πρώτη σας συνεδρία
          </button>
        </div>
      </div>
    </section>
  );
}