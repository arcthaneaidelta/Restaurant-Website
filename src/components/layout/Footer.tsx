import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUp } from 'lucide-react';

interface FooterProps {
  onOpenLegal: (type: 'privacy' | 'terms' | 'architecture') => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenLegal }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-forest text-ivory">
      {/* Top Editorial Invitation */}
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 pt-20 pb-16 border-b border-ivory/15">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8">
            <p className="text-[11px] uppercase tracking-editorial text-terracotta mb-4">
              HEARTH &amp; FIELD — ACROSS CANADA
            </p>
            <h2 className="font-serif text-4xl sm:text-6xl lg:text-[68px] leading-[1.02] tracking-tight text-ivory">
              GOOD FOOD.
              <br />
              GOOD PEOPLE.
              <br />
              GOOD PLACES.
            </h2>
          </div>
          <div className="lg:col-span-4 lg:pb-2 space-y-6">
            <p className="text-[15px] text-ivory/80 leading-relaxed max-w-md">
              A Canadian restaurant collective bringing thoughtful hospitality to neighborhoods across the country.
            </p>
            <Link
              to="/contact"
              className="group inline-flex items-center gap-3 text-xs uppercase tracking-editorial text-ivory border-b border-ivory/40 pb-2 hover:border-ivory transition-colors"
            >
              <span>START A CONVERSATION</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>

      {/* Middle Architectural Navigation */}
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 py-16 border-b border-ivory/15">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Brand Identity Left */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-3">
              <svg
                className="w-7 h-7 text-ivory"
                viewBox="0 0 36 36"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M8 28V15.5C8 9.977 12.477 5.5 18 5.5C23.523 5.5 28 9.977 28 15.5V28"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <path
                  d="M13.5 28V18.5C13.5 16.015 15.515 14 18 14C20.485 14 22.5 16.015 22.5 18.5V28"
                  stroke="#B8795D"
                  strokeWidth="1.4"
                />
                <line x1="5" y1="28" x2="31" y2="28" stroke="currentColor" strokeWidth="1.5" />
              </svg>
              <div>
                <div className="font-serif text-2xl tracking-[0.14em] leading-none">
                  HEARTH &amp; FIELD
                </div>
                <div className="text-[10px] uppercase tracking-[0.22em] text-ivory/65 mt-1">
                  A Canadian Restaurant Collective
                </div>
              </div>
            </div>

            <p className="text-sm text-ivory/75 leading-relaxed max-w-sm">
              Contemporary seasonal kitchens, calm architectural interiors, and enduring neighborhood partnerships across Canada.
            </p>

            <div className="pt-1 text-xs text-ivory/60 space-y-1">
              <p>National Support Studio (Illustrative): Toronto &amp; Vancouver</p>
              <p>Inquiries: partnerships@hearthandfield.example</p>
            </div>
          </div>

          {/* Navigation Groups Right */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div>
              <h3 className="font-sans text-[11px] uppercase tracking-editorial text-ivory/55 font-semibold mb-4">
                EXPLORE
              </h3>
              <ul className="space-y-3 text-sm text-ivory/85">
                <li>
                  <Link to="/about" className="hover:text-white transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="/locations" className="hover:text-white transition-colors">
                    Our Locations
                  </Link>
                </li>
                <li>
                  <Link to="/franchise" className="hover:text-white transition-colors">
                    Franchise Opportunities
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-sans text-[11px] uppercase tracking-editorial text-ivory/55 font-semibold mb-4">
                JOIN US
              </h3>
              <ul className="space-y-3 text-sm text-ivory/85">
                <li>
                  <Link to="/careers" className="hover:text-white transition-colors">
                    Careers
                  </Link>
                </li>
                <li>
                  <Link to="/real-estate" className="hover:text-white transition-colors">
                    Commercial Real Estate
                  </Link>
                </li>
                <li>
                  <Link to="/community" className="hover:text-white transition-colors">
                    Community Partnerships
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-sans text-[11px] uppercase tracking-editorial text-ivory/55 font-semibold mb-4">
                CONNECT
              </h3>
              <ul className="space-y-3 text-sm text-ivory/85">
                <li>
                  <Link to="/contact" className="hover:text-white transition-colors">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link to="/contact?topic=general" className="hover:text-white transition-colors">
                    General Inquiries
                  </Link>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenLegal('architecture')}
                    className="text-left text-ivory/75 hover:text-white transition-colors"
                  >
                    Document Security Note
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Governance & Discreet Demonstration Notice */}
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 py-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 text-xs text-ivory/65">
          <div className="space-y-1.5">
            <p>© {new Date().getFullYear()} HEARTH &amp; FIELD Restaurant Collective. All rights reserved.</p>
            <p className="text-[11px] text-ivory/50">
              Concept website created as a demonstration of a potential digital experience. All locations, listings, and submissions are illustrative.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-ivory transition-colors"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="hover:text-ivory transition-colors"
            >
              Terms of Use
            </button>
            <Link to="/community" className="hover:text-ivory transition-colors">
              Journal &amp; Community
            </Link>
            <Link to="/locations" className="hover:text-ivory transition-colors">
              Locations Directory
            </Link>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex items-center gap-1.5 pl-3 border-l border-ivory/20 text-ivory/85 hover:text-white transition-colors"
            >
              <span className="uppercase tracking-editorial text-[10px]">Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
