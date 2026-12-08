'use client';

import React, { useEffect, useState } from 'react';
import Cal, { getCalApi } from '@calcom/embed-react';
import { Lock, X } from 'lucide-react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  calLink: string; // e.g., "dr-name/initial-consultation"
  onBookingComplete?: (bookingData: unknown) => void;
}

export default function BookingModal({
  isOpen,
  onClose,
  calLink,
  onBookingComplete,
}: BookingModalProps) {
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  useEffect(() => {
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
  }, [onBookingComplete]);

  // Close on Escape key & lock background scroll while open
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

  const handleClose = () => {
    setBookingConfirmed(false);
    onClose();
  };

  return (
    <div
      className="booking-modal-overlay"
      onClick={handleClose}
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
            <span className="booking-modal-eyebrow">Ιδιωτικός Προγραμματισμός</span>
            <div className="booking-modal-privacy">
              <Lock size={12} />
              <span>Συμπληρώστε εδώ μόνο βασικά στοιχεία επικοινωνίας· η κλινική λήψη ιστορικού ακολουθεί με ασφάλεια</span>
            </div>
          </div>

          <button
            type="button"
            className="booking-modal-close"
            onClick={handleClose}
            aria-label="Κλείσιμο παραθύρου κράτησης"
          >
            <X size={18} />
          </button>
        </div>

        <div className="booking-modal-content">
          <Cal
            calLink={calLink}
            style={{ width: '100%', height: '100%' }}
            config={{
              layout: 'month_view',
              theme: 'light',
            }}
          />
        </div>

        {bookingConfirmed && (
          <div className="booking-modal-footer-notice">
            <span>Η συνεδρία καταχωρήθηκε — ελέγξτε το email σας για επιβεβαίωση και τα επόμενα βήματα.</span>
          </div>
        )}
      </div>
    </div>
  );
}