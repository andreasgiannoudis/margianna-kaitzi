'use client';

import React, { useEffect } from 'react';
import Cal, { getCalApi } from '@calcom/embed-react';
import { X } from 'lucide-react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  calLink: string; // e.g., "dr-name/initial-consultation"
}

export default function BookingModal({ isOpen, onClose, calLink }: BookingModalProps) {
  useEffect(() => {
    (async () => {
      const cal = await getCalApi();
      cal('ui', {
        theme: 'light',
        styles: { branding: { brandColor: '#1C2421' } },
        hideEventTypeDetails: false,
        layout: 'month_view',
      });
    })();
  }, []);

  if (!isOpen) return null;

  return (
    <div className="booking-modal-overlay" onClick={onClose}>
      <div className="booking-modal-container" onClick={(e) => e.stopPropagation()}>
        <button className="booking-modal-close" onClick={onClose} aria-label="Close modal">
          <X size={20} />
        </button>
        <div className="booking-modal-content">
          <Cal calLink={calLink} style={{ width: '100%', height: '100%', overflow: 'scroll' }} />
        </div>
      </div>
    </div>
  );
}