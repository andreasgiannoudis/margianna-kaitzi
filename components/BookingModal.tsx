'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Cal, { getCalApi } from '@calcom/embed-react';
import { ArrowLeft, ArrowRight, Lock, X } from 'lucide-react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  calLink: string;
  onBookingComplete?: (bookingData: unknown) => void;
}

type Step = 'details' | 'calendar';
type SessionPlatform = 'Doxy.me' | 'Microsoft Teams';

const FOCUS_AREAS = [
  'Άγχος & στρες',
  'Διάθεση & συναισθηματική εξάντληση',
  'Σχέσεις & όρια',
  'Μεταβάσεις ζωής & ταυτότητα',
  'Αυτοεκτίμηση & τραύμα',
  'Δεν είμαι σίγουρος/η — θέλω να το συζητήσουμε',
] as const;

type FocusArea = (typeof FOCUS_AREAS)[number];

export default function BookingModal({
  isOpen,
  onClose,
  calLink,
  onBookingComplete,
}: BookingModalProps) {
  const [step, setStep] = useState<Step>('details');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [platform, setPlatform] = useState<SessionPlatform>('Doxy.me');
  const [focusArea, setFocusArea] = useState<FocusArea>('Άγχος & στρες');
  const [formError, setFormError] = useState<string | null>(null);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const normalizedCalLink = useMemo(
    () =>
      calLink
        .replace(/^https?:\/\/(www\.)?cal\.com\//i, '')
        .replace(/^\/+/, '')
        .trim(),
    [calLink]
  );

  useEffect(() => {
    if (step !== 'calendar') return;

    let active = true;

    (async () => {
      const cal = await getCalApi();
      if (!active) return;

      cal('ui', {
        theme: 'light',
        styles: { branding: { brandColor: '#3E4E44' } },
        hideEventTypeDetails: false,
        layout: 'month_view',
      });

      const handleBookingSuccess = (event: { detail?: unknown }) => {
        setBookingConfirmed(true);
        onBookingComplete?.(event?.detail);
      };

      cal('on', {
        action: 'bookingSuccessful',
        callback: handleBookingSuccess,
      });
    })();

    return () => {
      active = false;
    };
  }, [step, onBookingComplete]);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const resetAndClose = () => {
    setBookingConfirmed(false);
    setFormError(null);
    setStep('details');
    onClose();
  };

  const handleContinueToSlots = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName || !trimmedEmail || !trimmedEmail.includes('@')) {
      setFormError('Συμπληρώστε ονοματεπώνυμο και έγκυρο email.');
      return;
    }

    setFormError(null);
    setStep('calendar');
  };

  return (
    <div
      className="booking-modal-overlay"
      onClick={resetAndClose}
      role="dialog"
      aria-modal="true"
      aria-label="Κράτηση συνεδρίας"
    >
      <div
        className="booking-modal-container"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="booking-modal-header">
          <div className="booking-modal-meta">
            <span className="booking-modal-eyebrow">
              {step === 'details' ? 'Στοιχεία επικοινωνίας' : 'Επιλογή ώρας'}
            </span>
            <div className="booking-modal-privacy">
              <Lock size={12} />
              <span>
                Μόνο βασικά στοιχεία εδώ· η κλινική λήψη ιστορικού ακολουθεί
                ιδιωτικά
              </span>
            </div>
          </div>

          <button
            type="button"
            className="booking-modal-close"
            onClick={resetAndClose}
            aria-label="Κλείσιμο παραθύρου κράτησης"
          >
            <X size={18} />
          </button>
        </div>

        <div className="booking-modal-content">
          {step === 'details' ? (
            <form
              className="booking-intake-form"
              onSubmit={handleContinueToSlots}
              noValidate
            >
              <div className="booking-field">
                <label htmlFor="booking-name">Ονοματεπώνυμο</label>
                <input
                  id="booking-name"
                  type="text"
                  autoComplete="name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="π.χ. Ελένη Παπαδοπούλου"
                />
              </div>

              <div className="booking-field">
                <label htmlFor="booking-email">Email επιβεβαίωσης</label>
                <input
                  id="booking-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                />
              </div>

              <fieldset className="booking-field">
                <legend>Τι σας φέρνει στη θεραπεία αυτή την περίοδο;</legend>
                <div
                  className="booking-focus-options"
                  role="radiogroup"
                  aria-label="Θέμα συνεδρίας"
                >
                  {FOCUS_AREAS.map((area) => (
                    <button
                      key={area}
                      type="button"
                      role="radio"
                      aria-checked={focusArea === area}
                      className={`booking-focus-btn ${
                        focusArea === area ? 'is-active' : ''
                      }`}
                      onClick={() => setFocusArea(area)}
                    >
                      {area}
                    </button>
                  ))}
                </div>
                <span className="booking-field-hint">
                  Ενδεικτικός προσανατολισμός — δεν απαιτείται αναλυτικό ιστορικό.
                </span>
              </fieldset>

              <fieldset className="booking-field">
                <legend>Προτιμώμενη πλατφόρμα συνεδρίας</legend>
                <div className="booking-platform-options">
                  {(['Doxy.me', 'Microsoft Teams'] as const).map((option) => (
                    <button
                      key={option}
                      type="button"
                      className={`booking-platform-btn ${
                        platform === option ? 'is-active' : ''
                      }`}
                      onClick={() => setPlatform(option)}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </fieldset>

              {formError && <p className="booking-form-error">{formError}</p>}

              <div className="booking-intake-actions">
                <div className="booking-step-footer">
                  <div
                    className="booking-stepper"
                    role="progressbar"
                    aria-label="Πρόοδος κράτησης"
                    aria-valuemin={1}
                    aria-valuemax={2}
                    aria-valuenow={1}
                  >
                    <span className="booking-stepper__segment is-complete" />
                    <span className="booking-stepper__segment" />
                  </div>
                  <span className="booking-step-footer__label">
                    1 / 2 · Επόμενο: Επιλογή ώρας
                  </span>
                </div>

                <button type="submit" className="booking-next-btn">
                  <span>Συνέχεια σε διαθέσιμες ώρες</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </form>
          ) : !normalizedCalLink ? (
            <div className="booking-cal-fallback">
              <p>Δεν έχει οριστεί έγκυρος σύνδεσμος ημερολογίου Cal.com.</p>
              <button type="button" onClick={() => setStep('details')}>
                Επιστροφή στα στοιχεία
              </button>
            </div>
          ) : (
            <div className="booking-calendar-wrap">
              <div className="booking-calendar-toolbar">
                <button
                  type="button"
                  className="booking-back-btn"
                  onClick={() => setStep('details')}
                >
                  <ArrowLeft size={14} />
                  <span>
                    Αλλαγή στοιχείων ({platform} · {focusArea})
                  </span>
                </button>

                <div className="booking-step-footer">
                  <div
                    className="booking-stepper"
                    role="progressbar"
                    aria-label="Πρόοδος κράτησης"
                    aria-valuemin={1}
                    aria-valuemax={2}
                    aria-valuenow={2}
                  >
                    <span className="booking-stepper__segment is-complete" />
                    <span className="booking-stepper__segment is-complete" />
                  </div>
                  <span className="booking-step-footer__label">2 / 2</span>
                </div>
              </div>

              <Cal
                calLink={normalizedCalLink}
                style={{ width: '100%', height: '100%' }}
                config={{
                  layout: 'month_view',
                  theme: 'light',
                  name: fullName.trim(),
                  email: email.trim(),
                  notes: `Preferred platform: ${platform} | Focus: ${focusArea}`,
                }}
              />
            </div>
          )}
        </div>

        {bookingConfirmed && (
          <div className="booking-modal-footer-notice">
            <span>
              Η συνεδρία καταχωρήθηκε — ελέγξτε το email σας για επιβεβαίωση και
              τον σύνδεσμο ({platform}).
            </span>
          </div>
        )}
      </div>
    </div>
  );
}