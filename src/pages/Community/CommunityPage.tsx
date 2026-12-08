import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Reveal } from '../../components/animations/Reveal';
import { EditorialImage } from '../../components/ui/EditorialImage';
import {
  DocumentUploadDemo,
  SimulatedFile,
} from '../../components/uploads/DocumentUploadDemo';
import { CANADIAN_PROVINCES } from '../../data/navigation';
import { COMMUNITY_CATEGORIES } from '../../data/content';
import { generateDemoReference } from '../../lib/utils';

const communitySchema = z.object({
  organizationName: z.string().min(2, 'Please enter your organization or group name.'),
  contactPerson: z.string().min(2, 'Please enter a contact person.'),
  email: z.string().email('Please enter a valid email address.'),
  phone: z.string().min(7, 'Please enter a valid contact phone number.'),
  partnershipCategory: z.string().min(1, 'Please select a partnership category.'),
  city: z.string().min(2, 'Please enter your city.'),
  province: z.string().min(2, 'Please select a province.'),
  website: z
    .string()
    .optional()
    .refine(
      (val) => !val || /^https?:\/\/.+\..+/.test(val),
      'If provided, please include http:// or https://'
    ),
  description: z
    .string()
    .min(25, 'Please share a brief overview of your initiative (at least 25 characters).'),
});

type CommunityFormValues = z.infer<typeof communitySchema>;

interface CommunityPageProps {
  onOpenSecurityNote: () => void;
}

export const CommunityPage: React.FC<CommunityPageProps> = ({ onOpenSecurityNote }) => {
  const [files, setFiles] = useState<SimulatedFile[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [reference, setReference] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    getValues,
    formState: { errors },
  } = useForm<CommunityFormValues>({
    resolver: zodResolver(communitySchema),
    mode: 'onTouched',
  });

  const onSubmit = () => {
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setReference(generateDemoReference('COM'));
    }, 550);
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
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal className="lg:col-span-6 space-y-6">
              <p className="text-[11px] uppercase tracking-editorial text-terracotta font-semibold">
                COMMUNITY PARTNERSHIPS
              </p>
              <h1 className="font-serif text-5xl sm:text-6xl lg:text-[74px] leading-[0.98] text-charcoal">
                Better together.
                <br />
                Always.
              </h1>
              <p className="text-base sm:text-lg text-muted leading-relaxed max-w-xl">
                We believe restaurants can be more than places to eat. They can become part of something bigger.
              </p>
              <div className="pt-2">
                <a
                  href="#community-inquiry"
                  className="group inline-flex items-center gap-3 px-7 py-4 bg-olive text-white text-xs uppercase tracking-editorial hover:bg-olive-dark transition-colors"
                >
                  <span>PROPOSE A COLLABORATION</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </Reveal>

            <Reveal delay={120} className="lg:col-span-6">
              <EditorialImage
                src="/media/images/community-table.jpg"
                alt="Neighbors gathered around a warm community table"
                aspectClassName="aspect-[16/11]"
                priority
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Community Philosophy — Deep Forest Storytelling */}
      <section className="py-20 sm:py-24 bg-forest text-ivory">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-baseline">
            <div className="lg:col-span-4">
              <span className="text-[11px] uppercase tracking-editorial text-terracotta font-semibold">
                OUR NEIGHBORHOOD APPROACH
              </span>
            </div>
            <div className="lg:col-span-8 space-y-5">
              <h2 className="font-serif text-3xl sm:text-5xl leading-[1.1] text-ivory">
                A neighborhood restaurant thrives only when the neighborhood around it thrives.
              </h2>
              <p className="text-base text-ivory/80 leading-relaxed max-w-3xl">
                At HEARTH &amp; FIELD, local engagement is led directly by our restaurant general managers and regional franchise partners—focusing on practical, human-scale collaborations around food literacy, civic culture, and welcoming gathering spaces.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Four Editorial Partnership Categories */}
      <section className="py-24 sm:py-32 bg-ivory border-b border-stone">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 space-y-20 sm:space-y-24">
          {COMMUNITY_CATEGORIES.map((cat, idx) => (
            <Reveal
              key={cat.number}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
            >
              <div
                className={`lg:col-span-6 ${
                  idx % 2 === 1 ? 'lg:order-2' : ''
                }`}
              >
                <EditorialImage
                  src={cat.image}
                  alt={cat.title}
                  aspectClassName="aspect-[16/10]"
                />
              </div>

              <div
                className={`lg:col-span-6 space-y-4 ${
                  idx % 2 === 1 ? 'lg:order-1' : ''
                }`}
              >
                <div className="flex items-center gap-3 text-[11px] uppercase tracking-editorial">
                  <span className="text-terracotta font-semibold">{cat.number}</span>
                  <span className="text-stone">/</span>
                  <span className="text-olive font-semibold">{cat.subtitle}</span>
                </div>
                <h3 className="font-serif text-3xl sm:text-4xl text-charcoal">
                  {cat.title}
                </h3>
                <p className="text-[15px] sm:text-base text-muted leading-relaxed">
                  {cat.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Partnership Inquiry Form */}
      <section id="community-inquiry" className="py-24 sm:py-32 bg-linen">
        <div className="max-w-[1040px] mx-auto px-5 sm:px-8 lg:px-12">
          <Reveal className="max-w-2xl mb-12 space-y-3">
            <p className="text-[11px] uppercase tracking-editorial text-olive font-semibold">
              PARTNERSHIP INQUIRY
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-charcoal leading-[1.06]">
              Share a local initiative with our team.
            </h2>
            <p className="text-[15px] text-muted leading-relaxed">
              Tell us about your organization, event timeline, and how HEARTH &amp; FIELD might thoughtfully participate.
            </p>
          </Reveal>

          {reference ? (
            <div
              role="status"
              aria-live="polite"
              className="bg-ivory border border-stone p-8 sm:p-12 space-y-6"
            >
              <div className="w-12 h-12 bg-olive/15 border border-olive/30 flex items-center justify-center text-olive">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <p className="text-[11px] uppercase tracking-editorial text-olive font-semibold">
                  DEMONSTRATION SUBMISSION RECEIVED
                </p>
                <h3 className="font-serif text-3xl sm:text-4xl text-charcoal">
                  Thank you for reaching out on behalf of {getValues('organizationName')}.
                </h3>
                <p className="text-sm sm:text-[15px] text-muted leading-relaxed max-w-2xl">
                  Your community partnership inquiry (Illustrative Reference:{' '}
                  <strong className="text-charcoal">{reference}</strong>) has been simulated locally. No external message or document upload was transmitted.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  reset();
                  setFiles([]);
                  setReference(null);
                }}
                className="px-6 py-3.5 bg-olive text-white text-xs uppercase tracking-editorial hover:bg-olive-dark transition-colors"
              >
                Submit Another Inquiry
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="bg-ivory border border-stone p-6 sm:p-10 lg:p-12 space-y-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="com-org" className={labelClass}>
                    Organization Name *
                  </label>
                  <input
                    id="com-org"
                    type="text"
                    placeholder="e.g., West End Community Table Society"
                    className={inputClass}
                    {...register('organizationName')}
                  />
                  {errors.organizationName && (
                    <p className={errorClass}>{errors.organizationName.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="com-person" className={labelClass}>
                    Contact Person *
                  </label>
                  <input
                    id="com-person"
                    type="text"
                    placeholder="Full name"
                    className={inputClass}
                    {...register('contactPerson')}
                  />
                  {errors.contactPerson && (
                    <p className={errorClass}>{errors.contactPerson.message}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="com-email" className={labelClass}>
                    Email Address *
                  </label>
                  <input
                    id="com-email"
                    type="email"
                    placeholder="contact@organization.example"
                    className={inputClass}
                    {...register('email')}
                  />
                  {errors.email && <p className={errorClass}>{errors.email.message}</p>}
                </div>

                <div>
                  <label htmlFor="com-phone" className={labelClass}>
                    Phone Number *
                  </label>
                  <input
                    id="com-phone"
                    type="tel"
                    placeholder="(604) 555-0180"
                    className={inputClass}
                    {...register('phone')}
                  />
                  {errors.phone && <p className={errorClass}>{errors.phone.message}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div>
                  <label htmlFor="com-cat" className={labelClass}>
                    Partnership Category *
                  </label>
                  <select
                    id="com-cat"
                    className={inputClass}
                    {...register('partnershipCategory')}
                  >
                    <option value="">Select category</option>
                    <option value="Local Community Events">Local Community Events</option>
                    <option value="Food and Community Initiatives">
                      Food and Community Initiatives
                    </option>
                    <option value="Local Organizations">Local Organizations</option>
                    <option value="Fundraising and Sponsorship">
                      Fundraising and Sponsorship
                    </option>
                  </select>
                  {errors.partnershipCategory && (
                    <p className={errorClass}>{errors.partnershipCategory.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="com-city" className={labelClass}>
                    City *
                  </label>
                  <input
                    id="com-city"
                    type="text"
                    placeholder="City"
                    className={inputClass}
                    {...register('city')}
                  />
                  {errors.city && <p className={errorClass}>{errors.city.message}</p>}
                </div>

                <div>
                  <label htmlFor="com-province" className={labelClass}>
                    Province *
                  </label>
                  <select
                    id="com-province"
                    className={inputClass}
                    {...register('province')}
                  >
                    <option value="">Select province</option>
                    {CANADIAN_PROVINCES.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                  {errors.province && (
                    <p className={errorClass}>{errors.province.message}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="com-website" className={labelClass}>
                  Organization Website (Optional)
                </label>
                <input
                  id="com-website"
                  type="url"
                  placeholder="https://example.org"
                  className={inputClass}
                  {...register('website')}
                />
                {errors.website && (
                  <p className={errorClass}>{errors.website.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="com-desc" className={labelClass}>
                  Partnership Description *
                </label>
                <textarea
                  id="com-desc"
                  rows={4}
                  placeholder="Describe your program, key dates, and proposed collaboration..."
                  className={inputClass}
                  {...register('description')}
                />
                {errors.description && (
                  <p className={errorClass}>{errors.description.message}</p>
                )}
              </div>

              <DocumentUploadDemo
                label="Supporting Overview or Event Brief (Optional)"
                files={files}
                onChange={setFiles}
                onOpenSecurityNote={onOpenSecurityNote}
              />

              <div className="pt-4 border-t border-stone flex justify-end">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-3 px-8 py-4 bg-olive text-white text-xs uppercase tracking-editorial hover:bg-olive-dark transition-colors disabled:opacity-60"
                >
                  <span>
                    {submitting ? 'Simulating Submission...' : 'Submit Partnership Inquiry'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};
