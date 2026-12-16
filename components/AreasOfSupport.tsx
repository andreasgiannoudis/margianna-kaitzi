'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Plus } from 'lucide-react';

interface AreasOfSupportProps {
  onBookClick: () => void;
  imageSrc?: string;
}

const helpAreas = [
  {
    number: '01',
    title: 'Άγχος & Χρόνιο Στρες',
    description:
      'Διαχείριση της έντονης ανησυχίας, των κρίσεων πανικού, της σωματικής έντασης και της καθημερινής εξουθένωσης (burnout) με τεκμηριωμένες γνωσιακές και σωματικές τεχνικές.',
  },
  {
    number: '02',
    title: 'Μεταβάσεις Ζωής & Προσαρμογή',
    description:
      'Υποστήριξη σε επαγγελματικές αλλαγές, μετακομίσεις, αλλαγές στις σχέσεις ή σημαντικούς σταθμούς προσωπικής ταυτότητας.',
  },
  {
    number: '03',
    title: 'Κατάθλιψη & Πεσιμιστική Διάθεση',
    description:
      'Ένας ασφαλής χώρος κατανόησης και δομής για να διερευνήσουμε το συναισθηματικό βάρος, την κόπωση και την απώλεια κινήτρου.',
  },
  {
    number: '04',
    title: 'Σχέσεις & Διαπροσωπική Δυναμική',
    description:
      'Διερεύνηση μοτίβων επικοινωνίας, οριοθέτησης, τύπων δεσμού (attachment styles) και διαχείρισης συγκρούσεων στις σχέσεις.',
  },
  {
    number: '05',
    title: 'Αυτοεκτίμηση & Προσωπική Ανάπτυξη',
    description:
      'Αντιμετώπιση της εσωτερικής αυστηρής κριτικής, του συνδρόμου του απατεώνα (imposter syndrome), της τελειομανίας και καλλιέργεια βαθύτερης αίσθησης αυτοαξίας.',
  },
  {
    number: '06',
    title: 'Πένθος & Συναισθηματική Ρύθμιση',
    description:
      'Επεξεργασία της απώλειας, της συναισθηματικής υπερφόρτισης και εκμάθηση αποτελεσματικών στρατηγικών γείωσης του νευρικού συστήματος.',
  },
];

const SanctuaryEditorialIllustration = ({ isInView }: { isInView: boolean }) => (
  <svg
    viewBox="0 0 360 440"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`support-image sanctuary-svg ${isInView ? 'is-in-view' : ''}`}
    style={{ background: 'var(--color-bg-secondary, #F4F1EA)' }}
    aria-hidden="true"
  >
    {/* Warm Ambient Sun / Halo positioned in the upper arch */}
    <circle
      cx="225"
      cy="145"
      r="72"
      fill="var(--color-bg-primary, #FBF9F5)"
      className="sanctuary-halo"
    />

    {/* Flowing Horizon & Grounding Curves */}
    <path
      d="M20 295C105 255 180 315 265 280C305 264 330 248 350 255"
      stroke="var(--color-accent, #3E4E44)"
      strokeOpacity="0.45"
      strokeWidth="1.6"
      strokeLinecap="round"
      pathLength={100}
      className="sanctuary-stroke sanctuary-horizon-primary"
    />
    <path
      d="M35 328C125 295 200 340 295 305C320 296 335 288 350 292"
      stroke="currentColor"
      strokeOpacity="0.2"
      strokeWidth="1.4"
      strokeLinecap="round"
      pathLength={100}
      className="sanctuary-stroke sanctuary-horizon-secondary"
    />

    {/* Taller Botanical Stem & Leaves filling the vertical arch */}
    <path
      d="M168 355C165 275 178 205 212 145"
      stroke="var(--color-accent, #3E4E44)"
      strokeWidth="1.8"
      strokeLinecap="round"
      pathLength={100}
      className="sanctuary-stroke sanctuary-stem"
    />
    {/* Lower Left Leaf */}
    <path
      d="M174 268C138 262 116 240 114 212C142 214 166 234 174 268Z"
      fill="var(--color-bg-primary, #FBF9F5)"
      stroke="var(--color-accent, #3E4E44)"
      strokeWidth="1.65"
      strokeLinejoin="round"
      pathLength={100}
      className="sanctuary-leaf sanctuary-leaf--left"
    />
    {/* Upper Right Leaf */}
    <path
      d="M188 218C220 210 245 188 250 162C224 165 198 185 188 218Z"
      fill="var(--color-accent, #3E4E44)"
      fillOpacity="0.14"
      stroke="var(--color-accent, #3E4E44)"
      strokeWidth="1.65"
      strokeLinejoin="round"
      pathLength={100}
      className="sanctuary-leaf sanctuary-leaf--right"
    />
    {/* Subtle Lower Accent Leaf */}
    <path
      d="M170 308C194 304 212 290 216 272C198 274 180 286 170 308Z"
      fill="var(--color-bg-primary, #FBF9F5)"
      stroke="var(--color-accent, #3E4E44)"
      strokeOpacity="0.65"
      strokeWidth="1.5"
      strokeLinejoin="round"
      pathLength={100}
      className="sanctuary-leaf sanctuary-leaf--accent"
    />
  </svg>
);

export default function AreasOfSupport({
  onBookClick,
  imageSrc,
}: AreasOfSupportProps) {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isSvgInView, setIsSvgInView] = useState<boolean>(false);
  const visualRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (imageSrc || isSvgInView) return;
    const node = visualRef.current;
    if (!node) return;

    if (typeof IntersectionObserver === 'undefined') {
      setIsSvgInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsSvgInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [imageSrc, isSvgInView]);

  return (
    <section id="support-areas" className="support-section">
      <div className="support-layout">
        {/* Left Sticky Column: Heading + Editorial Visual */}
        <div className="support-visual-col">
          <div className="support-header">
            <span className="support-subtitle">Τομείς Εστίασης</span>
            <h2 className="support-heading">
              Όσα μπορούμε να δουλέψουμε μαζί
            </h2>
            <p className="support-subtext">
              Η ψυχοθεραπεία είναι μια συνεργατική διαδικασία προσαρμοσμένη
              στη δική σας μοναδική εμπειρία. Ακολουθούν τα βασικά ζητήματα
              που φέρνουν οι θεραπευόμενοι στις συνεδρίες μας.
            </p>
          </div>

          <figure ref={visualRef} className="support-image-frame">
            {imageSrc ? (
              <img
                src={imageSrc}
                alt="Ήρεμη φυσική σύνθεση με ζεστές υφές και απαλό φως"
                className="support-image"
                loading="lazy"
              />
            ) : (
              <SanctuaryEditorialIllustration isInView={isSvgInView} />
            )}
            <figcaption className="support-image-caption">
              Επιστημονικά τεκμηριωμένη φροντίδα με κατανόηση, στον δικό σας ρυθμό
            </figcaption>
          </figure>
        </div>

        {/* Right Column: Editorial Interactive List */}
        <div className="support-list-col">
          <div className="support-accordion" role="list">
            {helpAreas.map((area, index) => {
              const isOpen = activeIndex === index;

              return (
                <div
                  key={area.number}
                  role="listitem"
                  className={`support-item ${isOpen ? 'is-open' : ''}`}
                  onMouseEnter={() => setActiveIndex(index)}
                >
                  <button
                    type="button"
                    className="support-item__trigger"
                    onClick={() => setActiveIndex(isOpen ? -1 : index)}
                    aria-expanded={isOpen}
                  >
                    <span className="support-item__number">{area.number}</span>
                    <h3 className="support-item__title">{area.title}</h3>
                    <span className="support-item__icon" aria-hidden="true">
                      <Plus size={18} strokeWidth={1.6} />
                    </span>
                  </button>

                  <div className="support-item__body">
                    <div className="support-item__body-inner">
                      <p className="support-item__text">{area.description}</p>
                      <button
                        type="button"
                        onClick={onBookClick}
                        className="support-item__cta"
                      >
                        <span>Συζητήστε το σε μια συνεδρία</span>
                        <ArrowUpRight size={15} strokeWidth={1.75} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}