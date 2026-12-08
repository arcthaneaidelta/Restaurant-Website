import React from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { Reveal } from '../../components/animations/Reveal';
import { EditorialImage } from '../../components/ui/EditorialImage';
import { Accordion } from '../../components/ui/Accordion';
import { FranchiseApplicationForm } from '../../components/forms/FranchiseApplicationForm';
import { FRANCHISE_FAQS, FRANCHISE_PROCESS_STEPS } from '../../data/content';

interface FranchisePageProps {
  onOpenSecurityNote: () => void;
}

export const FranchisePage: React.FC<FranchisePageProps> = ({ onOpenSecurityNote }) => {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="pt-20">
      {/* 9.1 Hero */}
      <section className="py-16 sm:py-24 bg-ivory border-b border-stone">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <Reveal className="lg:col-span-6 space-y-6">
              <div className="flex flex-wrap items-center gap-4 text-[11px] uppercase tracking-editorial">
                <span className="text-terracotta font-semibold">FRANCHISE OPPORTUNITIES</span>
                <span className="text-stone">|</span>
                <span className="text-muted">CANADIAN MARKET EXPANSION</span>
              </div>

              <h1 className="font-serif text-5xl sm:text-6xl lg:text-[72px] leading-[0.98] text-charcoal">
                A great concept.
                <br />
                The right partner.
                <br />
                A shared future.
              </h1>

              <p className="text-base sm:text-lg text-muted leading-relaxed max-w-xl">
                We’re looking for partners who believe great restaurants are built on more than great food.
              </p>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4">
                <button
                  type="button"
                  onClick={() => scrollToSection('franchise-inquiry')}
                  className="group inline-flex items-center justify-center gap-3 px-7 py-4 bg-olive text-white text-xs uppercase tracking-editorial hover:bg-olive-dark transition-colors"
                >
                  <span>START A FRANCHISE INQUIRY</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('opportunity-overview')}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-4 border border-charcoal text-charcoal text-xs uppercase tracking-editorial hover:bg-charcoal hover:text-ivory transition-colors"
                >
                  <span>EXPLORE THE OPPORTUNITY</span>
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
              </div>
            </Reveal>

            <Reveal delay={120} className="lg:col-span-6">
              <EditorialImage
                src="/media/images/franchise-room.jpg"
                alt="HEARTH & FIELD contemporary restaurant dining room"
                aspectClassName="aspect-[4/3]"
                priority
                caption="Architectural consistency and operational clarity designed for proud regional ownership."
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Subtle Editorial Section Jump Bar */}
      <div className="hidden md:block bg-linen border-b border-stone">
        <div className="max-w-[1400px] mx-auto px-8 lg:px-12 py-3.5 flex items-center gap-8 text-[11px] uppercase tracking-editorial text-muted">
          <span className="text-charcoal font-semibold">On this page:</span>
          <button
            type="button"
            onClick={() => scrollToSection('partnership-philosophy')}
            className="hover:text-olive transition-colors"
          >
            01 Philosophy
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('opportunity-overview')}
            className="hover:text-olive transition-colors"
          >
            02 Opportunity Overview
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('franchise-process')}
            className="hover:text-olive transition-colors"
          >
            03 6-Step Process
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('franchise-inquiry')}
            className="hover:text-olive transition-colors"
          >
            04 Inquiry Application
          </button>
        </div>
      </div>

      {/* 9.2 Partnership Philosophy */}
      <section
        id="partnership-philosophy"
        className="py-24 sm:py-28 bg-ivory border-b border-stone"
      >
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <Reveal className="max-w-2xl mb-16">
            <p className="text-[11px] uppercase tracking-editorial text-olive font-semibold mb-3">
              01 / PARTNERSHIP PHILOSOPHY
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-charcoal leading-[1.06]">
              What we look for in a HEARTH &amp; FIELD franchise partner.
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12">
            {[
              {
                num: '01',
                title: 'Shared hospitality values',
                body: 'Operators who take genuine pride in dining room warmth, kitchen culture, and treating team mentorship as the heart of daily performance.',
              },
              {
                num: '02',
                title: 'Strong local understanding',
                body: 'Deep familiarity with your city’s neighborhoods, civic rhythms, local talent pools, and what makes a dining room feel genuinely rooted.',
              },
              {
                num: '03',
                title: 'Long-term business commitment',
                body: 'Stewards focused on building an enduring neighborhood institution over many years, upholding brand integrity through every season.',
              },
            ].map((item, idx) => (
              <Reveal
                key={item.num}
                delay={idx * 80}
                className="border-t border-charcoal pt-6 space-y-4"
              >
                <span className="text-xs uppercase tracking-editorial text-terracotta font-semibold">
                  {item.num}
                </span>
                <h3 className="font-serif text-3xl text-charcoal">{item.title}</h3>
                <p className="text-[15px] text-muted leading-relaxed">{item.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 9.3 Franchise Opportunity Overview (Honest Illustrative Placeholders) */}
      <section
        id="opportunity-overview"
        className="py-24 sm:py-32 bg-linen border-b border-stone"
      >
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
            <Reveal className="lg:col-span-6 space-y-4">
              <p className="text-[11px] uppercase tracking-editorial text-terracotta font-semibold">
                02 / OPPORTUNITY OVERVIEW
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl text-charcoal leading-[1.06]">
                Structured for clarity, operational support, and regional adaptability.
              </h2>
            </Reveal>
            <Reveal delay={100} className="lg:col-span-6">
              <div className="bg-ivory border border-stone p-5 text-xs text-muted leading-relaxed">
                <strong className="text-charcoal font-semibold uppercase tracking-wideLabel block mb-1">
                  Illustrative Disclosure Note
                </strong>
                No guaranteed financial returns, buildout costs, royalty percentages, or profitability representations are published on this demonstration website. Where financial schedules appear in production, verified provincial disclosure documents apply.
              </div>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-stone bg-ivory">
            {[
              {
                label: 'BRAND CONCEPT',
                title: 'Contemporary Canadian Neighborhood Dining',
                detail:
                  'Full-service midday, evening, and weekend dining balancing scratch seasonal cookery, warm architectural interiors, and approachable beverage programs.',
              },
              {
                label: 'TARGET MARKETS',
                title: 'Select Urban & Growing Regional Communities',
                detail:
                  'Priority evaluation across Ontario, British Columbia, Alberta, Quebec, and Atlantic Canadian urban villages and established lifestyle corridors.',
              },
              {
                label: 'RESTAURANT FORMAT',
                title: 'Dining Room, Hearth Bar & Seasonal Patio',
                detail:
                  'Adaptable footprint formats (illustrative spatial program provided during qualification) accommodating main dining, social bar seating, and patio extensions.',
              },
              {
                label: 'LOCATION CONSIDERATIONS',
                title: 'Character Storefronts & Mixed-Use Anchors',
                detail:
                  'Ground-level corner or prominent streetfront bays offering natural daylight, kitchen ventilation feasibility, and convenient transit or parking access.',
              },
              {
                label: 'PARTNERSHIP EXPECTATIONS',
                title: 'Active Leadership & Brand Stewardship',
                detail:
                  'Dedicated operating partner or qualified General Manager completing comprehensive culinary and dining room readiness certification.',
              },
              {
                label: 'COMMERCIAL & INVESTMENT SCHEDULE',
                title: 'Illustrative Placeholder — Shared in Formal Qualification',
                detail:
                  '[Illustrative Schedule Placeholder]: Capital parameters, development timelines, and statutory disclosure packages are reviewed directly with qualified applicants.',
              },
            ].map((spec, idx) => (
              <Reveal
                key={spec.label}
                delay={idx * 50}
                className="p-8 sm:p-10 border-r border-b border-stone space-y-3"
              >
                <span className="text-[10px] uppercase tracking-editorial text-olive font-semibold">
                  {spec.label}
                </span>
                <h3 className="font-serif text-2xl sm:text-[28px] text-charcoal leading-snug">
                  {spec.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed">{spec.detail}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 9.4 Franchise Process — Horizontal Desktop / Vertical Mobile Timeline */}
      <section
        id="franchise-process"
        className="py-24 sm:py-32 bg-forest text-ivory"
      >
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <Reveal className="max-w-2xl mb-16">
            <p className="text-[11px] uppercase tracking-editorial text-terracotta font-semibold mb-3">
              03 / PARTNERSHIP TIMELINE
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl leading-[1.06]">
              A thoughtful, six-stage path from first conversation to opening night.
            </h2>
          </Reveal>

          {/* Horizontal Grid on Desktop, Vertical Timeline on Mobile */}
          <div className="relative grid grid-cols-1 lg:grid-cols-6 gap-8 lg:gap-6">
            {FRANCHISE_PROCESS_STEPS.map((s, idx) => (
              <Reveal
                key={s.step}
                delay={idx * 70}
                className="relative pl-8 lg:pl-0 lg:pt-8 border-l lg:border-l-0 lg:border-t border-ivory/25"
              >
                <span className="absolute -left-[5px] top-1 lg:left-0 lg:-top-[5px] w-2.5 h-2.5 bg-terracotta" />
                <span className="text-xs uppercase tracking-editorial text-terracotta font-semibold block mb-2">
                  {s.step}
                </span>
                <h3 className="font-serif text-2xl text-ivory leading-snug mb-2.5">
                  {s.title}
                </h3>
                <p className="text-xs sm:text-sm text-ivory/75 leading-relaxed">
                  {s.summary}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 9.5 Multi-Step Franchise Application */}
      <section
        id="franchise-inquiry"
        className="py-24 sm:py-32 bg-ivory border-b border-stone"
      >
        <div className="max-w-[1120px] mx-auto px-5 sm:px-8 lg:px-12">
          <Reveal className="max-w-2xl mb-12 space-y-4">
            <p className="text-[11px] uppercase tracking-editorial text-olive font-semibold">
              04 / FRANCHISE PARTNERSHIP INQUIRY
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-charcoal leading-[1.06]">
              Begin a confidential partnership conversation.
            </h2>
            <p className="text-[15px] text-muted leading-relaxed">
              Complete the five-step demonstration inquiry below to preview our applicant qualification workflow, inline validation, document selection simulation, and application review summary.
            </p>
          </Reveal>

          <FranchiseApplicationForm onOpenSecurityNote={onOpenSecurityNote} />
        </div>
      </section>

      {/* Franchise FAQs Accordion */}
      <section className="py-24 sm:py-28 bg-linen">
        <div className="max-w-[1040px] mx-auto px-5 sm:px-8 lg:px-12">
          <Reveal className="mb-12 space-y-3">
            <p className="text-[11px] uppercase tracking-editorial text-terracotta font-semibold">
              FREQUENTLY ASKED QUESTIONS
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-charcoal">
              Common questions from prospective partners.
            </h2>
          </Reveal>
          <Accordion items={FRANCHISE_FAQS} />
        </div>
      </section>
    </div>
  );
};
