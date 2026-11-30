'use client';

import React, { useState } from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import TrustBanner from '@/components/TrustBanner';
import Philosophy from '@/components/Philosophy';
import Services from '@/components/Services';
import AreasOfSupport from '@/components/AreasOfSupport';
import Process from '@/components/Process';
import BookingModal from '@/components/BookingModal';
import Footer from '@/components/Footer';

export default function Home() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  return (
    <main className="main-container">
      {/* Navigation Header */}
      <Header onBookClick={() => setIsBookingOpen(true)} />

      {/* Hero Section with Portrait */}
      <Hero onBookClick={() => setIsBookingOpen(true)} />

      {/* Luxury Trust & Ethics Banner */}
      <TrustBanner />

      {/* Clinical Philosophy & Approach */}
      <Philosophy />

      {/* Services & Specializations */}
      <Services onBookClick={() => setIsBookingOpen(true)} />

      {/* Areas of Support */}
      <AreasOfSupport onBookClick={() => setIsBookingOpen(true)} />

      {/* Client Journey / Process */}
      <Process onBookClick={() => setIsBookingOpen(true)} />

      {/* Footer */}
      <Footer onBookClick={() => setIsBookingOpen(true)} />

      {/* Booking Modal */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        calLink={process.env.NEXT_PUBLIC_CAL_LINK || 'username/therapy-session'}
      />
    </main>
  );
}