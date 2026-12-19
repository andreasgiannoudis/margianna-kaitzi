'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

interface ServicesProps {
  onBookClick: () => void;
}

const PsychotherapyIllustration = () => (
  <svg
    viewBox="0 0 120 96"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="service-card__svg"
    aria-hidden="true"
  >
    {/* Subtle organic card curve */}
    <path
      d="M15 80C32 45 78 38 106 68"
      stroke="currentColor"
      strokeOpacity="0.06"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    {/* Laptop Screen */}
    <rect
      x="26"
      y="24"
      width="68"
      height="46"
      rx="5"
      fill="var(--color-bg-secondary, #F4F1EA)"
      stroke="currentColor"
      strokeWidth="1.75"
    />
    {/* Inner Screen */}
    <rect
      x="32"
      y="30"
      width="56"
      height="34"
      rx="2"
      fill="var(--color-bg-primary, #FFFFFF)"
    />
    {/* Laptop Base */}
    <path
      d="M18 70H102V73C102 75.2091 100.209 77 98 77H22C19.7909 77 18 75.2091 18 73V70Z"
      fill="var(--color-bg-secondary, #F4F1EA)"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinejoin="round"
    />
    {/* Editorial Portrait / Face */}
    <path
      d="M44 43C44 31.5 51 24 60 24C69 24 76 31.5 76 43C76 54.5 69 62 60 62C51 62 44 54.5 44 43Z"
      fill="var(--color-bg-secondary, #F4F1EA)"
      stroke="currentColor"
      strokeWidth="1.75"
    />
    {/* Minimalist Facial Line Art */}
    <path
      d="M60 31V48H56.5"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Closed serene eyes */}
    <path
      d="M50 38.5C51.5 37.2 54.5 37.2 56 38.5"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <path
      d="M64 38.5C65.5 37.2 68.5 37.2 70 38.5"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    {/* Subtle smile */}
    <path
      d="M56.5 53.5C58.5 55 61.5 55 63.5 53.5"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
  </svg>
);

const SchedulingIllustration = () => (
  <svg
    viewBox="0 0 120 96"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="service-card__svg"
    aria-hidden="true"
  >
    {/* Back Calendar Page */}
    <path
      d="M36 26H82L91 69H31L36 26Z"
      fill="var(--color-bg-secondary, #F4F1EA)"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinejoin="round"
    />
    {/* Front Calendar Page */}
    <path
      d="M38 24H82L87 64H34L38 24Z"
      fill="var(--color-bg-primary, #FFFFFF)"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinejoin="round"
    />
    {/* Calendar Binding Rings */}
    <path
      d="M46 27C46 21 50 18 52 24"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
    />
    <path
      d="M59 27C59 21 63 18 65 24"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
    />
    <path
      d="M72 27C72 21 76 18 78 24"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
    />
    {/* Minimal Date Grid Blocks */}
    <rect x="46" y="36" width="6" height="5" rx="1" fill="var(--color-bg-secondary, #F4F1EA)" />
    <rect x="57" y="36" width="6" height="5" rx="1" fill="var(--color-bg-secondary, #F4F1EA)" />
    <rect x="68" y="36" width="6" height="5" rx="1" fill="var(--color-bg-secondary, #F4F1EA)" />
    <rect x="45" y="45" width="6" height="5" rx="1" fill="var(--color-bg-secondary, #F4F1EA)" />
    <rect x="56" y="45" width="6" height="5" rx="1" fill="var(--color-accent, #3E4E44)" fillOpacity="0.25" />
    {/* Flowing Ribbon Accent */}
    <path
      d="M52 73C58 56 76 47 97 46L93 52C76 53 63 61 58 75L52 73Z"
      fill="var(--color-bg-secondary, #F4F1EA)"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    {/* Minimal Sparkle */}
    <path
      d="M93 29V35M90 32H96"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

const ConfidentialityIllustration = () => (
  <svg
    viewBox="0 0 120 96"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="service-card__svg"
    aria-hidden="true"
  >
    {/* Padlock Shackle */}
    <path
      d="M47 42V32C47 24.8203 52.8203 19 60 19C67.1797 19 73 24.8203 73 32V42"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
    />
    <path
      d="M51.5 42V32C51.5 27.3056 55.3056 23.5 60 23.5C64.6944 23.5 68.5 27.3056 68.5 32V42"
      stroke="currentColor"
      strokeOpacity="0.35"
      strokeWidth="1.5"
    />
    {/* Padlock Body */}
    <rect
      x="39"
      y="42"
      width="42"
      height="32"
      rx="5"
      fill="var(--color-bg-secondary, #F4F1EA)"
      stroke="currentColor"
      strokeWidth="1.75"
    />
    {/* Keyhole */}
    <circle cx="56" cy="54" r="3.2" fill="currentColor" />
    <path
      d="M54.3 56L53.5 63.5H58.5L57.7 56"
      fill="currentColor"
    />
    {/* Security Shield Overlay */}
    <path
      d="M76 47L89 52V61.5C89 69.2 83.4 75.6 76 78C68.6 75.6 63 69.2 63 61.5V52L76 47Z"
      fill="var(--color-bg-primary, #FFFFFF)"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinejoin="round"
    />
    {/* Inner Shield Accent */}
    <path
      d="M76 51.5L84.5 54.8V61.2C84.5 66.8 80.7 71.5 76 73.3V51.5Z"
      fill="var(--color-bg-secondary, #F4F1EA)"
    />
  </svg>
);

export default function Services({ onBookClick }: ServicesProps) {
  const services = [
    {
      title: 'Διαδικτυακή Ψυχοθεραπεία',
      description:
        'Ατομικές συνεδρίες προσαρμοσμένες στη διαχείριση του άγχους, τις μεταβατικές φάσεις ζωής και τη συναισθηματική ευεξία, μέσω ασφαλούς βιντεοκλήσης υψηλής ευκρίνειας.',
      cta: 'Ξεκινήστε συνεδρία',
      href: undefined,
      Illustration: PsychotherapyIllustration,
    },
    {
      title: 'Ευέλικτος Προγραμματισμός',
      description:
        'Άμεση κράτηση ραντεβού με αυτόματη προσαρμογή ζώνης ώρας, εύκολη αλλαγή ώρας και αυτόματες υπενθυμίσεις.',
      cta: 'Επιλογή ώρας',
      href: undefined,
      Illustration: SchedulingIllustration,
    },
    {
      title: 'Απόλυτη Εχεμύθεια',
      description:
        'Πλήρης προστασία προσωπικών δεδομένων με αυστηρά ιατρικά πρότυπα ασφάλειας και κρυπτογραφημένη αποθήκευση.',
      cta: 'Πολιτική απορρήτου',
      href: '/privacy-policy',
      Illustration: ConfidentialityIllustration,
    },
  ];

  return (
    <section id="services" className="services-section">
      {/* Subtle ambient background organic line */}
      <svg
        className="services-bg-contour"
        viewBox="0 0 1440 700"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M-80 540C220 420 410 680 720 620C1030 560 1180 280 1520 340"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path
          d="M280 690C460 510 890 730 1120 490"
          stroke="currentColor"
          strokeWidth="1"
        />
      </svg>

      <div className="services-header-wrapper">
        <span className="services-subtitle">Κλινικές Εξειδικεύσεις</span>
        <h2 className="services-heading">
          Εξατομικευμένη ψυχολογική υποστήριξη για τη διαδρομή σας
        </h2>
      </div>

      <div className="services-grid">
        {services.map(({ title, description, cta, href, Illustration }) => (
          <div key={title} className="service-card">
            <div className="service-card__illustration">
              <Illustration />
            </div>

            <h3 className="service-card__title">{title}</h3>
            <p className="service-card__text">{description}</p>

            {href ? (
              <Link href={href} className="service-card__action">
                <span>{cta}</span>
                <ArrowUpRight size={15} strokeWidth={1.75} />
              </Link>
            ) : (
              <button
                type="button"
                onClick={onBookClick}
                className="service-card__action"
              >
                <span>{cta}</span>
                <ArrowUpRight size={15} strokeWidth={1.75} />
              </button>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}