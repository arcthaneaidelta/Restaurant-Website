import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  MapPin,
  Phone,
  RotateCcw,
  Search,
} from 'lucide-react';
import { Reveal } from '../../components/animations/Reveal';
import { EditorialImage } from '../../components/ui/EditorialImage';
import { LocationsMap } from '../../components/locations/LocationsMap';
import { LOCATIONS } from '../../data/locations';

export const LocationsPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [provinceFilter, setProvinceFilter] = useState('All Provinces');
  const [formatFilter, setFormatFilter] = useState('All Formats');
  const [selectedSlug, setSelectedSlug] = useState<string | null>(LOCATIONS[0].slug);

  const provinces = useMemo(
    () => ['All Provinces', ...Array.from(new Set(LOCATIONS.map((l) => l.province)))],
    []
  );

  const formats = useMemo(
    () => ['All Formats', ...Array.from(new Set(LOCATIONS.map((l) => l.format)))],
    []
  );

  const filteredLocations = useMemo(() => {
    return LOCATIONS.filter((loc) => {
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        loc.city.toLowerCase().includes(q) ||
        loc.neighborhood.toLowerCase().includes(q) ||
        loc.name.toLowerCase().includes(q) ||
        loc.province.toLowerCase().includes(q);
      const matchesProvince =
        provinceFilter === 'All Provinces' || loc.province === provinceFilter;
      const matchesFormat =
        formatFilter === 'All Formats' || loc.format === formatFilter;
      return matchesQuery && matchesProvince && matchesFormat;
    });
  }, [searchQuery, provinceFilter, formatFilter]);

  const activeLocation =
    filteredLocations.find((l) => l.slug === selectedSlug) ??
    filteredLocations[0] ??
    null;

  const resetFilters = () => {
    setSearchQuery('');
    setProvinceFilter('All Provinces');
    setFormatFilter('All Formats');
    setSelectedSlug(LOCATIONS[0].slug);
  };

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="py-16 sm:py-24 bg-ivory border-b border-stone">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <Reveal className="lg:col-span-7 space-y-4">
              <p className="text-[11px] uppercase tracking-editorial text-terracotta font-semibold">
                RESTAURANT LOCATIONS across CANADA
              </p>
              <h1 className="font-serif text-5xl sm:text-6xl lg:text-[74px] leading-[0.98] text-charcoal">
                Find your
                <br />
                HEARTH &amp; FIELD.
              </h1>
            </Reveal>
            <Reveal delay={100} className="lg:col-span-5 space-y-3">
              <p className="text-base sm:text-lg text-muted leading-relaxed">
                Good food, thoughtful spaces, and genuine hospitality might be closer than you think.
              </p>
              <p className="text-xs text-muted border-l-2 border-olive pl-3">
                Demonstration Notice: All addresses, opening statuses, and telephone numbers below are illustrative neighborhood placements for HEARTH &amp; FIELD.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Search & Filters Bar */}
      <section className="py-8 bg-linen border-b border-stone">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
            <div className="md:col-span-5">
              <label
                htmlFor="loc-search"
                className="block text-[10px] uppercase tracking-editorial text-charcoal font-semibold mb-2"
              >
                Search City or Neighborhood
              </label>
              <div className="relative">
                <Search className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="loc-search"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Toronto, Mount Pleasant, Beltline, Glebe..."
                  className="w-full bg-white border border-stone pl-10 pr-4 py-3 text-sm text-charcoal placeholder:text-muted/60 focus:outline-none focus:border-olive"
                />
              </div>
            </div>

            <div className="md:col-span-3">
              <label
                htmlFor="loc-province"
                className="block text-[10px] uppercase tracking-editorial text-charcoal font-semibold mb-2"
              >
                Province
              </label>
              <select
                id="loc-province"
                value={provinceFilter}
                onChange={(e) => setProvinceFilter(e.target.value)}
                className="w-full bg-white border border-stone px-4 py-3 text-sm text-charcoal focus:outline-none focus:border-olive"
              >
                {provinces.map((prov) => (
                  <option key={prov} value={prov}>
                    {prov}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-3">
              <label
                htmlFor="loc-format"
                className="block text-[10px] uppercase tracking-editorial text-charcoal font-semibold mb-2"
              >
                Dining Room Format
              </label>
              <select
                id="loc-format"
                value={formatFilter}
                onChange={(e) => setFormatFilter(e.target.value)}
                className="w-full bg-white border border-stone px-4 py-3 text-sm text-charcoal focus:outline-none focus:border-olive"
              >
                {formats.map((fmt) => (
                  <option key={fmt} value={fmt}>
                    {fmt}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-1">
              <button
                type="button"
                onClick={resetFilters}
                title="Reset filters"
                className="w-full h-[46px] border border-stone bg-ivory hover:border-charcoal text-charcoal flex items-center justify-center gap-1.5 text-xs uppercase tracking-editorial transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span className="md:sr-only">Reset</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Map Explorer + Selected Location Panel */}
      <section className="py-14 sm:py-20 bg-ivory border-b border-stone">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          {filteredLocations.length === 0 ? (
            <div className="border border-stone bg-linen/60 p-12 sm:p-16 text-center max-w-2xl mx-auto space-y-5">
              <p className="text-[11px] uppercase tracking-editorial text-terracotta font-semibold">
                NO MATCHING LOCATIONS
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-charcoal">
                We haven’t opened in that filtered neighborhood yet.
              </h2>
              <p className="text-sm text-muted leading-relaxed">
                Reset your search filters to view our Canadian demonstration locations, or explore our Franchise and Real Estate pages to propose a new market.
              </p>
              <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={resetFilters}
                  className="px-6 py-3.5 bg-olive text-white text-xs uppercase tracking-editorial hover:bg-olive-dark transition-colors"
                >
                  Reset Search Filters
                </button>
                <Link
                  to="/franchise"
                  className="px-6 py-3.5 border border-charcoal text-charcoal text-xs uppercase tracking-editorial hover:bg-charcoal hover:text-ivory transition-colors"
                >
                  Propose a Market
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Interactive Leaflet Map */}
              <div className="lg:col-span-8 space-y-3">
                <LocationsMap
                  locations={filteredLocations}
                  selectedSlug={activeLocation?.slug ?? null}
                  onSelectLocation={(slug) => setSelectedSlug(slug)}
                />
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
                  <span>
                    Select any olive marker on the map or choose a city below to inspect details.
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {filteredLocations.map((loc) => (
                      <button
                        key={loc.slug}
                        type="button"
                        onClick={() => setSelectedSlug(loc.slug)}
                        className={`px-2.5 py-1 border text-[11px] uppercase tracking-wideLabel transition-colors ${
                          activeLocation?.slug === loc.slug
                            ? 'bg-olive text-white border-olive'
                            : 'bg-ivory text-charcoal border-stone hover:border-charcoal'
                        }`}
                      >
                        {loc.city}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Active Map Selection Card */}
              {activeLocation && (
                <div className="lg:col-span-4 border border-stone bg-linen/70 p-6 sm:p-8 space-y-5">
                  <div className="flex items-center justify-between text-[10px] uppercase tracking-editorial">
                    <span className="text-olive font-semibold">
                      SELECTED LOCATION
                    </span>
                    <span className="text-terracotta">{activeLocation.provinceCode}</span>
                  </div>

                  <EditorialImage
                    src={activeLocation.heroImage}
                    alt={activeLocation.name}
                    aspectClassName="aspect-[16/10]"
                  />

                  <div className="space-y-2">
                    <p className="text-[11px] uppercase tracking-editorial text-terracotta font-medium">
                      {activeLocation.status}
                    </p>
                    <h2 className="font-serif text-3xl text-charcoal leading-snug">
                      {activeLocation.name}
                    </h2>
                    <p className="text-xs text-muted">{activeLocation.neighborhood}</p>
                  </div>

                  <div className="space-y-2.5 pt-3 border-t border-stone text-xs text-charcoal">
                    <p className="flex items-start gap-2">
                      <MapPin className="w-3.5 h-3.5 text-olive shrink-0 mt-0.5" />
                      <span>{activeLocation.address}</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Phone className="w-3.5 h-3.5 text-olive shrink-0" />
                      <span>{activeLocation.phone} (Illustrative)</span>
                    </p>
                    <p className="flex items-start gap-2">
                      <Clock className="w-3.5 h-3.5 text-olive shrink-0 mt-0.5" />
                      <span>
                        {activeLocation.hours[0].days}: {activeLocation.hours[0].time}
                      </span>
                    </p>
                  </div>

                  <div className="pt-2">
                    <Link
                      to={`/locations/${activeLocation.slug}`}
                      className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-olive text-white text-xs uppercase tracking-editorial hover:bg-olive-dark transition-colors"
                    >
                      <span>Explore Location Details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Editorial Image-Led Location Directory Listings */}
      {filteredLocations.length > 0 && (
        <section className="py-24 sm:py-28 bg-ivory">
          <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
            <Reveal className="mb-14 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-[11px] uppercase tracking-editorial text-olive font-semibold mb-2">
                  DIRECTORY ({filteredLocations.length} DEMONSTRATION LOCATIONS)
                </p>
                <h2 className="font-serif text-4xl sm:text-5xl text-charcoal">
                  Our Canadian Dining Rooms
                </h2>
              </div>
            </Reveal>

            <div className="divide-y divide-stone border-t border-b border-stone">
              {filteredLocations.map((loc, idx) => (
                <Reveal
                  key={loc.slug}
                  delay={idx * 50}
                  className="py-10 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center"
                >
                  <div className="lg:col-span-5">
                    <Link to={`/locations/${loc.slug}`}>
                      <EditorialImage
                        src={loc.heroImage}
                        alt={loc.name}
                        aspectClassName="aspect-[16/10]"
                        cursorLabel="View Details"
                      />
                    </Link>
                  </div>

                  <div className="lg:col-span-4 space-y-3">
                    <div className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-editorial">
                      <span className="text-olive font-semibold">
                        {loc.city}, {loc.province}
                      </span>
                      <span className="text-stone">·</span>
                      <span className="text-terracotta">{loc.format}</span>
                    </div>
                    <h3 className="font-serif text-3xl sm:text-[34px] text-charcoal">
                      <Link
                        to={`/locations/${loc.slug}`}
                        className="hover:text-olive transition-colors"
                      >
                        {loc.name}
                      </Link>
                    </h3>
                    <p className="text-sm text-muted leading-relaxed">
                      {loc.shortSummary}
                    </p>
                    <p className="text-xs text-charcoal/85 pt-1">{loc.address}</p>
                  </div>

                  <div className="lg:col-span-3 lg:border-l lg:border-stone lg:pl-8 space-y-4">
                    <div className="text-xs space-y-1.5">
                      <p className="uppercase tracking-editorial text-[10px] text-muted font-semibold">
                        ILLUSTRATIVE CONTACT &amp; HOURS
                      </p>
                      <p className="text-charcoal font-medium">{loc.phone}</p>
                      {loc.hours.slice(0, 2).map((h) => (
                        <p key={h.days} className="text-muted">
                          {h.days}: {h.time}
                        </p>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <Link
                        to={`/locations/${loc.slug}`}
                        className="inline-flex items-center gap-2 px-5 py-3 bg-charcoal text-ivory text-xs uppercase tracking-editorial hover:bg-olive transition-colors"
                      >
                        <span>View Details</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedSlug(loc.slug);
                          window.scrollTo({ top: 360, behavior: 'smooth' });
                        }}
                        className="px-4 py-3 border border-stone text-xs uppercase tracking-editorial text-charcoal hover:border-charcoal transition-colors"
                      >
                        Pin on Map
                      </button>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
