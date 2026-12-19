'use client';

import React, { createContext, useContext, useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BookingModal from '@/components/BookingModal';

const BookingContext = createContext<() => void>(() => {});

export function useBooking() {
  return useContext(BookingContext);
}

interface SiteShellProps {
  children: React.ReactNode;
}

export default function SiteShell({ children }: SiteShellProps) {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const openBooking = () => setIsBookingOpen(true);

  return (
    <BookingContext.Provider value={openBooking}>
      <Header onBookClick={openBooking} />
      <main className="main-container">{children}</main>
      <Footer onBookClick={openBooking} />
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        calLink={process.env.NEXT_PUBLIC_CAL_LINK || 'username/therapy-session'}
      />
    </BookingContext.Provider>
  );
}