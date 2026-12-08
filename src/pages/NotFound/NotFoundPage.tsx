import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Reveal } from '../../components/animations/Reveal';

export const NotFoundPage: React.FC = () => {
  return (
    <section className="pt-28 pb-24 min-h-[78vh] bg-ivory flex items-center">
      <div className="max-w-[1400px] w-full mx-auto px-5 sm:px-8 lg:px-12">
        <Reveal className="max-w-2xl border-l-2 border-olive pl-6 sm:pl-10 space-y-6">
          <p className="text-[11px] uppercase tracking-editorial text-terracotta font-semibold">
            404 — PAGE NOT FOUND
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-[72px] leading-[1.0] text-charcoal">
            Looks like you’ve
            <br />
            taken a different route.
          </h1>
          <p className="text-base text-muted leading-relaxed max-w-lg">
            The page you were looking for isn’t at this address. Return to our main dining showcase or explore our Canadian restaurant locations below.
          </p>
          <div className="pt-2 flex flex-wrap items-center gap-4">
            <Link
              to="/"
              className="group inline-flex items-center gap-3 px-7 py-4 bg-olive text-white text-xs uppercase tracking-editorial hover:bg-olive-dark transition-colors"
            >
              <span>BACK TO HOME</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/locations"
              className="inline-flex items-center gap-2 px-6 py-4 border border-charcoal text-charcoal text-xs uppercase tracking-editorial hover:bg-charcoal hover:text-ivory transition-colors"
            >
              <span>EXPLORE LOCATIONS</span>
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
