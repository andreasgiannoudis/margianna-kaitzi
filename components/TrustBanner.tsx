'use client';

import React from 'react';

export default function TrustBanner() {
  return (
    <section className="trust-banner">
      <div className="trust-banner-container">
        <div className="trust-item">
          <span className="trust-num">01</span>
          <div>
            <h4 className="trust-title">Αδιαπραγμάτευτη Ιδιωτικότητα</h4>
            <p className="trust-desc">Κρυπτογραφημένη επικοινωνία και διαχείριση αρχείων σύμφωνα με τον GDPR.</p>
          </div>
        </div>

        <div className="trust-item">
          <span className="trust-num">02</span>
          <div>
            <h4 className="trust-title">Ευέλικτος Ρυθμός</h4>
            <p className="trust-desc">Συνεδρίες προγραμματισμένες με βάση την επαγγελματική και προσωπική σας καθημερινότητα.</p>
          </div>
        </div>

        <div className="trust-item">
          <span className="trust-num">03</span>
          <div>
            <h4 className="trust-title">Εξατομικευμένη Προσέγγιση</h4>
            <p className="trust-desc">Κάθε θεραπευτικό πλαίσιο διαμορφώνεται γύρω από τις δικές σας ακριβείς ανάγκες.</p>
          </div>
        </div>
      </div>
    </section>
  );
}