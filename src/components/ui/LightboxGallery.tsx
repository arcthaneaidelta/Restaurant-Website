import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

interface GalleryItem {
  src: string;
  caption: string;
}

interface LightboxGalleryProps {
  items: GalleryItem[];
  initialIndex: number | null;
  onClose: () => void;
}

export const LightboxGallery: React.FC<LightboxGalleryProps> = ({
  items,
  initialIndex,
  onClose,
}) => {
  const [index, setIndex] = useState<number>(initialIndex ?? 0);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  useEffect(() => {
    if (initialIndex !== null) {
      setIndex(initialIndex);
    }
  }, [initialIndex]);

  useEffect(() => {
    if (initialIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') setIndex((prev) => (prev + 1) % items.length);
      if (e.key === 'ArrowLeft') setIndex((prev) => (prev - 1 + items.length) % items.length);
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [initialIndex, items.length, onClose]);

  if (initialIndex === null || items.length === 0) return null;

  const current = items[index];

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(delta) > 45) {
      if (delta < 0) {
        setIndex((prev) => (prev + 1) % items.length);
      } else {
        setIndex((prev) => (prev - 1 + items.length) % items.length);
      }
    }
    setTouchStartX(null);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Location photograph gallery"
      className="fixed inset-0 z-50 bg-charcoal/95 text-ivory flex flex-col justify-between p-4 sm:p-8"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="flex items-center justify-between">
        <span className="text-[11px] uppercase tracking-editorial text-ivory/75">
          0{index + 1} / 0{items.length} — HEARTH &amp; FIELD GALLERY
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close gallery"
          className="inline-flex items-center gap-2 px-3.5 py-2 border border-ivory/25 text-xs uppercase tracking-editorial hover:bg-ivory hover:text-charcoal transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ivory"
        >
          <span>Close</span>
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="relative flex-1 flex items-center justify-center my-4 overflow-hidden">
        <button
          type="button"
          onClick={() => setIndex((prev) => (prev - 1 + items.length) % items.length)}
          aria-label="Previous image"
          className="hidden sm:flex absolute left-2 z-10 w-11 h-11 items-center justify-center border border-ivory/25 bg-charcoal/70 hover:bg-ivory hover:text-charcoal transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <img
          src={current.src}
          alt={current.caption}
          className="max-h-[72vh] max-w-full object-contain select-none"
        />

        <button
          type="button"
          onClick={() => setIndex((prev) => (prev + 1) % items.length)}
          aria-label="Next image"
          className="hidden sm:flex absolute right-2 z-10 w-11 h-11 items-center justify-center border border-ivory/25 bg-charcoal/70 hover:bg-ivory hover:text-charcoal transition-colors"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-ivory/15 pt-4">
        <p className="text-sm text-ivory/85 max-w-2xl">{current.caption}</p>
        <div className="flex sm:hidden items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => setIndex((prev) => (prev - 1 + items.length) % items.length)}
            className="px-3 py-2 border border-ivory/25 text-xs uppercase tracking-editorial"
          >
            Prev
          </button>
          <button
            type="button"
            onClick={() => setIndex((prev) => (prev + 1) % items.length)}
            className="px-3 py-2 border border-ivory/25 text-xs uppercase tracking-editorial"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};
