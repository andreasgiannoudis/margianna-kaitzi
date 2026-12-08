'use client';

import React from 'react';
import { Sparkles, Compass, HeartHandshake } from 'lucide-react';

export default function Philosophy() {
  return (
    <section id="about" className="philosophy-section">
      <div className="philosophy-container">
        {/* Editorial Header & Quote */}
        <div className="philosophy-header">
          <span className="philosophy-subtitle">Κλινική Φιλοσοφία</span>
          <h2 className="philosophy-heading">
            Ένα καταφύγιο αυτογνωσίας, θεμελιωμένο στην επιστημονική τεκμηρίωση.
          </h2>
          <blockquote className="philosophy-quote">
            &laquo;Η ψυχοθεραπεία δεν αφορά το να &ldquo;διορθώσουμε&rdquo; ό,τι έσπασε, αλλά το να δημιουργήσουμε τον ήσυχο χώρο που χρειάζεται για να κατανοήσετε τη δική σας ιστορία.&raquo;
          </blockquote>
        </div>

        {/* Three Pillars Grid */}
        <div className="philosophy-pillars-grid">
          <div className="pillar-card">
            <div className="pillar-icon">
              <Compass size={20} />
            </div>
            <h3 className="pillar-title">Τεκμηριωμένη Πρακτική</h3>
            <p className="pillar-text">
              Αξιοποίηση κλινικά αποδεδειγμένων προσεγγίσεων, όπως η Γνωσιακή-Συμπεριφορική Θεραπεία (CBT) και ψυχοδυναμικά πλαίσια, προσαρμοσμένα στα δικά σας νοητικά μοτίβα.
            </p>
          </div>

          <div className="pillar-card">
            <div className="pillar-icon">
              <HeartHandshake size={20} />
            </div>
            <h3 className="pillar-title">Συνεργατική Σχέση</h3>
            <p className="pillar-text">
              Η δική σας βιωματική εμπειρία καθοδηγεί το έργο μας. Οι συνεδρίες δομούνται ως ένας ασφαλής, χωρίς επικρίσεις διάλογος, όπου ο ρυθμός και η αυτονομία σας γίνονται βαθιά σεβαστά.
            </p>
          </div>

          <div className="pillar-card">
            <div className="pillar-icon">
              <Sparkles size={20} />
            </div>
            <h3 className="pillar-title">Βιώσιμη Ανάπτυξη</h3>
            <p className="pillar-text">
              Πέρα από τη διαχείριση των συμπτωμάτων, καλλιεργούμε βαθιά συναισθηματική ανθεκτικότητα, αυθεντική συμπόνια προς τον εαυτό και ουσιαστικά εργαλεία για τις μεταβάσεις της ζωής.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}