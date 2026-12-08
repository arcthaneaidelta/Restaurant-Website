import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Reveal } from '../../components/animations/Reveal';
import { EditorialImage } from '../../components/ui/EditorialImage';
import { BRAND_VALUES } from '../../data/content';

export const AboutPage: React.FC = () => {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="py-16 sm:py-24 bg-ivory border-b border-stone">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-end mb-12">
            <Reveal className="lg:col-span-7">
              <p className="text-[11px] uppercase tracking-editorial text-terracotta font-semibold mb-4">
                ABOUT HEARTH &amp; FIELD
              </p>
              <h1 className="font-serif text-5xl sm:text-6xl lg:text-[74px] leading-[0.98] text-charcoal">
                A little more than
                <br />
                good food.
              </h1>
            </Reveal>
            <Reveal delay={100} className="lg:col-span-5">
              <p className="text-base sm:text-lg text-muted leading-relaxed">
                We’re creating places where thoughtful food, genuine hospitality, and local communities come together.
              </p>
            </Reveal>
          </div>

          <Reveal delay={140}>
            <EditorialImage
              src="/media/images/about-hero.jpg"
              alt="Sunlit interior architecture of HEARTH & FIELD dining room"
              aspectClassName="aspect-[16/9] sm:aspect-[21/9]"
              priority
              caption="HEARTH & FIELD brings contemporary Canadian dining and calm neighborhood spaces together under one collective standard."
            />
          </Reveal>
        </div>
      </section>

      {/* Brand Story — Alternating Editorial Chapters */}
      <section className="py-24 sm:py-32 bg-ivory border-b border-stone space-y-24 sm:space-y-32">
        {/* Chapter 1: Text Left, Image Right */}
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <Reveal className="lg:col-span-5 space-y-5">
              <span className="text-[11px] uppercase tracking-editorial text-olive font-semibold">
                01 / WHY WE EXIST
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl text-charcoal leading-[1.08]">
                Built for the space between everyday dining and special occasions.
              </h2>
              <p className="text-[16px] text-muted leading-relaxed">
                Across Canada, neighborhoods often face an uneven choice between hurried casual chains and formal dining rooms reserved for once-a-year celebrations. HEARTH &amp; FIELD was envisioned to live comfortably in between.
              </p>
              <p className="text-[15px] text-muted leading-relaxed">
                Our dining rooms are composed for everyday belonging—places where the acoustics allow real conversation, the table materials age gracefully, and guests feel equally welcome arriving for a quick weekday lunch or lingering over dinner.
              </p>
            </Reveal>

            <Reveal delay={100} className="lg:col-span-7">
              <EditorialImage
                src="/media/images/about-architecture.jpg"
                alt="Warm timber and natural plaster dining room details"
                aspectClassName="aspect-[16/11]"
              />
            </Reveal>
          </div>
        </div>

        {/* Chapter 2: Image Left, Text Right */}
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <Reveal className="lg:col-span-6 order-2 lg:order-1">
              <EditorialImage
                src="/media/images/about-ingredients.jpg"
                alt="Fresh seasonal Canadian harvest produce prepared in the kitchen"
                aspectClassName="aspect-[4/3]"
              />
            </Reveal>

            <Reveal delay={100} className="lg:col-span-6 order-1 lg:order-2 space-y-5">
              <span className="text-[11px] uppercase tracking-editorial text-terracotta font-semibold">
                02 / FOOD &amp; HOSPITALITY PHILOSOPHY
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl text-charcoal leading-[1.08]">
                Seasonal kitchens guided by restraint and warmth.
              </h2>
              <p className="text-[16px] text-muted leading-relaxed">
                Our culinary philosophy respects ingredients first: crisp regional greens, slow-roasted proteins, hearth-charred vegetables, and stocks prepared from scratch each morning.
              </p>
              <p className="text-[15px] text-muted leading-relaxed">
                In the dining room, hospitality means attentiveness without ceremony. We train teams to read the rhythm of each table—knowing when a guest has ten minutes between meetings and when an evening calls for an unhurried second course.
              </p>
            </Reveal>
          </div>
        </div>

        {/* Chapter 3: Full-Width Photographic Overlay Composition */}
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <Reveal className="relative overflow-hidden border border-stone bg-charcoal text-ivory">
            <img
              src="/media/images/community-harvest.jpg"
              alt="Community gathering around a long dining table"
              loading="lazy"
              className="w-full h-[460px] sm:h-[520px] object-cover opacity-45 editorial-photo"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#1E231E]/90 via-[#1E231E]/65 to-transparent flex items-center">
              <div className="p-8 sm:p-14 lg:p-20 max-w-2xl space-y-5">
                <span className="text-[11px] uppercase tracking-editorial text-terracotta font-semibold">
                  03 / NEIGHBORHOODS &amp; VISION
                </span>
                <h2 className="font-serif text-3xl sm:text-5xl leading-[1.08] text-ivory">
                  Rooted locally, connected nationally.
                </h2>
                <p className="text-sm sm:text-base text-ivory/85 leading-relaxed">
                  Whether in a heritage brick corner in Ontario, a rain-sheltered terrace in British Columbia, or a sandstone dining room in Alberta, each HEARTH &amp; FIELD reflects its local community while sharing a unified commitment to care.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Our Values — Architectural Editorial Grid */}
      <section className="py-24 sm:py-32 bg-linen border-b border-stone">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <Reveal className="max-w-2xl mb-16">
            <p className="text-[11px] uppercase tracking-editorial text-olive font-semibold mb-3">
              OUR VALUES
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-charcoal leading-[1.08]">
              Principles that shape how we cook, host, and grow.
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-stone">
            {BRAND_VALUES.map((val, idx) => (
              <Reveal
                key={val.number}
                delay={idx * 70}
                className="p-8 sm:p-12 border-r border-b border-stone bg-ivory/70 flex flex-col justify-between space-y-8"
              >
                <span className="font-serif text-3xl text-terracotta">{val.number}</span>
                <div className="space-y-3">
                  <h3 className="font-serif text-3xl sm:text-[34px] text-charcoal leading-snug">
                    {val.title}
                  </h3>
                  <p className="text-[15px] text-muted leading-relaxed">{val.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach to Growth */}
      <section className="py-24 sm:py-32 bg-forest text-ivory">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal className="lg:col-span-7 space-y-6">
              <p className="text-[11px] uppercase tracking-editorial text-terracotta font-semibold">
                OUR APPROACH TO GROWTH
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-[54px] leading-[1.06]">
                Thoughtful expansion with partners who care about permanence.
              </h2>
              <p className="text-base text-ivory/80 leading-relaxed max-w-2xl">
                We do not measure success by opening as rapidly as possible. Every new HEARTH &amp; FIELD location begins with two essentials: a commercial space with genuine neighborhood character, and an operating partner committed to leading with hospitality every single day.
              </p>
              <p className="text-[15px] text-ivory/75 leading-relaxed max-w-2xl">
                Our central culinary, architectural, and operations studio collaborates closely with franchise partners from early site evaluation through team training and opening service.
              </p>
            </Reveal>

            <Reveal delay={100} className="lg:col-span-5 lg:pl-8 space-y-5 border-t lg:border-t-0 lg:border-l border-ivory/15 pt-8 lg:pt-0">
              <p className="text-xs uppercase tracking-editorial text-ivory/65">
                PARTNERSHIP PATHWAYS
              </p>
              <p className="font-serif text-2xl sm:text-3xl text-ivory leading-snug">
                Explore how we collaborate with regional operators and hospitality leaders across Canada.
              </p>
              <div className="pt-2 flex flex-col sm:flex-row lg:flex-col gap-3">
                <Link
                  to="/franchise"
                  className="group inline-flex items-center justify-between px-6 py-4 bg-ivory text-charcoal text-xs uppercase tracking-editorial hover:bg-linen transition-colors"
                >
                  <span>FRANCHISE OPPORTUNITIES</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/real-estate"
                  className="group inline-flex items-center justify-between px-6 py-4 border border-ivory/35 text-ivory text-xs uppercase tracking-editorial hover:border-ivory transition-colors"
                >
                  <span>COMMERCIAL REAL ESTATE</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="py-24 sm:py-28 bg-ivory">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 text-center">
          <Reveal className="max-w-2xl mx-auto space-y-6">
            <p className="text-[11px] uppercase tracking-editorial text-olive font-semibold">
              JOIN THE COLLECTIVE
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-charcoal leading-[1.05]">
              There’s more to the story.
              <br />
              Come be part of it.
            </h2>
            <div className="pt-3">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-3 px-8 py-4 bg-olive text-white text-xs uppercase tracking-editorial hover:bg-olive-dark transition-colors"
              >
                <span>CONNECT WITH US</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
