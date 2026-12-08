import React, { useEffect } from 'react';
import { X } from 'lucide-react';

interface LegalModalProps {
  type: 'privacy' | 'terms' | 'architecture' | null;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ type, onClose }) => {
  useEffect(() => {
    if (!type) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [type, onClose]);

  if (!type) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 bg-charcoal/70 flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="bg-ivory text-charcoal border border-stone max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 sm:p-10 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-stone pb-5">
          <div>
            <p className="text-[11px] uppercase tracking-editorial text-terracotta font-medium mb-1">
              Demonstration Notice &amp; Governance
            </p>
            <h2 id="legal-modal-title" className="font-serif text-3xl sm:text-4xl text-charcoal">
              {type === 'privacy' && 'Privacy Policy (Demonstration)'}
              {type === 'terms' && 'Terms of Use (Demonstration)'}
              {type === 'architecture' && 'Proposed Production Document Security'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-2 border border-stone text-charcoal hover:border-charcoal transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-6 space-y-4 text-[15px] text-muted leading-relaxed">
          {type === 'privacy' && (
            <>
              <p className="text-charcoal font-medium">
                Concept Demonstration Status: HEARTH &amp; FIELD is a fictional Canadian restaurant collective created to demonstrate a corporate hospitality digital platform.
              </p>
              <p>
                No personal information, franchise inquiry fields, career applications, commercial property details, or selected document attachments entered on this demonstration site are transmitted to an external server or stored in any database.
              </p>
              <p>
                All form workflows and upload progress indicators operate strictly in local browser memory and reset automatically when you leave or refresh the browser session.
              </p>
              <p>
                In a live Canadian commercial deployment, personal data handling would be governed under PIPEDA and applicable provincial privacy legislation (such as PIPA in Alberta and British Columbia, and Quebec Law 25), complete with explicit consent disclosures, encrypted transit/storage, and documented retention schedules.
              </p>
            </>
          )}

          {type === 'terms' && (
            <>
              <p className="text-charcoal font-medium">
                Illustrative Content Notice: All restaurant addresses, opening statuses, telephone numbers, job openings, and franchise process descriptions on this website are fictional demonstration content.
              </p>
              <p>
                Nothing on this website constitutes a franchise offering circular, statutory Franchise Disclosure Document (FDD), real estate offer, or employment contract in any Canadian province or territory.
              </p>
              <p>
                No financial performance representations, investment figures, or guaranteed outcomes are made. Interactive workflows exist solely to showcase user experience, interface craftsmanship, and business flow completeness.
              </p>
            </>
          )}

          {type === 'architecture' && (
            <>
              <p className="text-charcoal font-medium">
                Frontend Simulation vs. Production Security Boundary
              </p>
              <p>
                In this frontend-only demonstration, document selection validates file extension and byte size locally in the browser and simulates upload progress without transmitting file payloads anywhere. Client-side checks are for user guidance only and are never a security boundary.
              </p>
              <div className="bg-linen border border-stone p-4 space-y-2 text-sm text-charcoal">
                <p className="font-semibold uppercase tracking-wideLabel text-[11px] text-olive">
                  Recommended Production Implementation (Firebase + GCP)
                </p>
                <ul className="list-disc pl-5 space-y-1.5 text-muted">
                  <li>Firebase Hosting over HTTPS with strict CSP; zero service-account secrets in client code.</li>
                  <li>Firebase Cloud Functions issuing short-lived, single-use signed upload URLs after server-side schema, MIME, and size verification.</li>
                  <li>Private Google Cloud Storage quarantine bucket with uniform bucket-level access and encryption at rest.</li>
                  <li>Automated isolated malware scanning before releasing files to role-restricted staff via Firebase Authentication custom claims.</li>
                  <li>Immutable server-side access logging and automated document retention/deletion lifecycles.</li>
                </ul>
              </div>
            </>
          )}
        </div>

        <div className="mt-8 pt-5 border-t border-stone flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2.5 bg-olive text-white text-xs uppercase tracking-editorial hover:bg-olive-dark transition-colors"
          >
            Understood
          </button>
        </div>
      </div>
    </div>
  );
};
