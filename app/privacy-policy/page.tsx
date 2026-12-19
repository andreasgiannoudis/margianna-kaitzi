import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Πολιτική Απορρήτου | Δρ. Μαρία-Ιωάννα Καϊτζή',
  description:
    'Ενημέρωση για την προστασία προσωπικών δεδομένων (GDPR), την εχεμύθεια και τη διαχείριση στοιχείων κρατήσεων.',
};

interface PolicySection {
  id: string;
  number: string;
  title: string;
  paragraphs: string[];
  items?: string[];
}

const sections: PolicySection[] = [
  {
    id: 'controller',
    number: '01',
    title: 'Υπεύθυνος Επεξεργασίας',
    paragraphs: [
      'Η παρούσα Πολιτική Απορρήτου αφορά την ιδιωτική πρακτική κλινικής ψυχοθεραπείας της Δρ. Μαρίας-Ιωάννας Καϊτζή και περιγράφει πώς διαχειριζόμαστε τα δεδομένα που συλλέγονται μέσω αυτού του ιστότοπου.',
      'Για ερωτήματα που αφορούν την προστασία δεδομένων ή την άσκηση των δικαιωμάτων σας, μπορείτε να επικοινωνήσετε απευθείας μέσω του email επικοινωνίας που αναγράφεται στο υποσέλιδο του ιστότοπου.',
    ],
  },
  {
    id: 'scope',
    number: '02',
    title: 'Ποια Δεδομένα Συλλέγονται',
    paragraphs: [
      'Ο ιστότοπος λειτουργεί ενημερωτικά και υποστηρίζει τον αρχικό προγραμματισμό συνεδριών. Δεν ζητάμε ούτε αποθηκεύουμε ευαίσθητο κλινικό ιστορικό, διαγνώσεις ή θεραπευτικές σημειώσεις σε δημόσιες φόρμες του ιστότοπου.',
    ],
    items: [
      'Βασικά στοιχεία επικοινωνίας: ονοματεπώνυμο και διεύθυνση email επιβεβαίωσης.',
      'Προτίμηση πλατφόρμας: επιλογή μεταξύ Doxy.me ή Microsoft Teams.',
      'Τεχνικά δεδομένα σύνδεσης: απολύτως απαραίτητα δεδομένα ασφαλείας και φόρτωσης σελίδων.',
    ],
  },
  {
    id: 'purpose',
    number: '03',
    title: 'Σκοπός & Νομική Βάση Επεξεργασίας',
    paragraphs: [
      'Τα στοιχεία σας χρησιμοποιούνται αποκλειστικά για τον συντονισμό συνεδριών, την αποστολή επιβεβαιώσεων ή αλλαγών ώρας και την επικοινωνία που σχετίζεται με το αίτημά σας.',
      'Η επεξεργασία βασίζεται στο στάδιο πριν από τη σύναψη σύμβασης παροχής υπηρεσιών / εκτέλεση αιτήματος κράτησης, στο έννομο συμφέρον ασφάλειας του ιστότοπου και, όπου απαιτείται, στη συμμόρφωση με φορολογικές ή επαγγελματικές υποχρεώσεις.',
    ],
  },
  {
    id: 'processors',
    number: '04',
    title: 'Υπηρεσίες & Συνεργαζόμενες Πλατφόρμες',
    paragraphs: [
      'Για τη λειτουργία του προγραμματισμού και των διαδικτυακών συνεδριών ενδέχεται να εμπλέκονται εξειδικευμένοι πάροχοι υπό τους όρους απορρήτου τους:',
    ],
    items: [
      'Cal.com: διαχείριση διαθεσιμότητας, κρατήσεων και ειδοποιήσεων επιβεβαίωσης.',
      'Doxy.me: διαδικτυακές συνεδρίες μέσω περιηγητή με ιδιωτικό σύνδεσμο.',
      'Microsoft Teams: εναλλακτική πλατφόρμα βιντεοκλήσης κατόπιν επιλογής σας.',
      'Υποδομή φιλοξενίας: παροχή περιεχομένου χωρίς διαφημιστική παρακολούθηση.',
    ],
  },
  {
    id: 'retention',
    number: '05',
    title: 'Χρόνος Διατήρησης & Ασφάλεια',
    paragraphs: [
      'Τα στοιχεία επικοινωνίας και κράτησης διατηρούνται μόνο για όσο διάστημα απαιτείται για την εξυπηρέτηση της συνεδριακής σχέσης ή τη συμμόρφωση με την ισχύουσα νομοθεσία.',
      'Εφαρμόζουμε κατάλληλα τεχνικά και οργανωτικά μέτρα πρόσβασης, ωστόσο καμία μετάδοση στο διαδίκτυο δεν μπορεί να θεωρηθεί απολύτως ανέγγιχτη από κινδύνους. Παρακαλούμε μην αποστέλλετε ευαίσθητες προσωπικές λεπτομέρειες σε μη κρυπτογραφημένα μηνύματα.',
    ],
  },
  {
    id: 'rights',
    number: '06',
    title: 'Τα Δικαιώματά σας (GDPR)',
    paragraphs: [
      'Σύμφωνα με τον Γενικό Κανονισμό για την Προστασία Δεδομένων (ΕΕ 2016/679), έχετε δικαίωμα πρόσβασης, διόρθωσης, διαγραφής, περιορισμού της επεξεργασίας και εναντίωσης όπου εφαρμόζεται.',
      'Έχετε επίσης το δικαίωμα να υποβάλετε καταγγελία στην Αρχή Προστασίας Δεδομένων Προσωπικού Χαρακτήρα (dpa.gr) εφόσον εκτιμάτε ότι θίγονται τα δικαιώματά σας.',
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <article className="policy-page">
      <div className="policy-container">
        <div className="policy-topbar">
          <Link href="/" className="policy-back-link">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Επιστροφή στην αρχική</span>
          </Link>
        </div>

        <header className="policy-header">
          <span className="policy-eyebrow">Νομική Ενημέρωση &amp; GDPR</span>
          <h1 className="policy-title">Πολιτική Απορρήτου</h1>
          <p className="policy-lead">
            Σαφής ενημέρωση για τον τρόπο με τον οποίο προστατεύονται τα στοιχεία
            επικοινωνίας και η ιδιωτικότητά σας κατά τον προγραμματισμό
            διαδικτυακών συνεδριών.
          </p>
          <p className="policy-updated">Τελευταία ενημέρωση: Δεκέμβριος 2026</p>
        </header>

        <nav className="policy-toc" aria-label="Περιεχόμενα πολιτικής απορρήτου">
          {sections.map((section) => (
            <a key={section.id} href={`#${section.id}`} className="policy-toc__link">
              <span>{section.number}</span>
              <span>{section.title}</span>
            </a>
          ))}
        </nav>

        <div className="policy-sections">
          {sections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              className="policy-section"
              aria-labelledby={`${section.id}-title`}
            >
              <div className="policy-section__index" aria-hidden="true">
                {section.number}
              </div>
              <div className="policy-section__body">
                <h2 id={`${section.id}-title`} className="policy-section__title">
                  {section.title}
                </h2>
                {section.paragraphs.map((paragraph, idx) => (
                  <p key={idx} className="policy-section__text">
                    {paragraph}
                  </p>
                ))}
                {section.items && (
                  <ul className="policy-section__list">
                    {section.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}