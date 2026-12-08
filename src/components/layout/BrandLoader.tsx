import React, { useEffect, useState } from 'react';
import { useReducedMotionPref } from '../../lib/utils';

interface BrandLoaderProps {
  onComplete: () => void;
}

export const BrandLoader: React.FC<BrandLoaderProps> = ({ onComplete }) => {
  const reducedMotion = useReducedMotionPref();
  const [progress, setProgress] = useState(reducedMotion ? 100 : 12);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      const quickTimer = window.setTimeout(() => {
        onComplete();
      }, 280);
      return () => window.clearTimeout(quickTimer);
    }

    const t1 = window.setTimeout(() => setProgress(58), 180);
    const t2 = window.setTimeout(() => setProgress(100), 680);
    const t3 = window.setTimeout(() => setFading(true), 980);
    const t4 = window.setTimeout(() => onComplete(), 1320);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
    };
  }, [onComplete, reducedMotion]);

  return (
    <div
      aria-label="Loading HEARTH & FIELD"
      className={`fixed inset-0 z-[100] bg-ivory flex flex-col items-center justify-center px-6 transition-opacity duration-300 ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Abstract Hearth Arch Emblem */}
      <svg
        className="w-9 h-9 mb-6 text-olive"
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M12 36V21C12 14.3726 17.3726 9 24 9C30.6274 9 36 14.3726 36 21V36"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M18 36V24C18 20.6863 20.6863 18 24 18C27.3137 18 30 20.6863 30 24V36"
          stroke="#B8795D"
          strokeWidth="1.4"
        />
        <line x1="8" y1="36" x2="40" y2="36" stroke="currentColor" strokeWidth="1.5" />
      </svg>

      <div className="text-center">
        <div className="font-serif text-4xl sm:text-5xl tracking-[0.12em] leading-[1.02] text-charcoal">
          <div>HEARTH</div>
          <div>&amp; FIELD</div>
        </div>
        <p className="mt-4 text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-muted">
          A CANADIAN RESTAURANT COLLECTIVE
        </p>
      </div>

      {/* Thin horizontal olive loading indicator */}
      <div className="mt-8 w-44 sm:w-56 h-[1.5px] bg-stone overflow-hidden">
        <div
          className="h-full bg-olive transition-all duration-500 ease-editorial"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
};
