'use client';

import React from 'react';

export default function TrustBanner() {
  return (
    <section className="trust-banner">
      <div className="trust-banner-container">
        <div className="trust-item">
          <span className="trust-num">01</span>
          <div>
            <h4 className="trust-title">Uncompromising Privacy</h4>
            <p className="trust-desc">Encrypted communications and GDPR-compliant record handling.</p>
          </div>
        </div>

        <div className="trust-item">
          <span className="trust-num">02</span>
          <div>
            <h4 className="trust-title">Flexible Cadence</h4>
            <p className="trust-desc">Sessions scheduled around your professional and personal life.</p>
          </div>
        </div>

        <div className="trust-item">
          <span className="trust-num">03</span>
          <div>
            <h4 className="trust-title">Bespoke Approach</h4>
            <p className="trust-desc">Every therapeutic container is designed around your exact needs.</p>
          </div>
        </div>
      </div>
    </section>
  );
}