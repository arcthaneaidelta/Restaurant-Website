import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { Reveal } from '../../components/animations/Reveal';
import { EditorialImage } from '../../components/ui/EditorialImage';
import { generateDemoReference } from '../../lib/utils';

const contactSchema = z.object({
  fullName: z.string().min(2, 'Please enter your full name.'),
  email: z.string().email('Please enter a valid email address.'),
  phone: z.string().optional(),
  inquiryType: z.string().min(1, 'Please select an inquiry type.'),
  subject: z
    .string()
    .min(3, 'Please enter a brief subject.')
    .max(100, 'Subject must be 100 characters or fewer.'),
  message: z
    .string()
    .min(15, 'Please share at least 15 characters so we can route your note.')
    .max(1000, 'Message must be 1,000 characters or fewer.'),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export const ContactPage: React.FC = () => {
  const [submitting, setSubmitting] = useState(false);
  const [reference, setReference] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    getValues,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    mode: 'onTouched',
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      inquiryType: 'General Inquiries',
      subject: '',
      message: '',
    },
  });

  const messageValue = watch('message') || '';

  const onSubmit = () => {
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setReference(generateDemoReference('CNT'));
    }, 500);
  };

  const inputClass =
    'w-full bg-white border border-stone px-4 py-3 text-sm text-charcoal placeholder:text-muted/60 focus:outline-none focus:border-olive transition-colors';
  const labelClass =
    'block text-xs uppercase tracking-wideLabel text-charcoal font-semibold mb-2';
  const errorClass = 'mt-1.5 text-xs text-terracotta font-medium';

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="py-16 sm:py-24 bg-ivory border-b border-stone">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <Reveal className="max-w-3xl space-y-5">
            <p className="text-[11px] uppercase tracking-editorial text-terracotta font-semibold">
              CONTACT HEARTH &amp; FIELD
            </p>
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-[74px] leading-[0.98] text-charcoal">
              Let’s start
              <br />
              a conversation.
            </h1>
            <p className="text-base sm:text-lg text-muted leading-relaxed max-w-xl">
              Have a question, an idea, or an opportunity in mind? We’d love to hear from you.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Contact Categories Directory */}
      <section className="py-16 sm:py-20 bg-linen border-b border-stone">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <Reveal className="mb-10">
            <p className="text-[11px] uppercase tracking-editorial text-olive font-semibold">
              DEDICATED PATHWAYS
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 border-t border-l border-stone bg-ivory">
            {[
              {
                title: 'General Inquiries',
                detail: 'Dining questions, guest feedback, and press requests.',
                to: '#general-contact-form',
                isAnchor: true,
              },
              {
                title: 'Franchise Opportunities',
                detail: 'Multi-step partnership qualification & market discussions.',
                to: '/franchise#franchise-inquiry',
                isAnchor: false,
              },
              {
                title: 'Careers',
                detail: 'Current culinary, dining room, and leadership openings.',
                to: '/careers',
                isAnchor: false,
              },
              {
                title: 'Commercial Real Estate',
                detail: 'Storefront, mixed-use, and broker site submissions.',
                to: '/real-estate#property-submission',
                isAnchor: false,
              },
              {
                title: 'Community Partnerships',
                detail: 'Local events, charities, and neighborhood initiatives.',
                to: '/community#community-inquiry',
                isAnchor: false,
              },
            ].map((route) =>
              route.isAnchor ? (
                <a
                  key={route.title}
                  href={route.to}
                  className="group p-6 border-r border-b border-stone hover:bg-linen transition-colors flex flex-col justify-between space-y-6"
                >
                  <div>
                    <h2 className="font-serif text-2xl text-charcoal group-hover:text-olive transition-colors">
                      {route.title}
                    </h2>
                    <p className="mt-2 text-xs text-muted leading-relaxed">
                      {route.detail}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-editorial text-charcoal font-semibold">
                    <span>Write Below</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </a>
              ) : (
                <Link
                  key={route.title}
                  to={route.to}
                  className="group p-6 border-r border-b border-stone hover:bg-linen transition-colors flex flex-col justify-between space-y-6"
                >
                  <div>
                    <h2 className="font-serif text-2xl text-charcoal group-hover:text-olive transition-colors">
                      {route.title}
                    </h2>
                    <p className="mt-2 text-xs text-muted leading-relaxed">
                      {route.detail}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-editorial text-olive font-semibold">
                    <span>Visit Portal</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              )
            )}
          </div>
        </div>
      </section>

      {/* Contact Form + Illustrative Support Office Info */}
      <section
        id="general-contact-form"
        className="py-24 sm:py-32 bg-ivory border-b border-stone"
      >
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Illustrative Corporate Info */}
            <Reveal className="lg:col-span-5 space-y-8">
              <div className="space-y-3">
                <p className="text-[11px] uppercase tracking-editorial text-olive font-semibold">
                  NATIONAL SUPPORT STUDIO
                </p>
                <h2 className="font-serif text-4xl text-charcoal leading-[1.08]">
                  Direct corporate communication.
                </h2>
                <p className="text-sm text-muted leading-relaxed">
                  All contact details below are clearly labeled illustrative demonstration details created for the HEARTH &amp; FIELD concept website.
                </p>
              </div>

              <div className="space-y-6 border-t border-stone pt-6 text-sm">
                <div>
                  <span className="text-[10px] uppercase tracking-editorial text-terracotta font-semibold block mb-1">
                    EASTERN CANADA STUDIO (ILLUSTRATIVE)
                  </span>
                  <p className="text-charcoal font-medium">
                    Suite 400 — 180 Wellington Oaks Lane, Toronto, ON M5V 0A9
                  </p>
                  <p className="text-muted mt-0.5">(416) 555-0100 · hello@hearthandfield.example</p>
                </div>

                <div>
                  <span className="text-[10px] uppercase tracking-editorial text-terracotta font-semibold block mb-1">
                    WESTERN CANADA STUDIO (ILLUSTRATIVE)
                  </span>
                  <p className="text-charcoal font-medium">
                    Suite 210 — 1120 Cambie Timber Way, Vancouver, BC V6B 0B5
                  </p>
                  <p className="text-muted mt-0.5">(604) 555-0115 · west@hearthandfield.example</p>
                </div>

                <div>
                  <span className="text-[10px] uppercase tracking-editorial text-terracotta font-semibold block mb-1">
                    RESTAURANT RESERVATIONS &amp; HOURS
                  </span>
                  <p className="text-muted leading-relaxed">
                    Looking for dining hours or directions to an individual dining room? Visit our{' '}
                    <Link to="/locations" className="text-olive underline hover:text-charcoal">
                      Locations Explorer
                    </Link>
                    .
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Right Validated Contact Form */}
            <Reveal delay={100} className="lg:col-span-7">
              {reference ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="bg-linen border border-stone p-8 sm:p-12 space-y-6"
                >
                  <div className="w-12 h-12 bg-olive/15 border border-olive/30 flex items-center justify-center text-olive">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div className="space-y-2">
                    <p className="text-[11px] uppercase tracking-editorial text-olive font-semibold">
                      DEMONSTRATION MESSAGE CONFIRMED
                    </p>
                    <h3 className="font-serif text-3xl sm:text-4xl text-charcoal">
                      Thank you for your note, {getValues('fullName')}.
                    </h3>
                    <p className="text-sm sm:text-[15px] text-muted leading-relaxed">
                      Your demonstration message under{' '}
                      <strong className="text-charcoal">{getValues('inquiryType')}</strong>{' '}
                      (Reference: <strong className="text-charcoal">{reference}</strong>) was validated locally. Because this is a frontend-only concept platform, no email was dispatched.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      reset();
                      setReference(null);
                    }}
                    className="px-6 py-3.5 bg-olive text-white text-xs uppercase tracking-editorial hover:bg-olive-dark transition-colors"
                  >
                    Send Another Demo Message
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit(onSubmit)}
                  noValidate
                  className="bg-linen/70 border border-stone p-6 sm:p-10 space-y-6"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="cnt-name" className={labelClass}>
                        Full Name *
                      </label>
                      <input
                        id="cnt-name"
                        type="text"
                        placeholder="Your full name"
                        className={inputClass}
                        {...register('fullName')}
                      />
                      {errors.fullName && (
                        <p className={errorClass}>{errors.fullName.message}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="cnt-email" className={labelClass}>
                        Email Address *
                      </label>
                      <input
                        id="cnt-email"
                        type="email"
                        placeholder="you@example.ca"
                        className={inputClass}
                        {...register('email')}
                      />
                      {errors.email && (
                        <p className={errorClass}>{errors.email.message}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="cnt-phone" className={labelClass}>
                        Phone (Optional)
                      </label>
                      <input
                        id="cnt-phone"
                        type="tel"
                        placeholder="(416) 555-0142"
                        className={inputClass}
                        {...register('phone')}
                      />
                    </div>

                    <div>
                      <label htmlFor="cnt-type" className={labelClass}>
                        Inquiry Type *
                      </label>
                      <select
                        id="cnt-type"
                        className={inputClass}
                        {...register('inquiryType')}
                      >
                        <option value="General Inquiries">General Inquiries</option>
                        <option value="Franchise Opportunities">
                          Franchise Opportunities
                        </option>
                        <option value="Careers & Recruitment">Careers &amp; Recruitment</option>
                        <option value="Commercial Real Estate">
                          Commercial Real Estate
                        </option>
                        <option value="Community Partnerships">
                          Community Partnerships
                        </option>
                        <option value="Media & Press">Media &amp; Press</option>
                      </select>
                      {errors.inquiryType && (
                        <p className={errorClass}>{errors.inquiryType.message}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="cnt-subject" className={labelClass}>
                      Subject *
                    </label>
                    <input
                      id="cnt-subject"
                      type="text"
                      maxLength={100}
                      placeholder="How can our team assist?"
                      className={inputClass}
                      {...register('subject')}
                    />
                    {errors.subject && (
                      <p className={errorClass}>{errors.subject.message}</p>
                    )}
                  </div>

                  <div>
                    <div className="flex items-baseline justify-between mb-2">
                      <label htmlFor="cnt-message" className="text-xs uppercase tracking-wideLabel text-charcoal font-semibold">
                        Message *
                      </label>
                      <span className="text-[11px] text-muted">
                        {messageValue.length} / 1000
                      </span>
                    </div>
                    <textarea
                      id="cnt-message"
                      rows={5}
                      maxLength={1000}
                      placeholder="Share your question, context, or preferred city..."
                      className={inputClass}
                      {...register('message')}
                    />
                    {errors.message && (
                      <p className={errorClass}>{errors.message.message}</p>
                    )}
                  </div>

                  <div className="pt-3 border-t border-stone flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-[11px] text-muted">
                      Frontend demonstration form — validated locally in your browser.
                    </p>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-olive text-white text-xs uppercase tracking-editorial hover:bg-olive-dark transition-colors disabled:opacity-60"
                    >
                      <span>{submitting ? 'Simulating...' : 'Send Message'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </form>
              )}
            </Reveal>
          </div>
        </div>
      </section>

      {/* Final Visual Section */}
      <section className="py-20 sm:py-24 bg-ivory">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <EditorialImage
                src="/media/images/contact-hospitality.jpg"
                alt="Warm hospitality table setting welcoming guests"
                aspectClassName="aspect-[16/9]"
              />
            </div>
            <div className="lg:col-span-5 space-y-4">
              <span className="text-[11px] uppercase tracking-editorial text-terracotta font-semibold">
                EVERY TABLE HAS ROOM
              </span>
              <p className="font-serif text-3xl sm:text-4xl text-charcoal leading-snug">
                “Good hospitality begins long before a plate reaches the table—it starts with listening well.”
              </p>
              <p className="text-sm text-muted">
                — HEARTH &amp; FIELD Hospitality Collective
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
