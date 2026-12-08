import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowRight, Check, CheckCircle2 } from 'lucide-react';
import { Reveal } from '../../components/animations/Reveal';
import { EditorialImage } from '../../components/ui/EditorialImage';
import {
  DocumentUploadDemo,
  SimulatedFile,
} from '../../components/uploads/DocumentUploadDemo';
import { CANADIAN_PROVINCES } from '../../data/navigation';
import {
  REAL_ESTATE_CATEGORIES,
  REAL_ESTATE_CHECKLIST,
} from '../../data/content';
import { generateDemoReference } from '../../lib/utils';

const propertySchema = z.object({
  // Contact Info
  fullName: z.string().min(2, 'Please enter your full name.'),
  company: z.string().min(2, 'Please enter your brokerage, landlord, or firm name.'),
  email: z.string().email('Please enter a valid email address.'),
  phone: z.string().min(7, 'Please enter a contact telephone number.'),
  role: z.string().min(1, 'Please select your capacity.'),

  // Property Info
  propertyName: z.string().min(2, 'Please enter a building or project name.'),
  propertyAddress: z.string().min(4, 'Please enter the street address or intersection.'),
  city: z.string().min(2, 'Please enter the city.'),
  province: z.string().min(2, 'Please select a province.'),
  postalCode: z.string().min(3, 'Please enter a postal code or FSA.'),
  propertyType: z.string().min(1, 'Please select the property format.'),
  availableArea: z.string().min(2, 'Please indicate approximate available area.'),
  availabilityType: z.string().min(1, 'Please select lease or purchase availability.'),

  // Additional Details
  propertyDescription: z
    .string()
    .min(20, 'Please share key site characteristics (at least 20 characters).'),
  askingTerms: z.string().optional(),
  additionalComments: z.string().optional(),
});

type PropertyFormValues = z.infer<typeof propertySchema>;

interface RealEstatePageProps {
  onOpenSecurityNote: () => void;
}

export const RealEstatePage: React.FC<RealEstatePageProps> = ({ onOpenSecurityNote }) => {
  const [files, setFiles] = useState<SimulatedFile[]>([]);
  const [reviewMode, setReviewMode] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    trigger,
    getValues,
    reset,
    formState: { errors },
  } = useForm<PropertyFormValues>({
    resolver: zodResolver(propertySchema),
    mode: 'onTouched',
    defaultValues: {
      fullName: '',
      company: '',
      email: '',
      phone: '',
      role: '',
      propertyName: '',
      propertyAddress: '',
      city: '',
      province: '',
      postalCode: '',
      propertyType: '',
      availableArea: '',
      availabilityType: '',
      propertyDescription: '',
      askingTerms: '',
      additionalComments: '',
    },
  });

  const handleReview = async () => {
    const valid = await trigger();
    if (valid) {
      setReviewMode(true);
    }
  };

  const onSubmit = () => {
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSubmittedRef(generateDemoReference('CRE'));
    }, 600);
  };

  const inputClass =
    'w-full bg-white border border-stone px-4 py-3 text-sm text-charcoal placeholder:text-muted/60 focus:outline-none focus:border-olive transition-colors';
  const labelClass =
    'block text-xs uppercase tracking-wideLabel text-charcoal font-semibold mb-2';
  const errorClass = 'mt-1.5 text-xs text-terracotta font-medium';

  const vals = getValues();

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="py-16 sm:py-24 bg-ivory border-b border-stone">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal className="lg:col-span-6 space-y-6">
              <p className="text-[11px] uppercase tracking-editorial text-terracotta font-semibold">
                COMMERCIAL REAL ESTATE &amp; SITE ACQUISITIONS
              </p>
              <h1 className="font-serif text-5xl sm:text-6xl lg:text-[72px] leading-[0.98] text-charcoal">
                Have a space
                <br />
                worth discovering?
              </h1>
              <p className="text-base sm:text-lg text-muted leading-relaxed max-w-xl">
                We’re always interested in thoughtfully located spaces that bring great hospitality into growing communities.
              </p>
              <div className="pt-2">
                <a
                  href="#property-submission"
                  className="group inline-flex items-center gap-3 px-7 py-4 bg-olive text-white text-xs uppercase tracking-editorial hover:bg-olive-dark transition-colors"
                >
                  <span>SUBMIT A COMMERCIAL PROPERTY</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </Reveal>

            <Reveal delay={120} className="lg:col-span-6">
              <EditorialImage
                src="/media/images/realestate-storefront.jpg"
                alt="Contemporary architectural commercial storefront with generous daylight glazing"
                aspectClassName="aspect-[16/11]"
                priority
                caption="For landlords, commercial brokers, and mixed-use development partners across Canada."
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Property Requirements Overview */}
      <section className="py-24 sm:py-32 bg-linen border-b border-stone">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-16">
            <Reveal className="lg:col-span-6 space-y-3">
              <p className="text-[11px] uppercase tracking-editorial text-olive font-semibold">
                01 / PROPERTY FORMATS WE CONSIDER
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl text-charcoal leading-[1.06]">
                Architectural character in connected neighborhoods.
              </h2>
            </Reveal>
            <Reveal delay={100} className="lg:col-span-6">
              <p className="text-[15px] text-muted leading-relaxed">
                Suitability depends on overall neighborhood alignment, street visibility, accessibility, patio potential, and mechanical/operational characteristics rather than rigid one-size-fits-all templates. We evaluate both second-generation hospitality spaces and thoughtfully positioned shell developments.
              </p>
            </Reveal>
          </div>

          <div className="divide-y divide-stone border-t border-b border-stone bg-ivory">
            {REAL_ESTATE_CATEGORIES.map((cat, idx) => (
              <Reveal
                key={cat.number}
                delay={idx * 60}
                className="p-7 sm:p-9 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline"
              >
                <div className="md:col-span-2">
                  <span className="font-serif text-3xl text-terracotta">{cat.number}</span>
                </div>
                <div className="md:col-span-4">
                  <h3 className="font-serif text-2xl sm:text-3xl text-charcoal">
                    {cat.title}
                  </h3>
                </div>
                <div className="md:col-span-6">
                  <p className="text-sm sm:text-[15px] text-muted leading-relaxed">
                    {cat.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* What Makes a Location Interesting? — Editorial Checklist */}
      <section className="py-24 sm:py-32 bg-ivory border-b border-stone">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <Reveal className="lg:col-span-5">
              <EditorialImage
                src="/media/images/realestate-exterior.jpg"
                alt="Contemporary urban mixed-use commercial building"
                aspectClassName="aspect-[4/5]"
              />
            </Reveal>

            <Reveal delay={100} className="lg:col-span-7 space-y-8">
              <div className="space-y-3">
                <p className="text-[11px] uppercase tracking-editorial text-terracotta font-semibold">
                  02 / SITE EVALUATION CRITERIA
                </p>
                <h2 className="font-serif text-4xl sm:text-5xl text-charcoal leading-[1.06]">
                  What makes a location interesting to our team?
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                {REAL_ESTATE_CHECKLIST.map((item) => (
                  <div
                    key={item.title}
                    className="border-t border-stone pt-4 space-y-2"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="w-5 h-5 bg-olive/15 text-olive flex items-center justify-center shrink-0">
                        <Check className="w-3.5 h-3.5" />
                      </span>
                      <h3 className="font-serif text-2xl text-charcoal leading-snug">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-muted leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Interactive Property Submission Portal */}
      <section id="property-submission" className="py-24 sm:py-32 bg-linen">
        <div className="max-w-[1100px] mx-auto px-5 sm:px-8 lg:px-12">
          <Reveal className="max-w-2xl mb-12 space-y-3">
            <p className="text-[11px] uppercase tracking-editorial text-olive font-semibold">
              03 / COMMERCIAL PROPERTY SUBMISSION
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-charcoal leading-[1.06]">
              Share a site package for review.
            </h2>
            <p className="text-[15px] text-muted leading-relaxed">
              Landlords, leasing representatives, and commercial brokers may use this demonstration workflow to submit property specifications, floor plans, and site brochures.
            </p>
          </Reveal>

          {submittedRef ? (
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
                  DEMONSTRATION SITE SUBMISSION CONFIRMED
                </p>
                <h3 className="font-serif text-3xl sm:text-4xl text-charcoal">
                  Property submission recorded for {vals.propertyName}.
                </h3>
                <p className="text-sm sm:text-[15px] text-muted leading-relaxed max-w-2xl">
                  Thank you, {vals.fullName} ({vals.company}). Your demonstration package for{' '}
                  <strong className="text-charcoal">
                    {vals.propertyAddress}, {vals.city}, {vals.province}
                  </strong>{' '}
                  was simulated locally under reference{' '}
                  <strong className="text-charcoal">{submittedRef}</strong>. Selected brochures and floor plans were never transmitted off your device.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  reset();
                  setFiles([]);
                  setReviewMode(false);
                  setSubmittedRef(null);
                }}
                className="px-6 py-3.5 bg-olive text-white text-xs uppercase tracking-editorial hover:bg-olive-dark transition-colors"
              >
                Submit Another Property
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="bg-ivory border border-stone p-6 sm:p-10 lg:p-12 space-y-10"
            >
              {!reviewMode ? (
                <>
                  {/* Group 1: Contact Information */}
                  <div className="space-y-6">
                    <h3 className="font-serif text-2xl sm:text-3xl text-charcoal border-b border-stone pb-3">
                      01 · Representative Contact Information
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="re-name" className={labelClass}>
                          Full Name *
                        </label>
                        <input
                          id="re-name"
                          type="text"
                          placeholder="e.g., Marcus Vance"
                          className={inputClass}
                          {...register('fullName')}
                        />
                        {errors.fullName && (
                          <p className={errorClass}>{errors.fullName.message}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="re-company" className={labelClass}>
                          Company / Brokerage / Ownership *
                        </label>
                        <input
                          id="re-company"
                          type="text"
                          placeholder="Organization name"
                          className={inputClass}
                          {...register('company')}
                        />
                        {errors.company && (
                          <p className={errorClass}>{errors.company.message}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                      <div>
                        <label htmlFor="re-email" className={labelClass}>
                          Email *
                        </label>
                        <input
                          id="re-email"
                          type="email"
                          placeholder="broker@firm.example"
                          className={inputClass}
                          {...register('email')}
                        />
                        {errors.email && (
                          <p className={errorClass}>{errors.email.message}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="re-phone" className={labelClass}>
                          Phone *
                        </label>
                        <input
                          id="re-phone"
                          type="tel"
                          placeholder="(416) 555-0171"
                          className={inputClass}
                          {...register('phone')}
                        />
                        {errors.phone && (
                          <p className={errorClass}>{errors.phone.message}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="re-role" className={labelClass}>
                          Role *
                        </label>
                        <select
                          id="re-role"
                          className={inputClass}
                          {...register('role')}
                        >
                          <option value="">Select role</option>
                          <option value="Property Owner / Landlord">
                            Property Owner / Landlord
                          </option>
                          <option value="Listing Broker / Agent">
                            Listing Broker / Agent
                          </option>
                          <option value="Developer / Asset Manager">
                            Developer / Asset Manager
                          </option>
                          <option value="Prospective Franchise Partner">
                            Prospective Franchise Partner
                          </option>
                        </select>
                        {errors.role && (
                          <p className={errorClass}>{errors.role.message}</p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Group 2: Property Information */}
                  <div className="space-y-6">
                    <h3 className="font-serif text-2xl sm:text-3xl text-charcoal border-b border-stone pb-3">
                      02 · Property Specifications
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="re-propName" className={labelClass}>
                          Property / Project Name *
                        </label>
                        <input
                          id="re-propName"
                          type="text"
                          placeholder="e.g., The Foundry Corner Retail"
                          className={inputClass}
                          {...register('propertyName')}
                        />
                        {errors.propertyName && (
                          <p className={errorClass}>{errors.propertyName.message}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="re-address" className={labelClass}>
                          Property Address *
                        </label>
                        <input
                          id="re-address"
                          type="text"
                          placeholder="Street address or major intersection"
                          className={inputClass}
                          {...register('propertyAddress')}
                        />
                        {errors.propertyAddress && (
                          <p className={errorClass}>{errors.propertyAddress.message}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                      <div>
                        <label htmlFor="re-city" className={labelClass}>
                          City *
                        </label>
                        <input
                          id="re-city"
                          type="text"
                          placeholder="City"
                          className={inputClass}
                          {...register('city')}
                        />
                        {errors.city && (
                          <p className={errorClass}>{errors.city.message}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="re-province" className={labelClass}>
                          Province *
                        </label>
                        <select
                          id="re-province"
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

                      <div>
                        <label htmlFor="re-postal" className={labelClass}>
                          Postal Code *
                        </label>
                        <input
                          id="re-postal"
                          type="text"
                          placeholder="e.g., M5V 2N8"
                          className={inputClass}
                          {...register('postalCode')}
                        />
                        {errors.postalCode && (
                          <p className={errorClass}>{errors.postalCode.message}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                      <div>
                        <label htmlFor="re-type" className={labelClass}>
                          Property Type *
                        </label>
                        <select
                          id="re-type"
                          className={inputClass}
                          {...register('propertyType')}
                        >
                          <option value="">Select property type</option>
                          <option value="Retail Storefront">Retail Storefront</option>
                          <option value="Mixed-Use Development">
                            Mixed-Use Development
                          </option>
                          <option value="High-Street Corner">High-Street Corner</option>
                          <option value="Shopping / Lifestyle Center">
                            Shopping / Lifestyle Center
                          </option>
                          <option value="New Commercial Development">
                            New Commercial Development
                          </option>
                        </select>
                        {errors.propertyType && (
                          <p className={errorClass}>{errors.propertyType.message}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="re-area" className={labelClass}>
                          Available Area (Approx.) *
                        </label>
                        <input
                          id="re-area"
                          type="text"
                          placeholder="e.g., 3,800 sq. ft. + 750 sq. ft. patio"
                          className={inputClass}
                          {...register('availableArea')}
                        />
                        {errors.availableArea && (
                          <p className={errorClass}>{errors.availableArea.message}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="re-avail" className={labelClass}>
                          Lease or Purchase Availability *
                        </label>
                        <select
                          id="re-avail"
                          className={inputClass}
                          {...register('availabilityType')}
                        >
                          <option value="">Select availability</option>
                          <option value="Long-Term Commercial Lease">
                            Long-Term Commercial Lease
                          </option>
                          <option value="Purchase Opportunity">
                            Purchase Opportunity
                          </option>
                          <option value="Lease or Purchase Considered">
                            Lease or Purchase Considered
                          </option>
                        </select>
                        {errors.availabilityType && (
                          <p className={errorClass}>
                            {errors.availabilityType.message}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Group 3: Additional Details & Multi-Document Upload */}
                  <div className="space-y-6">
                    <h3 className="font-serif text-2xl sm:text-3xl text-charcoal border-b border-stone pb-3">
                      03 · Site Context &amp; Supporting Documents
                    </h3>

                    <div>
                      <label htmlFor="re-desc" className={labelClass}>
                        Brief Property Description *
                      </label>
                      <textarea
                        id="re-desc"
                        rows={4}
                        placeholder="Describe ceiling heights, window frontage, patio orientation, venting infrastructure, neighboring co-tenants, and possession timing..."
                        className={inputClass}
                        {...register('propertyDescription')}
                      />
                      {errors.propertyDescription && (
                        <p className={errorClass}>
                          {errors.propertyDescription.message}
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="re-rent" className={labelClass}>
                          Asking Rent or Purchase Information (Optional)
                        </label>
                        <input
                          id="re-rent"
                          type="text"
                          placeholder="Optional commercial guidance"
                          className={inputClass}
                          {...register('askingTerms')}
                        />
                      </div>

                      <div>
                        <label htmlFor="re-notes" className={labelClass}>
                          Additional Comments (Optional)
                        </label>
                        <input
                          id="re-notes"
                          type="text"
                          placeholder="Additional context or timing notes"
                          className={inputClass}
                          {...register('additionalComments')}
                        />
                      </div>
                    </div>

                    <DocumentUploadDemo
                      label="Brochure, Floor Plan & Property Photographs (Multiple Files Supported)"
                      multiple
                      files={files}
                      onChange={setFiles}
                      onOpenSecurityNote={onOpenSecurityNote}
                    />
                  </div>

                  <div className="pt-6 border-t border-stone flex justify-end">
                    <button
                      type="button"
                      onClick={handleReview}
                      className="inline-flex items-center gap-3 px-8 py-4 bg-olive text-white text-xs uppercase tracking-editorial hover:bg-olive-dark transition-colors"
                    >
                      <span>Review Property Submission</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </>
              ) : (
                <div className="space-y-6">
                  <div className="bg-linen/60 border border-stone p-6 sm:p-8 space-y-5 text-sm">
                    <p className="text-[11px] uppercase tracking-editorial text-olive font-semibold">
                      REVIEW COMMERCIAL SITE SUBMISSION
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <span className="text-xs text-muted block">Submitted By</span>
                        <span className="font-medium text-charcoal">
                          {vals.fullName} — {vals.company} ({vals.role})
                        </span>
                      </div>
                      <div>
                        <span className="text-xs text-muted block">Contact</span>
                        <span className="font-medium text-charcoal">
                          {vals.email} · {vals.phone}
                        </span>
                      </div>
                      <div>
                        <span className="text-xs text-muted block">Property</span>
                        <span className="font-medium text-charcoal">
                          {vals.propertyName} — {vals.propertyAddress}, {vals.city},{' '}
                          {vals.province} {vals.postalCode}
                        </span>
                      </div>
                      <div>
                        <span className="text-xs text-muted block">Format &amp; Area</span>
                        <span className="font-medium text-charcoal">
                          {vals.propertyType} · {vals.availableArea} ({vals.availabilityType})
                        </span>
                      </div>
                    </div>

                    <div>
                      <span className="text-xs text-muted block">Site Description</span>
                      <p className="text-charcoal mt-0.5">{vals.propertyDescription}</p>
                    </div>

                    {vals.askingTerms && (
                      <div>
                        <span className="text-xs text-muted block">Asking Guidance</span>
                        <p className="text-charcoal">{vals.askingTerms}</p>
                      </div>
                    )}

                    <div>
                      <span className="text-xs text-muted block">
                        Selected Documents (Local Browser Memory Only)
                      </span>
                      <p className="text-olive font-medium">
                        {files.length > 0
                          ? files.map((f) => f.name).join(', ')
                          : 'No documents attached'}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => setReviewMode(false)}
                      className="px-6 py-3.5 border border-stone text-xs uppercase tracking-editorial text-charcoal hover:border-charcoal"
                    >
                      Edit Property Details
                    </button>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center gap-3 px-8 py-4 bg-olive text-white text-xs uppercase tracking-editorial hover:bg-olive-dark transition-colors disabled:opacity-60"
                    >
                      <span>
                        {submitting
                          ? 'Simulating Submission...'
                          : 'Confirm & Submit Property'}
                      </span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </form>
          )}
        </div>
      </section>
    </div>
  );
};
