'use client';

import React from 'react';

interface Pillar {
  index: string;
  title: string;
  description: string;
}

const PILLARS: Pillar[] = [
  {
    index: '01',
    title: 'Τεκμηριωμένη πρακτική',
    description:
      'Εφαρμόζω προσεγγίσεις με κλινική τεκμηρίωση, όπως τη Γνωσιακή-Συμπεριφορική Θεραπεία (CBT) και ψυχοδυναμικά πλαίσια, προσαρμοσμένες στον τρόπο που σκέφτεστε και λειτουργείτε.',
  },
  {
    index: '02',
    title: 'Συνεργατική σχέση',
    description:
      'Η δική σας εμπειρία ορίζει την κατεύθυνση της δουλειάς μας. Προχωράμε με σεβασμό στον ρυθμό και τα όριά σας, σε ένα περιβάλλον χωρίς κριτική.',
  },
  {
    index: '03',
    title: 'Ουσιαστική αλλαγή',
    description:
      'Πέρα από την ανακούφιση των συμπτωμάτων, χτίζουμε πρακτική ανθεκτικότητα και καθαρότερη κατανόηση του εαυτού σας σε περιόδους μετάβασης.',
  },
];

export default function Philosophy() {
  return (
    <section id="about" className="philosophy-section" aria-labelledby="philosophy-heading">
      <div className="philosophy-container">
        <div className="philosophy-lead">
          <span className="philosophy-eyebrow">Φιλοσοφία</span>
          <h2 id="philosophy-heading" className="philosophy-heading">
            Δουλεύουμε με όσα συμβαίνουν τώρα, και με όσα έφεραν το βάρος τους ως εδώ.
          </h2>
          <p className="philosophy-summary">
            Η ψυχοθεραπεία δεν είναι «επισκευή» ούτε έτοιμες απαντήσεις. Είναι ένας σταθερός,
            προστατευμένος χώρος για να ξεχωρίσετε τι σας ανήκει, τι έχετε μάθει να αντέχετε και τι
            χρειάζεται να αλλάξει.
          </p>
        </div>

        <ol className="philosophy-pillars">
          {PILLARS.map((pillar) => (
            <li key={pillar.index} className="philosophy-pillar">
              <span className="pillar-index" aria-hidden="true">
                {pillar.index}
              </span>
              <div className="pillar-content">
                <h3 className="pillar-title">{pillar.title}</h3>
                <p className="pillar-description">{pillar.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}