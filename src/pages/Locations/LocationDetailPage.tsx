import React, { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowUpRight,
  Clock,
  Expand,
  MapPin,
  Phone,
} from 'lucide-react';
import { LOCATIONS } from '../../data/locations';
import { Reveal } from '../../components/animations/Reveal';
import { EditorialImage } from '../../components/ui/EditorialImage';
import { LightboxGallery } from '../../components/ui/LightboxGallery';
import { LocationsMap } from '../../components/locations/LocationsMap';

export const LocationDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const location = LOCATIONS.find((l) => l.slug === slug);

  if (!location) {
    return <Navigate to="/404" replace />;
  }

  const directionsUrl = `https://www.openstreetmap.org/?mlat=${location.coordinates[0]}&mlon=${location.coordinates[1]}#map=15/${location.coordinates[0]}/${location.coordinates[1]}`;

  return (
    <div className="pt-20">
      {/* Top Breadcrumb & Hero */}
      <section className="py-12 sm:py-20 bg-ivory border-b border-stone">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 space-y-8">
          <Link
            to="/locations"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-editorial text-muted hover:text-charcoal transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Locations</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <Reveal className="lg:col-span-8 space-y-3">
              <div className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-editorial">
                <span className="text-olive font-semibold">
                  {location.city}, {location.province}
                </span>
                <span className="text-stone">|</span>
                <span className="text-terracotta">{location.status}</span>
              </div>
              <h1 className="font-serif text-3xl sm:text-6xl lg:text-[68px] leading-[1.02] text-charcoal break-words">
                {location.name}
              </h1>
              <p className="text-sm sm:text-base text-muted">{location.neighborhood}</p>
            </Reveal>

            <Reveal delay={100} className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-olive text-white text-xs uppercase tracking-editorial hover:bg-olive-dark transition-colors"
              >
                <span>Map &amp; Directions</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 border border-charcoal text-charcoal text-xs uppercase tracking-editorial hover:bg-charcoal hover:text-ivory transition-colors"
              >
                <span>Contact Us</span>
              </Link>
            </Reveal>
          </div>

          <Reveal delay={140}>
            <EditorialImage
              src={location.heroImage}
              alt={location.name}
              aspectClassName="aspect-[16/9] sm:aspect-[21/9]"
              priority
              onClick={() => setLightboxIndex(0)}
              cursorLabel="Open Gallery"
            />
          </Reveal>

          {/* Clear Demonstration Notice */}
          <div className="bg-linen border border-stone px-5 py-3.5 text-xs text-muted">
            <strong className="text-charcoal font-semibold">
              Demonstration Location Notice:
            </strong>{' '}
            This restaurant profile, street address, telephone number, and schedule represent illustrative demonstration content created for HEARTH &amp; FIELD.
          </div>
        </div>
      </section>

      {/* Dining Experience Description + Practical Details */}
      <section className="py-20 sm:py-28 bg-ivory border-b border-stone">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <Reveal className="lg:col-span-7 space-y-6">
              <p className="text-[11px] uppercase tracking-editorial text-olive font-semibold">
                THE DINING EXPERIENCE
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl text-charcoal leading-[1.08]">
                {location.shortSummary}
              </h2>
              <p className="text-base text-muted leading-relaxed">
                {location.diningDescription}
              </p>
              <div className="pt-4 border-t border-stone space-y-2">
                <span className="text-[10px] uppercase tracking-editorial text-terracotta font-semibold">
                  ARCHITECTURAL CHARACTER
                </span>
                <p className="text-sm text-charcoal leading-relaxed">
                  {location.architecturalNote}
                </p>
              </div>

              <div className="pt-4">
                <span className="text-[10px] uppercase tracking-editorial text-muted font-semibold block mb-3">
                  ROOM HIGHLIGHTS
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {location.features.map((feat) => (
                    <div
                      key={feat}
                      className="border border-stone bg-linen/50 px-4 py-3 text-xs font-medium text-charcoal"
                    >
                      {feat}
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={100} className="lg:col-span-5">
              <div className="border border-stone bg-linen/70 p-7 sm:p-9 space-y-6">
                <h3 className="font-serif text-3xl text-charcoal border-b border-stone pb-4">
                  Location &amp; Hours
                </h3>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-olive shrink-0 mt-1" />
                    <div>
                      <span className="text-[10px] uppercase tracking-editorial text-muted block">
                        ILLUSTRATIVE ADDRESS
                      </span>
                      <p className="text-charcoal font-medium">{location.address}</p>
                      <p className="text-muted">
                        {location.city}, {location.province} {location.postalCode}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="w-4 h-4 text-olive shrink-0 mt-1" />
                    <div>
                      <span className="text-[10px] uppercase tracking-editorial text-muted block">
                        ILLUSTRATIVE TELEPHONE
                      </span>
                      <p className="text-charcoal font-medium">{location.phone}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-olive shrink-0 mt-1" />
                    <div className="w-full">
                      <span className="text-[10px] uppercase tracking-editorial text-muted block mb-1.5">
                        ILLUSTRATIVE OPENING HOURS
                      </span>
                      <ul className="space-y-1.5 text-xs">
                        {location.hours.map((h) => (
                          <li
                            key={h.days}
                            className="flex items-baseline justify-between gap-2 border-b border-stone/60 pb-1"
                          >
                            <span className="text-charcoal font-medium">{h.days}</span>
                            <span className="text-muted">{h.time}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex flex-col gap-3">
                  <a
                    href={directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-olive text-white text-xs uppercase tracking-editorial hover:bg-olive-dark transition-colors"
                  >
                    <span>Open Illustrative Map Position</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <Link
                    to="/careers"
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-stone bg-ivory text-charcoal text-xs uppercase tracking-editorial hover:border-charcoal transition-colors"
                  >
                    <span>Explore Careers in {location.city}</span>
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Interactive Lightbox Photo Gallery */}
      <section className="py-20 sm:py-28 bg-linen border-b border-stone">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-[11px] uppercase tracking-editorial text-terracotta font-semibold mb-2">
                ROOM &amp; TABLE GALLERY
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl text-charcoal">
                Inside {location.city}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setLightboxIndex(0)}
              className="inline-flex items-center gap-2 px-5 py-2.5 border border-charcoal text-xs uppercase tracking-editorial text-charcoal hover:bg-charcoal hover:text-ivory transition-colors w-fit"
            >
              <Expand className="w-3.5 h-3.5" />
              <span>Open Fullscreen Lightbox</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {location.gallery.map((item, idx) => (
              <Reveal key={item.src + idx} delay={idx * 60}>
                <EditorialImage
                  src={item.src}
                  alt={item.caption}
                  aspectClassName="aspect-[16/10]"
                  caption={item.caption}
                  onClick={() => setLightboxIndex(idx)}
                  cursorLabel="Enlarge"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Neighborhood Map Position */}
      <section className="py-20 sm:py-24 bg-ivory">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-[11px] uppercase tracking-editorial text-olive font-semibold mb-1">
                ILLUSTRATIVE NEIGHBORHOOD POSITION
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-charcoal">
                {location.neighborhood}
              </h2>
            </div>
            <Link
              to="/locations"
              className="text-xs uppercase tracking-editorial text-olive hover:text-charcoal underline"
            >
              Compare all Canadian locations →
            </Link>
          </div>

          <LocationsMap
            locations={[location]}
            selectedSlug={location.slug}
            onSelectLocation={() => undefined}
            heightClassName="h-[360px]"
            singleZoom={14}
          />
        </div>
      </section>

      <LightboxGallery
        items={location.gallery}
        initialIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
      />
    </div>
  );
};
