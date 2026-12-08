import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, MapPin } from 'lucide-react';
import { HomeHero } from '../../components/hero/HomeHero';
import { Reveal } from '../../components/animations/Reveal';
import { EditorialImage } from '../../components/ui/EditorialImage';
import { PHILOSOPHY_PILLARS } from '../../data/content';
import { LOCATIONS } from '../../data/locations';

export const HomePage: React.FC = () => {
  const featuredLocations = LOCATIONS.slice(0, 4);

  return (
    <div>
      {/* 7.1 Cinematic Full-Viewport Hero */}
      <HomeHero />

      {/* 7.2 Brand Introduction — Asymmetric Two-Column Composition */}
      <section
        id="our-approach"
        className="py-24 sm:py-32 bg-ivory border-b border-stone"
      >
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <Reveal className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
              <p className="text-[11px] uppercase tracking-editorial text-terracotta font-semibold">
                01 / OUR APPROACH
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-[56px] leading-[1.06] text-charcoal">
                More than a place to eat.
                <br />
                <span className="italic font-normal">A place to belong.</span>
              </h2>
              <p className="text-base sm:text-[17px] text-muted leading-relaxed">
                HEARTH &amp; FIELD was conceived around a quiet conviction: Canadian neighborhoods deserve comfortable, enduring dining rooms that bridge culinary care with genuine everyday warmth.
              </p>
              <p className="text-[15px] text-muted leading-relaxed">
                Each restaurant pairs seasonal kitchens with natural materials, generous tables, and locally rooted leadership—creating spaces equally suited to an unhurried Tuesday supper or a milestone gathering.
              </p>
              <div className="pt-2">
                <Link
                  to="/about"
                  className="group inline-flex items-center gap-2.5 text-xs uppercase tracking-editorial text-charcoal font-semibold border-b border-charcoal pb-1.5 hover:text-olive hover:border-olive transition-colors"
                >
                  <span>DISCOVER OUR STORY</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={120} className="lg:col-span-7 space-y-6">
              <EditorialImage
                src="/media/images/approach-interior.jpg"
                alt="Sunlit HEARTH & FIELD dining room with natural oak tables and warm upholstery"
                aspectClassName="aspect-[16/11]"
                caption="Architectural warmth, calm acoustics, and daylight-oriented seating define every HEARTH & FIELD room."
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-stone">
                <div>
                  <span className="text-[10px] uppercase tracking-editorial text-muted block mb-1">
                    SEASONAL RHYTHM
                  </span>
                  <p className="text-sm text-charcoal leading-relaxed">
                    Menus shaped around regional produce, scratch sauces, and open-hearth roasting throughout the Canadian calendar.
                  </p>
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-editorial text-muted block mb-1">
                    NEIGHBORHOOD STEWARDSHIP
                  </span>
                  <p className="text-sm text-charcoal leading-relaxed">
                    Thoughtfully scaled locations led by operators who know their streetscapes, teams, and regular guests by name.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 7.3 Brand Philosophy — Numbered Editorial Rows (Not SaaS Cards) */}
      <section className="py-24 sm:py-32 bg-linen border-b border-stone">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <Reveal className="max-w-2xl mb-16">
            <p className="text-[11px] uppercase tracking-editorial text-olive font-semibold mb-3">
              02 / BRAND PHILOSOPHY
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-charcoal leading-[1.08]">
              Three quiet commitments behind every dining room.
            </h2>
          </Reveal>

          <div className="divide-y divide-stone border-t border-b border-stone">
            {PHILOSOPHY_PILLARS.map((pillar, index) => (
              <Reveal
                key={pillar.number}
                delay={index * 80}
                className="py-10 sm:py-12 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 items-baseline"
              >
                <div className="md:col-span-2">
                  <span className="font-serif text-4xl sm:text-5xl text-terracotta">
                    {pillar.number}
                  </span>
                </div>
                <div className="md:col-span-4">
                  <h3 className="font-serif text-3xl sm:text-[34px] text-charcoal">
                    {pillar.title}
                  </h3>
                </div>
                <div className="md:col-span-6 space-y-2">
                  <p className="text-base sm:text-[17px] text-charcoal leading-relaxed">
                    {pillar.description}
                  </p>
                  <p className="text-sm text-muted leading-relaxed">{pillar.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7.4 Signature Dining Experience — Non-Uniform Editorial Layout */}
      <section className="py-24 sm:py-32 bg-ivory border-b border-stone">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
            <Reveal className="max-w-2xl">
              <p className="text-[11px] uppercase tracking-editorial text-terracotta font-semibold mb-3">
                03 / THE TABLE &amp; KITCHEN
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-[54px] text-charcoal leading-[1.06]">
                Crafted in the kitchen.
                <br />
                Shared unhurriedly at the table.
              </h2>
            </Reveal>
            <Reveal delay={100} className="max-w-md">
              <p className="text-[15px] text-muted leading-relaxed">
                Illustrative culinary direction celebrating wood-roasted proteins, vibrant harvest vegetables, and comforting room-temperature hospitality.
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <Reveal className="lg:col-span-7">
              <EditorialImage
                src="/media/images/signature-dish.jpg"
                alt="Beautifully plated seasonal hearth-roasted dish"
                aspectClassName="aspect-[4/3]"
                caption="01 — Illustrative Seasonal Table: Honest plating anchored by roasted roots, fresh herbs, and bright natural reductions."
              />
            </Reveal>

            <div className="lg:col-span-5 space-y-8 lg:mt-14">
              <Reveal delay={100}>
                <EditorialImage
                  src="/media/images/chef-prep.jpg"
                  alt="Chef carefully preparing fresh ingredients on the kitchen pass"
                  aspectClassName="aspect-[16/11]"
                  caption="02 — Scratch Preparation: Calm, disciplined kitchens working directly with whole seasonal ingredients."
                />
              </Reveal>

              <Reveal delay={180}>
                <EditorialImage
                  src="/media/images/dining-scene.jpg"
                  alt="Guests enjoying a warm evening meal together"
                  aspectClassName="aspect-[16/11]"
                  caption="03 — Evening Warmth: Soft natural lighting and tables spaced for genuine conversation."
                />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 7.5 Locations Preview — Image-Led Staggered Composition */}
      <section className="py-24 sm:py-32 bg-linen border-b border-stone">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <Reveal>
              <p className="text-[11px] uppercase tracking-editorial text-olive font-semibold mb-3">
                FIND US IN YOUR NEIGHBORHOOD
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-[54px] text-charcoal leading-[1.06]">
                Good things are happening
                <br />
                across Canada.
              </h2>
            </Reveal>

            <Reveal delay={100}>
              <Link
                to="/locations"
                className="group inline-flex items-center gap-3 px-6 py-3.5 bg-charcoal text-ivory text-xs uppercase tracking-editorial hover:bg-olive transition-colors"
              >
                <span>EXPLORE ALL LOCATIONS</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-14">
            {featuredLocations.map((loc, idx) => (
              <Reveal
                key={loc.slug}
                delay={idx * 70}
                className={idx % 2 === 1 ? 'md:mt-12' : ''}
              >
                <article className="group border-b border-stone pb-8">
                  <Link to={`/locations/${loc.slug}`} className="block">
                    <EditorialImage
                      src={loc.heroImage}
                      alt={`${loc.name} in ${loc.city}`}
                      aspectClassName="aspect-[16/10]"
                      cursorLabel="Explore Room"
                    />
                  </Link>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-2 text-[11px] uppercase tracking-editorial">
                    <span className="text-olive font-semibold">
                      {loc.city}, {loc.provinceCode} · {loc.format}
                    </span>
                    <span className="text-terracotta">{loc.status}</span>
                  </div>

                  <h3 className="mt-2 font-serif text-3xl text-charcoal group-hover:text-olive transition-colors">
                    <Link to={`/locations/${loc.slug}`}>{loc.name}</Link>
                  </h3>

                  <p className="mt-1.5 text-xs text-muted flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-olive shrink-0" />
                    <span>
                      {loc.neighborhood} — {loc.address}
                    </span>
                  </p>

                  <p className="mt-3 text-sm text-muted leading-relaxed">
                    {loc.shortSummary}
                  </p>

                  <div className="mt-5">
                    <Link
                      to={`/locations/${loc.slug}`}
                      className="inline-flex items-center gap-2 text-xs uppercase tracking-editorial text-charcoal font-semibold group-hover:text-olive transition-colors"
                    >
                      <span>View Location</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7.6 Franchise Invitation — Full-Width Deep Forest Section */}
      <section className="py-24 sm:py-32 bg-forest text-ivory">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <Reveal className="lg:col-span-6 space-y-7">
              <p className="text-[11px] uppercase tracking-editorial text-terracotta font-semibold">
                FRANCHISE PARTNERSHIPS
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-[58px] leading-[1.04] text-ivory">
                Let’s build something
                <br />
                worth gathering around.
              </h2>
              <p className="text-base sm:text-[17px] text-ivory/80 leading-relaxed max-w-xl">
                We’re looking for thoughtful partners who share our vision for great food, welcoming spaces, and stronger communities.
              </p>

              <ul className="space-y-4 pt-2 border-t border-ivory/15">
                {[
                  'A recognizable hospitality concept built for enduring neighborhood appeal.',
                  'A collaborative franchise relationship covering architecture, training, and operations.',
                  'Opportunities for thoughtful market expansion across select Canadian provinces.',
                ].map((point, idx) => (
                  <li key={point} className="flex items-baseline gap-4 text-sm sm:text-[15px] text-ivory/90">
                    <span className="text-[11px] uppercase tracking-editorial text-terracotta font-semibold">
                      0{idx + 1}
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-3 flex flex-wrap items-center gap-4">
                <Link
                  to="/franchise"
                  className="group inline-flex items-center gap-3 px-7 py-4 bg-ivory text-charcoal text-xs uppercase tracking-editorial hover:bg-linen transition-colors"
                >
                  <span>EXPLORE FRANCHISE OPPORTUNITIES</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/real-estate"
                  className="inline-flex items-center gap-2 px-5 py-4 border border-ivory/35 text-ivory text-xs uppercase tracking-editorial hover:border-ivory transition-colors"
                >
                  <span>SUBMIT A PROPERTY</span>
                </Link>
              </div>
            </Reveal>

            <Reveal delay={120} className="lg:col-span-6">
              <div className="border border-ivory/15 p-3 bg-ivory/5">
                <EditorialImage
                  src="/media/images/franchise-room.jpg"
                  alt="Refined architectural dining space for HEARTH & FIELD franchise partners"
                  aspectClassName="aspect-[4/3]"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 7.7 Careers Preview — Editorial Image-Led Split */}
      <section className="py-24 sm:py-32 bg-ivory border-b border-stone">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <Reveal className="lg:col-span-6 order-2 lg:order-1">
              <EditorialImage
                src="/media/images/careers-team.jpg"
                alt="Culinary and hospitality professionals collaborating before dinner service"
                aspectClassName="aspect-[16/11]"
              />
            </Reveal>

            <Reveal delay={100} className="lg:col-span-6 order-1 lg:order-2 space-y-6">
              <p className="text-[11px] uppercase tracking-editorial text-olive font-semibold">
                CAREERS &amp; CULTURE
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-[54px] leading-[1.06] text-charcoal">
                A good place to work
                <br />
                starts with good people.
              </h2>
              <p className="text-base sm:text-[17px] text-muted leading-relaxed max-w-lg">
                From the kitchen to the front of house, we’re always interested in meeting people who care about hospitality, steady mentorship, and respectful dining rooms.
              </p>
              <div className="pt-2">
                <Link
                  to="/careers"
                  className="group inline-flex items-center gap-3 px-7 py-4 bg-olive text-white text-xs uppercase tracking-editorial hover:bg-olive-dark transition-colors"
                >
                  <span>EXPLORE CAREER OPPORTUNITIES</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 7.8 Community Preview — Warm Authentic Gathering Section */}
      <section className="py-24 sm:py-32 bg-linen border-b border-stone">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal className="lg:col-span-5 space-y-6">
              <p className="text-[11px] uppercase tracking-editorial text-terracotta font-semibold">
                COMMUNITY PARTNERSHIPS
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl leading-[1.08] text-charcoal">
                Good food brings people together.
                <br />
                Good communities keep them growing.
              </h2>
              <p className="text-[15px] sm:text-base text-muted leading-relaxed">
                We partner with neighborhood organizations, local food initiatives, and civic gatherings that make our cities more welcoming places to live.
              </p>
              <div className="pt-2">
                <Link
                  to="/community"
                  className="group inline-flex items-center gap-3 px-6 py-3.5 border border-charcoal text-charcoal text-xs uppercase tracking-editorial hover:bg-charcoal hover:text-ivory transition-colors"
                >
                  <span>GET INVOLVED</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={120} className="lg:col-span-7">
              <EditorialImage
                src="/media/images/community-table.jpg"
                alt="Long communal table gathering neighbors over shared seasonal dishes"
                aspectClassName="aspect-[16/10]"
                caption="Neighborhood supper collaborations and local organization partnerships across our operating cities."
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* 7.9 Homepage Closing CTA */}
      <section className="py-24 sm:py-32 bg-ivory">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <Reveal className="relative overflow-hidden border border-stone bg-charcoal text-ivory">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-6 p-8 sm:p-14 lg:p-16 flex flex-col justify-center space-y-6 bg-ivory text-charcoal">
                <p className="text-[11px] uppercase tracking-editorial text-olive font-semibold">
                  NEXT CONVERSATION
                </p>
                <h2 className="font-serif text-4xl sm:text-5xl lg:text-[56px] leading-[1.04]">
                  Have something
                  <br />
                  good in mind?
                </h2>
                <p className="text-base text-muted leading-relaxed max-w-md">
                  Whether you’re looking to join our team, explore a partnership, or bring HEARTH &amp; FIELD to your community, we’d love to hear from you.
                </p>
                <div className="pt-2">
                  <Link
                    to="/contact"
                    className="group inline-flex items-center gap-3 px-8 py-4 bg-olive text-white text-xs uppercase tracking-editorial hover:bg-olive-dark transition-colors"
                  >
                    <span>LET’S TALK</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6 min-h-[320px] lg:min-h-[460px]">
                <img
                  src="/media/images/closing-hearth.jpg"
                  alt="Warm candlelit table setting at HEARTH & FIELD"
                  loading="lazy"
                  className="w-full h-full object-cover editorial-photo"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
