import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X, ArrowUpRight } from 'lucide-react';
import { MORE_NAV, PRIMARY_NAV } from '../../data/navigation';

export const Navbar: React.FC = () => {
  const location = useLocation();
  const isHome = location.pathname === '/';

  const [scrolled, setScrolled] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [location.pathname]);

  useEffect(() => {
    setMoreOpen(false);
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMoreOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const isTransparent = isHome && !scrolled && !mobileOpen;

  const isMoreActive = MORE_NAV.some((item) => location.pathname.startsWith(item.path));

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
          isTransparent
            ? 'bg-transparent text-white border-b border-white/15'
            : 'bg-ivory/95 backdrop-blur-sm text-charcoal border-b border-stone'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 h-20 flex items-center justify-between">
          {/* Left: Brand Wordmark */}
          <Link
            to="/"
            className="group inline-flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-olive"
            aria-label="HEARTH & FIELD Home"
          >
            <svg
              className={`w-6 h-6 transition-colors ${
                isTransparent ? 'text-white' : 'text-olive'
              }`}
              viewBox="0 0 36 36"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M8 28V15.5C8 9.977 12.477 5.5 18 5.5C23.523 5.5 28 9.977 28 15.5V28"
                stroke="currentColor"
                strokeWidth="1.6"
              />
              <path
                d="M13.5 28V18.5C13.5 16.015 15.515 14 18 14C20.485 14 22.5 16.015 22.5 18.5V28"
                stroke="#B8795D"
                strokeWidth="1.5"
              />
              <line x1="5" y1="28" x2="31" y2="28" stroke="currentColor" strokeWidth="1.6" />
            </svg>
            <div className="flex flex-col">
              <span className="font-serif text-xl sm:text-[22px] tracking-[0.14em] leading-none font-medium">
                HEARTH &amp; FIELD
              </span>
              <span
                className={`text-[9px] uppercase tracking-[0.22em] mt-1 ${
                  isTransparent ? 'text-white/75' : 'text-muted'
                }`}
              >
                Canadian Restaurant Collective
              </span>
            </div>
          </Link>

          {/* Center: Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-9"
          >
            {PRIMARY_NAV.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `editorial-link text-xs uppercase tracking-editorial py-1 transition-colors ${
                    isActive
                      ? isTransparent
                        ? 'text-white font-semibold'
                        : 'text-olive font-semibold'
                      : isTransparent
                      ? 'text-white/90 hover:text-white'
                      : 'text-charcoal/85 hover:text-charcoal'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}

            {/* More Dropdown */}
            <div ref={dropdownRef} className="relative">
              <button
                type="button"
                aria-expanded={moreOpen}
                aria-haspopup="true"
                onClick={() => setMoreOpen((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 text-xs uppercase tracking-editorial py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-olive ${
                  isMoreActive
                    ? isTransparent
                      ? 'text-white font-semibold'
                      : 'text-olive font-semibold'
                    : isTransparent
                    ? 'text-white/90 hover:text-white'
                    : 'text-charcoal/85 hover:text-charcoal'
                }`}
              >
                <span>More</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    moreOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <div
                className={`absolute left-1/2 -translate-x-1/2 top-full pt-4 w-80 transition-all duration-200 ease-editorial ${
                  moreOpen
                    ? 'opacity-100 translate-y-0 pointer-events-auto'
                    : 'opacity-0 -translate-y-1.5 pointer-events-none'
                }`}
              >
                <div className="bg-ivory text-charcoal border border-stone shadow-lg p-3 divide-y divide-stone/70">
                  {MORE_NAV.map((sub) => (
                    <Link
                      key={sub.path}
                      to={sub.path}
                      onClick={() => setMoreOpen(false)}
                      className="block p-3.5 hover:bg-linen transition-colors group"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs uppercase tracking-wideLabel font-semibold text-charcoal group-hover:text-olive transition-colors">
                          {sub.label}
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-muted group-hover:text-olive transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                      {sub.description && (
                        <p className="mt-1 text-xs text-muted leading-relaxed">
                          {sub.description}
                        </p>
                      )}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </nav>

          {/* Right: Partner With Us CTA + Mobile Menu Trigger */}
          <div className="flex items-center gap-3">
            <Link
              to="/franchise"
              className={`hidden lg:inline-flex items-center gap-2 px-5 py-2.5 text-xs uppercase tracking-editorial transition-colors border ${
                isTransparent
                  ? 'border-white/75 text-white hover:bg-white hover:text-charcoal'
                  : 'bg-olive border-olive text-white hover:bg-olive-dark'
              }`}
            >
              <span>Partner With Us</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className={`lg:hidden inline-flex items-center gap-2 px-3 py-2 border text-xs uppercase tracking-editorial transition-colors ${
                isTransparent
                  ? 'border-white/50 text-white hover:bg-white/10'
                  : 'border-stone text-charcoal hover:border-charcoal'
              }`}
            >
              <span>Menu</span>
              <Menu className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Custom Full-Screen Mobile Navigation Overlay */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        className={`fixed inset-0 z-50 bg-ivory text-charcoal flex flex-col justify-between transition-all duration-300 ease-editorial lg:hidden ${
          mobileOpen
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 -translate-y-3 pointer-events-none'
        }`}
      >
        <div className="px-5 sm:px-8 h-20 flex items-center justify-between border-b border-stone">
          <div>
            <span className="font-serif text-xl tracking-[0.14em] text-charcoal block leading-none">
              HEARTH &amp; FIELD
            </span>
            <span className="text-[9px] uppercase tracking-[0.22em] text-muted block mt-1">
              A Canadian Restaurant Collective
            </span>
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Close navigation menu"
            className="inline-flex items-center gap-2 px-3 py-2 border border-stone text-xs uppercase tracking-editorial text-charcoal hover:border-charcoal"
          >
            <span>Close</span>
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 sm:px-10 py-8 flex flex-col justify-between">
          <nav aria-label="Mobile navigation links" className="space-y-2">
            {[
              { label: 'Home', path: '/' },
              ...PRIMARY_NAV,
              ...MORE_NAV,
            ].map((item, idx) => {
              const active =
                item.path === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileOpen(false)}
                  style={{
                    transitionDelay: mobileOpen ? `${idx * 35}ms` : '0ms',
                  }}
                  className={`flex items-baseline justify-between py-2.5 border-b border-stone/70 transition-all ${
                    mobileOpen ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2'
                  }`}
                >
                  <div className="flex items-baseline gap-3.5">
                    <span className="text-[11px] uppercase tracking-editorial text-terracotta">
                      0{idx + 1}
                    </span>
                    <span
                      className={`font-serif text-3xl sm:text-4xl ${
                        active ? 'text-olive italic' : 'text-charcoal'
                      }`}
                    >
                      {item.label}
                    </span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-muted" />
                </Link>
              );
            })}
          </nav>

          <div className="mt-8 pt-6 space-y-4">
            <Link
              to="/franchise"
              onClick={() => setMobileOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 bg-olive text-white text-xs uppercase tracking-editorial hover:bg-olive-dark transition-colors"
            >
              <span>Partner With Us — Franchise Inquiry</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <p className="text-[11px] text-muted text-center">
              Toronto · Vancouver · Calgary · Ottawa · Montreal · Halifax (Illustrative)
            </p>
          </div>
        </div>
      </div>
    </>
  );
};
