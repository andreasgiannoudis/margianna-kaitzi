'use client';

import React from 'react';
import { useBooking } from '@/components/SiteShell';
import Hero from '@/components/Hero';
import TrustBanner from '@/components/TrustBanner';
import Philosophy from '@/components/Philosophy';
import Services from '@/components/Services';
import AreasOfSupport from '@/components/AreasOfSupport';
import Process from '@/components/Process';

export default function Home() {
  const openBooking = useBooking();

  return (
    <>
      <Hero onBookClick={openBooking} />
      <TrustBanner />
      <Philosophy />
      <Services onBookClick={openBooking} />
      <AreasOfSupport onBookClick={openBooking} />
      <Process onBookClick={openBooking} />
    </>
  );
}