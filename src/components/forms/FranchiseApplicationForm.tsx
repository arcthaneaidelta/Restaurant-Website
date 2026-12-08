import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowLeft, ArrowRight, CheckCircle2, Edit3 } from 'lucide-react';
import { CANADIAN_PROVINCES } from '../../data/navigation';
import {
  DocumentUploadDemo,
  SimulatedFile,
} from '../uploads/DocumentUploadDemo';
import { generateDemoReference } from '../../lib/utils';

const franchiseSchema = z.object({
  // Step 1: Personal Information
  fullName: z.string().min(2, 'Please enter your full name.'),
  email: z.string().email('Please enter a valid email address.'),
  phone: z
    .string()
    .min(7, 'Please enter a valid daytime telephone number.'),
  currentCity: z.string().min(2, 'Please enter your current city.'),
  province: z.string().min(2, 'Please select your current province.'),

  // Step 2: Business Background
  currentOccupation: z.string().min(2, 'Please enter your current role or occupation.'),
  businessOwnershipExperience: z
    .string()
    .min(1, 'Please select your business ownership background.'),
  hospitalityExperience: z
    .string()
    .min(1, 'Please select your hospitality background.'),
  professionalBackground: z
    .string()
    .min(20, 'Please share a brief summary (at least 20 characters).'),

  // Step 3: Investment and Location Interests (No sensitive financial account details)
  preferredProvince: z.string().min(2, 'Please select a target province.'),
  preferredCity: z.string().min(2, 'Please enter a preferred city or municipality.'),
  preferredMarket: z.string().min(2, 'Please describe the neighborhood or market type.'),
  investmentReadiness: z
    .string()
    .min(1, 'Please indicate your general readiness timeline.'),
  expectedInvolvement: z
    .string()
    .min(1, 'Please select your anticipated operating involvement.'),

  // Step 4: Additional Information
  interestReason: z
    .string()
    .min(20, 'Please share what draws you to HEARTH & FIELD (at least 20 characters).'),
  additionalComments: z.string().optional(),
  demoAcknowledgement: z.boolean().refine((v) => v === true, {
    message: 'Please confirm understanding that this is a demonstration submission.',
  }),
});

type FranchiseFormValues = z.infer<typeof franchiseSchema>;

const STEP_TITLES = [
  { number: '01', label: 'Personal Information' },
  { number: '02', label: 'Business Background' },
  { number: '03', label: 'Market & Readiness' },
  { number: '04', label: 'Perspective & Documents' },
  { number: '05', label: 'Review & Submit' },
];

const STEP_FIELDS: (keyof FranchiseFormValues)[][] = [
  ['fullName', 'email', 'phone', 'currentCity', 'province'],
  [
    'currentOccupation',
    'businessOwnershipExperience',
    'hospitalityExperience',
    'professionalBackground',
  ],
  [
    'preferredProvince',
    'preferredCity',
    'preferredMarket',
    'investmentReadiness',
    'expectedInvolvement',
  ],
  ['interestReason', 'additionalComments'],
  ['demoAcknowledgement'],
];

interface FranchiseApplicationFormProps {
  onOpenSecurityNote?: () => void;
}

export const FranchiseApplicationForm: React.FC<FranchiseApplicationFormProps> = ({
  onOpenSecurityNote,
}) => {
  const [step, setStep] = useState(0);
  const [files, setFiles] = useState<SimulatedFile[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    trigger,
    getValues,
    reset,
    formState: { errors },
  } = useForm<FranchiseFormValues>({
    resolver: zodResolver(franchiseSchema),
    mode: 'onTouched',
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      currentCity: '',
      province: '',
      currentOccupation: '',
      businessOwnershipExperience: '',
      hospitalityExperience: '',
      professionalBackground: '',
      preferredProvince: '',
      preferredCity: '',
      preferredMarket: '',
      investmentReadiness: '',
      expectedInvolvement: '',
      interestReason: '',
      additionalComments: '',
      demoAcknowledgement: false,
    },
  });

  const handleNext = async () => {
    const valid = await trigger(STEP_FIELDS[step]);
    if (valid) {
      setStep((prev) => Math.min(prev + 1, 4));
    }
  };

  const handleBack = () => {
    setStep((prev) => Math.max(prev - 1, 0));
  };

  const onSubmit = (data: FranchiseFormValues) => {
    void data;
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSubmittedRef(generateDemoReference('FRN'));
    }, 650);
  };

  if (submittedRef) {
    const summary = getValues();
    return (
      <div
        role="status"
        aria-live="polite"
        className="border border-stone bg-ivory p-8 sm:p-12 space-y-6"
      >
        <div className="w-12 h-12 bg-olive/15 border border-olive/30 flex items-center justify-center text-olive">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <div className="space-y-2">
          <p className="text-[11px] uppercase tracking-editorial text-olive font-semibold">
            DEMONSTRATION INQUIRY CONFIRMED
          </p>
          <h3 className="font-serif text-3xl sm:text-4xl text-charcoal">
            Thank you, {summary.fullName}.
          </h3>
          <p className="text-[15px] text-muted leading-relaxed max-w-2xl">
            Your franchise partnership demonstration inquiry for{' '}
            <strong className="text-charcoal font-medium">
              {summary.preferredCity}, {summary.preferredProvince}
            </strong>{' '}
            has been simulated locally. Because this is a frontend-only concept experience, no personal or document data was sent to an external server.
          </p>
        </div>

        <div className="bg-linen border border-stone p-5 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div>
            <span className="uppercase tracking-editorial text-muted block mb-1">
              Illustrative Reference
            </span>
            <span className="font-semibold text-charcoal text-sm">{submittedRef}</span>
          </div>
          <div>
            <span className="uppercase tracking-editorial text-muted block mb-1">
              Target Market
            </span>
            <span className="font-medium text-charcoal text-sm">
              {summary.preferredCity}, {summary.preferredProvince}
            </span>
          </div>
          <div>
            <span className="uppercase tracking-editorial text-muted block mb-1">
              Selected Documents
            </span>
            <span className="font-medium text-charcoal text-sm">
              {files.length > 0 ? `${files.length} file(s) (local only)` : 'None attached'}
            </span>
          </div>
        </div>

        <div className="pt-2 flex flex-wrap items-center gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-olive text-white text-xs uppercase tracking-editorial hover:bg-olive-dark transition-colors"
          >
            <span>Return to Home</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <button
            type="button"
            onClick={() => {
              reset();
              setFiles([]);
              setStep(0);
              setSubmittedRef(null);
            }}
            className="px-6 py-3.5 border border-charcoal text-charcoal text-xs uppercase tracking-editorial hover:bg-charcoal hover:text-ivory transition-colors"
          >
            Start Another Demo Inquiry
          </button>
        </div>
      </div>
    );
  }

  const values = getValues();

  const inputClass =
    'w-full bg-white border border-stone px-4 py-3 text-sm text-charcoal placeholder:text-muted/60 focus:outline-none focus:border-olive transition-colors';
  const labelClass =
    'block text-xs uppercase tracking-wideLabel text-charcoal font-semibold mb-2';
  const errorClass = 'mt-1.5 text-xs text-terracotta font-medium';

  return (
    <div className="border border-stone bg-ivory p-6 sm:p-10 lg:p-12">
      {/* Progress Header */}
      <div className="pb-8 mb-8 border-b border-stone">
        <div className="flex items-center justify-between text-xs text-muted mb-4">
          <span className="uppercase tracking-editorial text-olive font-semibold">
            Step 0{step + 1} of 05 — {STEP_TITLES[step].label}
          </span>
          <span>{Math.round(((step + 1) / 5) * 100)}% Complete</span>
        </div>

        <div className="grid grid-cols-5 gap-2">
          {STEP_TITLES.map((item, idx) => {
            const active = idx === step;
            const completed = idx < step;
            return (
              <button
                key={item.number}
                type="button"
                disabled={idx > step}
                onClick={() => {
                  if (idx < step) setStep(idx);
                }}
                className={`text-left pt-2.5 border-t-2 transition-colors ${
                  active
                    ? 'border-olive text-charcoal'
                    : completed
                    ? 'border-charcoal/60 text-charcoal cursor-pointer hover:border-olive'
                    : 'border-stone text-muted/60 cursor-default'
                }`}
              >
                <span className="block text-[10px] uppercase tracking-editorial font-semibold">
                  {item.number}
                </span>
                <span className="hidden md:block text-xs mt-0.5 truncate">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        {/* STEP 1: Personal Information */}
        {step === 0 && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="fr-fullName" className={labelClass}>
                  Full Name *
                </label>
                <input
                  id="fr-fullName"
                  type="text"
                  placeholder="e.g., Claire Beaumont"
                  className={inputClass}
                  {...register('fullName')}
                />
                {errors.fullName && (
                  <p className={errorClass}>{errors.fullName.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="fr-email" className={labelClass}>
                  Email Address *
                </label>
                <input
                  id="fr-email"
                  type="email"
                  placeholder="claire@example.ca"
                  className={inputClass}
                  {...register('email')}
                />
                {errors.email && <p className={errorClass}>{errors.email.message}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <label htmlFor="fr-phone" className={labelClass}>
                  Phone Number *
                </label>
                <input
                  id="fr-phone"
                  type="tel"
                  placeholder="(416) 555-0199"
                  className={inputClass}
                  {...register('phone')}
                />
                {errors.phone && <p className={errorClass}>{errors.phone.message}</p>}
              </div>

              <div>
                <label htmlFor="fr-currentCity" className={labelClass}>
                  Current City *
                </label>
                <input
                  id="fr-currentCity"
                  type="text"
                  placeholder="e.g., Burlington"
                  className={inputClass}
                  {...register('currentCity')}
                />
                {errors.currentCity && (
                  <p className={errorClass}>{errors.currentCity.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="fr-province" className={labelClass}>
                  Province *
                </label>
                <select
                  id="fr-province"
                  className={inputClass}
                  {...register('province')}
                >
                  <option value="">Select province</option>
                  {CANADIAN_PROVINCES.map((prov) => (
                    <option key={prov} value={prov}>
                      {prov}
                    </option>
                  ))}
                </select>
                {errors.province && (
                  <p className={errorClass}>{errors.province.message}</p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: Business Background */}
        {step === 1 && (
          <div className="space-y-6">
            <div>
              <label htmlFor="fr-occupation" className={labelClass}>
                Current Occupation / Role *
              </label>
              <input
                id="fr-occupation"
                type="text"
                placeholder="e.g., Multi-Unit Hospitality Director / Independent Business Owner"
                className={inputClass}
                {...register('currentOccupation')}
              />
              {errors.currentOccupation && (
                <p className={errorClass}>{errors.currentOccupation.message}</p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="fr-ownership" className={labelClass}>
                  Business Ownership Experience *
                </label>
                <select
                  id="fr-ownership"
                  className={inputClass}
                  {...register('businessOwnershipExperience')}
                >
                  <option value="">Select experience level</option>
                  <option value="Current multi-unit business owner">
                    Current multi-unit business owner
                  </option>
                  <option value="Current or former independent business owner">
                    Current or former independent business owner
                  </option>
                  <option value="Senior executive / P&L operator">
                    Senior executive / P&amp;L operator
                  </option>
                  <option value="First-time prospective owner">
                    First-time prospective owner
                  </option>
                </select>
                {errors.businessOwnershipExperience && (
                  <p className={errorClass}>
                    {errors.businessOwnershipExperience.message}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="fr-hospitality" className={labelClass}>
                  Hospitality Experience *
                </label>
                <select
                  id="fr-hospitality"
                  className={inputClass}
                  {...register('hospitalityExperience')}
                >
                  <option value="">Select hospitality background</option>
                  <option value="Full-service restaurant ownership or leadership">
                    Full-service restaurant ownership or leadership
                  </option>
                  <option value="Food, beverage, or hotel management">
                    Food, beverage, or hotel management
                  </option>
                  <option value="Partnering with an experienced operating GM">
                    Partnering with an experienced operating GM
                  </option>
                  <option value="Transferable guest-focused retail/service leadership">
                    Transferable guest-focused service leadership
                  </option>
                </select>
                {errors.hospitalityExperience && (
                  <p className={errorClass}>{errors.hospitalityExperience.message}</p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="fr-background" className={labelClass}>
                Brief Professional Background *
              </label>
              <textarea
                id="fr-background"
                rows={4}
                placeholder="Summarize your leadership history, team management philosophy, and relevant operating experience..."
                className={inputClass}
                {...register('professionalBackground')}
              />
              {errors.professionalBackground && (
                <p className={errorClass}>{errors.professionalBackground.message}</p>
              )}
            </div>
          </div>
        )}

        {/* STEP 3: Investment and Location Interests */}
        {step === 2 && (
          <div className="space-y-6">
            <div className="bg-linen/80 border border-stone p-4 text-xs text-muted leading-relaxed">
              <strong className="text-charcoal font-semibold">Privacy Note:</strong> Do not enter banking, credit, net-worth account numbers, or confidential financial credentials. This step captures high-level market preference and general operational readiness only.
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="fr-prefProvince" className={labelClass}>
                  Preferred Province *
                </label>
                <select
                  id="fr-prefProvince"
                  className={inputClass}
                  {...register('preferredProvince')}
                >
                  <option value="">Select target province</option>
                  {CANADIAN_PROVINCES.map((prov) => (
                    <option key={prov} value={prov}>
                      {prov}
                    </option>
                  ))}
                </select>
                {errors.preferredProvince && (
                  <p className={errorClass}>{errors.preferredProvince.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="fr-prefCity" className={labelClass}>
                  Preferred City / Municipality *
                </label>
                <input
                  id="fr-prefCity"
                  type="text"
                  placeholder="e.g., Kingston, Victoria, Oakville, Saskatoon"
                  className={inputClass}
                  {...register('preferredCity')}
                />
                {errors.preferredCity && (
                  <p className={errorClass}>{errors.preferredCity.message}</p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="fr-prefMarket" className={labelClass}>
                Preferred Market or Neighborhood Profile *
              </label>
              <input
                id="fr-prefMarket"
                type="text"
                placeholder="e.g., Historic downtown high street, walkable mixed-use village, or inner-suburban dining hub"
                className={inputClass}
                {...register('preferredMarket')}
              />
              {errors.preferredMarket && (
                <p className={errorClass}>{errors.preferredMarket.message}</p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="fr-readiness" className={labelClass}>
                  General Investment &amp; Timeline Readiness *
                </label>
                <select
                  id="fr-readiness"
                  className={inputClass}
                  {...register('investmentReadiness')}
                >
                  <option value="">Select general timeline</option>
                  <option value="Prepared to evaluate opportunities within 6 months">
                    Prepared to evaluate opportunities within 6 months
                  </option>
                  <option value="Exploring 6 to 12 month horizon">
                    Exploring 6 to 12 month horizon
                  </option>
                  <option value="Longer-term planning (12+ months)">
                    Longer-term planning (12+ months)
                  </option>
                </select>
                {errors.investmentReadiness && (
                  <p className={errorClass}>{errors.investmentReadiness.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="fr-involvement" className={labelClass}>
                  Expected Operational Involvement *
                </label>
                <select
                  id="fr-involvement"
                  className={inputClass}
                  {...register('expectedInvolvement')}
                >
                  <option value="">Select involvement model</option>
                  <option value="Hands-on daily Owner-Operator">
                    Hands-on daily Owner-Operator
                  </option>
                  <option value="Operating Partner leading a dedicated GM">
                    Operating Partner leading a dedicated GM
                  </option>
                  <option value="Regional Multi-Unit Hospitality Group">
                    Regional Multi-Unit Hospitality Group
                  </option>
                </select>
                {errors.expectedInvolvement && (
                  <p className={errorClass}>{errors.expectedInvolvement.message}</p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* STEP 4: Additional Information + Document Simulation */}
        {step === 3 && (
          <div className="space-y-6">
            <div>
              <label htmlFor="fr-interestReason" className={labelClass}>
                Why are you interested in HEARTH &amp; FIELD? *
              </label>
              <textarea
                id="fr-interestReason"
                rows={4}
                placeholder="Tell us how our neighborhood dining philosophy aligns with your goals and local community..."
                className={inputClass}
                {...register('interestReason')}
              />
              {errors.interestReason && (
                <p className={errorClass}>{errors.interestReason.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="fr-comments" className={labelClass}>
                Additional Comments (Optional)
              </label>
              <textarea
                id="fr-comments"
                rows={3}
                placeholder="Any existing commercial property leads, operating partners, or scheduling notes..."
                className={inputClass}
                {...register('additionalComments')}
              />
            </div>

            <DocumentUploadDemo
              label="Resume or Supporting Background Overview (Optional)"
              files={files}
              onChange={setFiles}
              onOpenSecurityNote={onOpenSecurityNote}
            />
          </div>
        )}

        {/* STEP 5: Review and Submit */}
        {step === 4 && (
          <div className="space-y-6">
            <div className="border border-stone bg-linen/50 divide-y divide-stone">
              <div className="p-5 flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-[10px] uppercase tracking-editorial text-olive font-semibold">
                    01 · Personal Information
                  </p>
                  <p className="text-sm font-medium text-charcoal">{values.fullName}</p>
                  <p className="text-xs text-muted">
                    {values.email} · {values.phone} · {values.currentCity}, {values.province}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setStep(0)}
                  className="inline-flex items-center gap-1.5 text-xs text-olive hover:text-charcoal"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Edit</span>
                </button>
              </div>

              <div className="p-5 flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-[10px] uppercase tracking-editorial text-olive font-semibold">
                    02 · Business Background
                  </p>
                  <p className="text-sm font-medium text-charcoal">
                    {values.currentOccupation}
                  </p>
                  <p className="text-xs text-muted">
                    {values.businessOwnershipExperience} · {values.hospitalityExperience}
                  </p>
                  <p className="text-xs text-charcoal/85 pt-1">
                    {values.professionalBackground}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="inline-flex items-center gap-1.5 text-xs text-olive hover:text-charcoal"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Edit</span>
                </button>
              </div>

              <div className="p-5 flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-[10px] uppercase tracking-editorial text-olive font-semibold">
                    03 · Market &amp; Readiness
                  </p>
                  <p className="text-sm font-medium text-charcoal">
                    {values.preferredCity}, {values.preferredProvince} — {values.preferredMarket}
                  </p>
                  <p className="text-xs text-muted">
                    {values.investmentReadiness} · {values.expectedInvolvement}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="inline-flex items-center gap-1.5 text-xs text-olive hover:text-charcoal"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Edit</span>
                </button>
              </div>

              <div className="p-5 flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-[10px] uppercase tracking-editorial text-olive font-semibold">
                    04 · Perspective &amp; Documents
                  </p>
                  <p className="text-xs text-charcoal/90">{values.interestReason}</p>
                  {values.additionalComments && (
                    <p className="text-xs text-muted">Note: {values.additionalComments}</p>
                  )}
                  <p className="text-xs text-olive pt-1">
                    Attached files (local simulation):{' '}
                    {files.length > 0 ? files.map((f) => f.name).join(', ') : 'None selected'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="inline-flex items-center gap-1.5 text-xs text-olive hover:text-charcoal"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Edit</span>
                </button>
              </div>
            </div>

            <div className="pt-2">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  className="mt-1 w-4 h-4 accent-[#59664D]"
                  {...register('demoAcknowledgement')}
                />
                <span className="text-xs text-muted leading-relaxed">
                  I confirm the details above and understand this form is an interactive frontend demonstration for HEARTH &amp; FIELD—no confidential inquiry or document is uploaded to a live server.
                </span>
              </label>
              {errors.demoAcknowledgement && (
                <p className={errorClass}>{errors.demoAcknowledgement.message}</p>
              )}
            </div>
          </div>
        )}

        {/* Navigation Controls */}
        <div className="mt-10 pt-6 border-t border-stone flex flex-wrap items-center justify-between gap-4">
          {step > 0 ? (
            <button
              type="button"
              onClick={handleBack}
              className="inline-flex items-center gap-2 px-5 py-3 border border-stone text-xs uppercase tracking-editorial text-charcoal hover:border-charcoal transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Previous Step</span>
            </button>
          ) : (
            <div />
          )}

          {step < 4 ? (
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-olive text-white text-xs uppercase tracking-editorial hover:bg-olive-dark transition-colors"
            >
              <span>Continue</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2.5 px-8 py-4 bg-olive text-white text-xs uppercase tracking-editorial hover:bg-olive-dark transition-colors disabled:opacity-60"
            >
              <span>
                {submitting ? 'Simulating Submission...' : 'Submit Franchise Inquiry'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </form>
    </div>
  );
};
