import React, { useState } from 'react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  hoverZoom?: boolean;
  priority?: boolean;
  aspectClassName?: string;
  caption?: string;
  onClick?: () => void;
  cursorLabel?: string;
}

export const EditorialImage: React.FC<EditorialImageProps> = ({
  src,
  alt,
  className = '',
  containerClassName = '',
  hoverZoom = true,
  priority = false,
  aspectClassName = 'aspect-[4/3]',
  caption,
  onClick,
  cursorLabel,
}) => {
  const [failed, setFailed] = useState(false);
  const [cursorPos, setCursorPos] = useState<{ x: number; y: number } | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cursorLabel) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setCursorPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <figure className={`group ${containerClassName}`}>
      <div
        onClick={onClick}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setCursorPos(null)}
        role={onClick ? 'button' : undefined}
        tabIndex={onClick ? 0 : undefined}
        onKeyDown={
          onClick
            ? (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onClick();
                }
              }
            : undefined
        }
        className={`relative overflow-hidden bg-linen border border-stone/60 ${aspectClassName} ${
          onClick ? 'cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-olive' : ''
        }`}
      >
        {!failed ? (
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            onError={() => setFailed(true)}
            className={`w-full h-full object-cover editorial-photo ${
              hoverZoom
                ? 'transition-transform duration-700 ease-editorial group-hover:scale-[1.03]'
                : ''
            } ${className}`}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-linen text-muted">
            <svg
              className="w-8 h-8 mb-3 text-olive/70"
              viewBox="0 0 36 36"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M8 28V16C8 10.477 12.477 6 18 6C23.523 6 28 10.477 28 16V28"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <line x1="5" y1="28" x2="31" y2="28" stroke="currentColor" strokeWidth="1.5" />
            </svg>
            <span className="text-[11px] uppercase tracking-editorial text-charcoal/70">
              HEARTH &amp; FIELD — Editorial Frame
            </span>
          </div>
        )}

        {cursorLabel && cursorPos && (
          <div
            aria-hidden="true"
            className="hidden lg:flex pointer-events-none absolute z-20 items-center justify-center px-3.5 py-1.5 bg-ivory/95 text-charcoal border border-stone text-[10px] uppercase tracking-editorial shadow-sm transition-opacity duration-150"
            style={{
              left: `${cursorPos.x}px`,
              top: `${cursorPos.y}px`,
              transform: 'translate(-50%, -50%)',
            }}
          >
            {cursorLabel}
          </div>
        )}
      </div>
      {caption && (
        <figcaption className="mt-2.5 text-xs text-muted leading-relaxed">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};
