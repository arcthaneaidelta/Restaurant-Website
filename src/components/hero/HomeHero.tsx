import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, MapPin } from 'lucide-react';
import { useReducedMotionPref } from '../../lib/utils';

export const HomeHero: React.FC = () => {
  const reducedMotion = useReducedMotionPref();
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  const scrollToApproach = () => {
    const el = document.getElementById('our-approach');
    if (el) {
      el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <section
      aria-label="HEARTH & FIELD Introduction"
      className="relative min-h-[100svh] w-full overflow-hidden bg-charcoal text-white flex flex-col justify-end"
    >
      {/* Optimized Poster / High-Quality Fallback Image */}
      <img
        src="/media/images/hero-poster.jpg"
        alt="Warm sunlit contemporary restaurant dining room"
        fetchPriority="high"
        className="absolute inset-0 w-full h-full object-cover editorial-photo"
      />

      {/* Locally Hosted Cinematic Restaurant Video */}
      {!reducedMotion && !videoFailed && (
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/media/images/hero-poster.jpg"
          onCanPlay={() => setVideoReady(true)}
          onError={() => setVideoFailed(true)}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
            videoReady ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <source src="/media/video/hero-dining.mp4" type="video/mp4" />
        </video>
      )}

      {/* Subtle Dark Architectural Contrast Overlay (No gaudy colors or blurs) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#1D211C]/88 via-[#1D211C]/52 to-[#1D211C]/42"
      />

      {/* Editorial Composition — Left-aligned, slightly below vertical center */}
      <div className="relative z-10 max-w-[1400px] w-full mx-auto px-5 sm:px-8 lg:px-12 pt-32 pb-12 sm:pb-16 flex flex-col justify-between min-h-[100svh]">
        <div className="hidden sm:block" />

        <div className="max-w-3xl my-auto pt-12 sm:pt-16">
          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="text-[11px] sm:text-xs uppercase tracking-[0.22em] text-ivory/85 font-medium mb-5"
          >
            A NEW KIND OF NEIGHBORHOOD DINING
          </motion.p>

          <motion.h1
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-[46px] sm:text-[72px] lg:text-[92px] xl:text-[100px] leading-[0.96] tracking-[-0.01em] text-white"
          >
            GOOD FOOD.
            <br />
            GREAT PLACES.
            <br />
            ROOM TO GROW.
          </motion.h1>

          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 text-base sm:text-lg text-ivory/85 leading-relaxed max-w-xl"
          >
            Thoughtfully crafted dining experiences, built around people, places, and the communities we call home.
          </motion.p>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.46, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-col sm:flex-row sm:items-center gap-4"
          >
            <Link
              to="/locations"
              className="group inline-flex items-center justify-center gap-3 px-7 py-4 bg-olive text-white text-xs uppercase tracking-editorial hover:bg-olive-dark transition-colors"
            >
              <span>EXPLORE OUR RESTAURANTS</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            <Link
              to="/franchise"
              className="group inline-flex items-center justify-center gap-3 px-7 py-4 border border-white/65 text-white text-xs uppercase tracking-editorial hover:bg-white hover:text-charcoal transition-colors"
            >
              <span>EXPLORE FRANCHISING</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </div>

        {/* Bottom Scroll Indicator + Location-Inspired Brand Detail */}
        <div className="pt-8 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-ivory/75">
          <button
            type="button"
            onClick={scrollToApproach}
            className="group inline-flex items-center gap-2.5 text-left uppercase tracking-editorial text-[11px] text-ivory/80 hover:text-white transition-colors w-fit"
          >
            <span>Scroll to explore</span>
            <ArrowDown className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-y-1" />
          </button>

          <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-wideLabel text-ivory/80">
            <MapPin className="w-3.5 h-3.5 text-terracotta" />
            <span>ONTARIO · BRITISH COLUMBIA · ALBERTA · QUEBEC · ATLANTIC</span>
          </div>
        </div>
      </div>
    </section>
  );
};
