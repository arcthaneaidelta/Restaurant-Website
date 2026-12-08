import React, { useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  MapPin,
  RotateCcw,
  Search,
  X,
} from 'lucide-react';
import { Reveal } from '../../components/animations/Reveal';
import { EditorialImage } from '../../components/ui/EditorialImage';
import {
  DocumentUploadDemo,
  SimulatedFile,
} from '../../components/uploads/DocumentUploadDemo';
import {
  CAREER_CATEGORIES,
  CareerOpening,
  JOB_OPENINGS,
} from '../../data/careers';
import { LOCATIONS } from '../../data/locations';
import { generateDemoReference } from '../../lib/utils';

const careerSchema = z.object({
  fullName: z.string().min(2, 'Please enter your full name.'),
  email: z.string().email('Please enter a valid email address.'),
  phone: z.string().min(7, 'Please enter a valid phone number.'),
  position: z.string().min(2, 'Please select or enter the position.'),
  preferredLocation: z.string().min(2, 'Please select your preferred location.'),
  relevantExperience: z
    .string()
    .min(15, 'Please summarize your hospitality or culinary experience (at least 15 characters).'),
  coverLetter: z
    .string()
    .min(20, 'Please include a brief note introducing yourself (at least 20 characters).'),
});

type CareerFormValues = z.infer<typeof careerSchema>;

interface CareersPageProps {
  onOpenSecurityNote: () => void;
}

export const CareersPage: React.FC<CareersPageProps> = ({ onOpenSecurityNote }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('All Departments');
  const [locationFilter, setLocationFilter] = useState('All Locations');
  const [selectedJob, setSelectedJob] = useState<CareerOpening | null>(null);

  const [resumeFiles, setResumeFiles] = useState<SimulatedFile[]>([]);
  const [reviewStep, setReviewStep] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    getValues,
    trigger,
    reset,
    formState: { errors },
  } = useForm<CareerFormValues>({
    resolver: zodResolver(careerSchema),
    mode: 'onTouched',
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      position: JOB_OPENINGS[0].title,
      preferredLocation: JOB_OPENINGS[0].location,
      relevantExperience: '',
      coverLetter: '',
    },
  });

  useEffect(() => {
    if (!selectedJob) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedJob(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleEsc);
    };
  }, [selectedJob]);

  const filteredJobs = useMemo(() => {
    return JOB_OPENINGS.filter((job) => {
      const q = searchQuery.trim().toLowerCase();
      const matchesQ =
        !q ||
        job.title.toLowerCase().includes(q) ||
        job.location.toLowerCase().includes(q) ||
        job.department.toLowerCase().includes(q);
      const matchesDept =
        departmentFilter === 'All Departments' || job.department === departmentFilter;
      const matchesLoc =
        locationFilter === 'All Locations' || job.location === locationFilter;
      return matchesQ && matchesDept && matchesLoc;
    });
  }, [searchQuery, departmentFilter, locationFilter]);

  const uniqueJobLocations = useMemo(
    () => ['All Locations', ...Array.from(new Set(JOB_OPENINGS.map((j) => j.location)))],
    []
  );

  const applyForRole = (job: CareerOpening) => {
    setValue('position', job.title, { shouldValidate: true });
    setValue('preferredLocation', job.location, { shouldValidate: true });
    setSelectedJob(null);
    setSubmittedRef(null);
    setReviewStep(false);
    window.setTimeout(() => {
      document.getElementById('career-application')?.scrollIntoView({ behavior: 'smooth' });
    }, 80);
  };

  const handleProceedToReview = async () => {
    const valid = await trigger();
    if (valid) {
      setReviewStep(true);
    }
  };

  const onSubmit = () => {
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSubmittedRef(generateDemoReference('CAR'));
    }, 550);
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
                CAREERS AT HEARTH &amp; FIELD
              </p>
              <h1 className="font-serif text-5xl sm:text-6xl lg:text-[74px] leading-[0.98] text-charcoal">
                Good people make
                <br />
                great places.
              </h1>
              <p className="text-base sm:text-lg text-muted leading-relaxed max-w-xl">
                We’re always looking for people who bring energy, care, and genuine hospitality to the table.
              </p>
              <div className="pt-2 flex flex-wrap gap-4">
                <a
                  href="#open-positions"
                  className="group inline-flex items-center gap-3 px-7 py-4 bg-olive text-white text-xs uppercase tracking-editorial hover:bg-olive-dark transition-colors"
                >
                  <span>VIEW OPEN POSITIONS</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a
                  href="#career-application"
                  className="inline-flex items-center gap-2 px-6 py-4 border border-charcoal text-charcoal text-xs uppercase tracking-editorial hover:bg-charcoal hover:text-ivory transition-colors"
                >
                  <span>SUBMIT AN APPLICATION</span>
                </a>
              </div>
            </Reveal>

            <Reveal delay={120} className="lg:col-span-6">
              <EditorialImage
                src="/media/images/careers-team.jpg"
                alt="HEARTH & FIELD culinary and front-of-house team preparing for service"
                aspectClassName="aspect-[16/11]"
                priority
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Careers Introduction & Culture */}
      <section className="py-20 sm:py-24 bg-linen border-b border-stone">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-baseline">
            <Reveal className="lg:col-span-4">
              <span className="text-[11px] uppercase tracking-editorial text-olive font-semibold">
                WORKING WITH US
              </span>
            </Reveal>
            <Reveal delay={80} className="lg:col-span-8 space-y-4">
              <h2 className="font-serif text-3xl sm:text-5xl text-charcoal leading-[1.08]">
                Respectful kitchens, steady schedules, and clear room to grow.
              </h2>
              <p className="text-base text-muted leading-relaxed max-w-3xl">
                Great hospitality begins behind the scenes. We build workplaces around organized pre-shift communication, hands-on culinary and service mentorship, and career pathways that help team members grow from hourly roles into restaurant leadership across our expanding Canadian network.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Career Categories */}
      <section className="py-24 sm:py-28 bg-ivory border-b border-stone">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <Reveal className="mb-14">
            <p className="text-[11px] uppercase tracking-editorial text-terracotta font-semibold mb-2">
              DEPARTMENTS
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-charcoal">
              Where your craft fits in.
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-stone">
            {CAREER_CATEGORIES.map((cat, idx) => (
              <Reveal
                key={cat.name}
                delay={idx * 60}
                className="p-8 sm:p-10 border-r border-b border-stone bg-linen/40 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-3">
                  <span className="text-xs uppercase tracking-editorial text-terracotta font-semibold">
                    {cat.number}
                  </span>
                  <h3 className="font-serif text-3xl text-charcoal">{cat.name}</h3>
                  <p className="text-sm sm:text-[15px] text-muted leading-relaxed">
                    {cat.summary}
                  </p>
                </div>
                <div className="pt-4 border-t border-stone/70 flex items-center justify-between gap-4">
                  <span className="text-xs text-charcoal/80">{cat.detail}</span>
                  <button
                    type="button"
                    onClick={() => {
                      setDepartmentFilter(cat.name);
                      document
                        .getElementById('open-positions')
                        ?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="shrink-0 text-[11px] uppercase tracking-editorial text-olive font-semibold hover:text-charcoal"
                  >
                    Filter Roles →
                  </button>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Job Search & Listings */}
      <section id="open-positions" className="py-24 sm:py-32 bg-linen border-b border-stone">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <Reveal className="mb-10 space-y-2">
            <p className="text-[11px] uppercase tracking-editorial text-olive font-semibold">
              ILLUSTRATIVE OPENINGS ({filteredJobs.length})
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-charcoal">
              Current Opportunities Across Canada
            </h2>
          </Reveal>

          {/* Search & Filters */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-10 bg-ivory p-5 border border-stone">
            <div className="md:col-span-5 relative">
              <Search className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                aria-label="Search job openings"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search role title, city, or department..."
                className="w-full bg-white border border-stone pl-10 pr-4 py-3 text-sm text-charcoal focus:outline-none focus:border-olive"
              />
            </div>

            <div className="md:col-span-3">
              <select
                aria-label="Filter by department"
                value={departmentFilter}
                onChange={(e) => setDepartmentFilter(e.target.value)}
                className="w-full bg-white border border-stone px-4 py-3 text-sm text-charcoal focus:outline-none focus:border-olive"
              >
                <option value="All Departments">All Departments</option>
                {CAREER_CATEGORIES.map((c) => (
                  <option key={c.name} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-3">
              <select
                aria-label="Filter by location"
                value={locationFilter}
                onChange={(e) => setLocationFilter(e.target.value)}
                className="w-full bg-white border border-stone px-4 py-3 text-sm text-charcoal focus:outline-none focus:border-olive"
              >
                {uniqueJobLocations.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-1">
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setDepartmentFilter('All Departments');
                  setLocationFilter('All Locations');
                }}
                title="Reset job filters"
                className="w-full h-[46px] border border-stone bg-linen hover:border-charcoal text-charcoal flex items-center justify-center"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {filteredJobs.length === 0 ? (
            <div className="bg-ivory border border-stone p-12 text-center space-y-4">
              <h3 className="font-serif text-3xl text-charcoal">
                No roles match your current filter.
              </h3>
              <p className="text-sm text-muted max-w-md mx-auto">
                Reset filters to view all demonstration openings, or submit a general hospitality application below.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setDepartmentFilter('All Departments');
                  setLocationFilter('All Locations');
                }}
                className="px-6 py-3 bg-olive text-white text-xs uppercase tracking-editorial hover:bg-olive-dark transition-colors"
              >
                Reset Job Filters
              </button>
            </div>
          ) : (
            <div className="divide-y divide-stone border-t border-b border-stone bg-ivory">
              {filteredJobs.map((job) => (
                <article
                  key={job.id}
                  className="p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 hover:bg-linen/40 transition-colors"
                >
                  <div className="space-y-2 max-w-2xl">
                    <div className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-editorial">
                      <span className="text-olive font-semibold">{job.department}</span>
                      <span className="text-stone">·</span>
                      <span className="text-terracotta">{job.employmentType}</span>
                    </div>
                    <h3 className="font-serif text-2xl sm:text-3xl text-charcoal">
                      {job.title}
                    </h3>
                    <p className="text-xs text-muted flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-olive" />
                      <span>{job.location} (Illustrative Opening)</span>
                    </p>
                    <p className="text-sm text-muted leading-relaxed pt-1">
                      {job.shortDescription}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 shrink-0">
                    <button
                      type="button"
                      onClick={() => setSelectedJob(job)}
                      className="px-5 py-3 border border-charcoal text-charcoal text-xs uppercase tracking-editorial hover:bg-charcoal hover:text-ivory transition-colors"
                    >
                      View Details
                    </button>
                    <button
                      type="button"
                      onClick={() => applyForRole(job)}
                      className="px-5 py-3 bg-olive text-white text-xs uppercase tracking-editorial hover:bg-olive-dark transition-colors"
                    >
                      Apply
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Dedicated Job Detail Slide-Over Panel */}
      {selectedJob && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="job-detail-title"
          className="fixed inset-0 z-50 bg-charcoal/70 flex justify-end"
          onClick={() => setSelectedJob(null)}
        >
          <div
            className="bg-ivory text-charcoal w-full max-w-2xl h-full overflow-y-auto p-6 sm:p-10 border-l border-stone shadow-2xl flex flex-col justify-between"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="space-y-6">
              <div className="flex items-start justify-between gap-4 border-b border-stone pb-5">
                <div>
                  <p className="text-[11px] uppercase tracking-editorial text-olive font-semibold">
                    {selectedJob.department} · {selectedJob.employmentType}
                  </p>
                  <h2
                    id="job-detail-title"
                    className="font-serif text-3xl sm:text-4xl text-charcoal mt-1"
                  >
                    {selectedJob.title}
                  </h2>
                  <p className="text-xs text-muted mt-1 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-terracotta" />
                    <span>{selectedJob.location} — Illustrative Position</span>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedJob(null)}
                  aria-label="Close job details"
                  className="p-2 border border-stone hover:border-charcoal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-3">
                <h3 className="text-xs uppercase tracking-editorial text-charcoal font-semibold">
                  Role Overview
                </h3>
                <p className="text-sm sm:text-[15px] text-muted leading-relaxed">
                  {selectedJob.overview}
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="text-xs uppercase tracking-editorial text-charcoal font-semibold">
                  Key Responsibilities
                </h3>
                <ul className="space-y-2 text-sm text-muted">
                  {selectedJob.responsibilities.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-olive mt-2 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3">
                <h3 className="text-xs uppercase tracking-editorial text-charcoal font-semibold">
                  Qualifications &amp; Attributes
                </h3>
                <ul className="space-y-2 text-sm text-muted">
                  {selectedJob.qualifications.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-terracotta mt-2 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-stone flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => setSelectedJob(null)}
                className="px-5 py-3 border border-stone text-xs uppercase tracking-editorial text-charcoal hover:border-charcoal"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => applyForRole(selectedJob)}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-olive text-white text-xs uppercase tracking-editorial hover:bg-olive-dark transition-colors"
              >
                <Briefcase className="w-3.5 h-3.5" />
                <span>Apply for This Role</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Career Application Form with Review & Confirmation */}
      <section id="career-application" className="py-24 sm:py-32 bg-ivory">
        <div className="max-w-[1040px] mx-auto px-5 sm:px-8 lg:px-12">
          <Reveal className="max-w-2xl mb-12 space-y-3">
            <p className="text-[11px] uppercase tracking-editorial text-terracotta font-semibold">
              CAREER APPLICATION
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-charcoal leading-[1.06]">
              Introduce yourself to our team.
            </h2>
            <p className="text-[15px] text-muted leading-relaxed">
              Apply for a specific opening above or share a general expression of interest for upcoming HEARTH &amp; FIELD locations.
            </p>
          </Reveal>

          {submittedRef ? (
            <div
              role="status"
              aria-live="polite"
              className="border border-stone bg-linen/70 p-8 sm:p-12 space-y-6"
            >
              <div className="w-12 h-12 bg-olive/15 border border-olive/30 flex items-center justify-center text-olive">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <p className="text-[11px] uppercase tracking-editorial text-olive font-semibold">
                  DEMONSTRATION APPLICATION CONFIRMED
                </p>
                <h3 className="font-serif text-3xl sm:text-4xl text-charcoal">
                  Thank you, {vals.fullName}.
                </h3>
                <p className="text-sm sm:text-[15px] text-muted leading-relaxed max-w-2xl">
                  Your demonstration application for{' '}
                  <strong className="text-charcoal">{vals.position}</strong> ({vals.preferredLocation}) has been simulated locally under reference{' '}
                  <strong className="text-charcoal">{submittedRef}</strong>. No resume or personal data was sent to an external server.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  reset();
                  setResumeFiles([]);
                  setReviewStep(false);
                  setSubmittedRef(null);
                }}
                className="px-6 py-3.5 bg-olive text-white text-xs uppercase tracking-editorial hover:bg-olive-dark transition-colors"
              >
                Submit Another Demo Application
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="border border-stone bg-linen/50 p-6 sm:p-10 lg:p-12 space-y-6"
            >
              {!reviewStep ? (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    <div>
                      <label htmlFor="car-name" className={labelClass}>
                        Full Name *
                      </label>
                      <input
                        id="car-name"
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
                      <label htmlFor="car-email" className={labelClass}>
                        Email Address *
                      </label>
                      <input
                        id="car-email"
                        type="email"
                        placeholder="you@example.ca"
                        className={inputClass}
                        {...register('email')}
                      />
                      {errors.email && (
                        <p className={errorClass}>{errors.email.message}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="car-phone" className={labelClass}>
                        Phone Number *
                      </label>
                      <input
                        id="car-phone"
                        type="tel"
                        placeholder="(416) 555-0133"
                        className={inputClass}
                        {...register('phone')}
                      />
                      {errors.phone && (
                        <p className={errorClass}>{errors.phone.message}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="car-position" className={labelClass}>
                        Position *
                      </label>
                      <select
                        id="car-position"
                        className={inputClass}
                        {...register('position')}
                      >
                        {JOB_OPENINGS.map((j) => (
                          <option key={j.id} value={j.title}>
                            {j.title}
                          </option>
                        ))}
                        <option value="General Hospitality Application">
                          General Hospitality Application
                        </option>
                      </select>
                      {errors.position && (
                        <p className={errorClass}>{errors.position.message}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="car-location" className={labelClass}>
                        Preferred Location *
                      </label>
                      <select
                        id="car-location"
                        className={inputClass}
                        {...register('preferredLocation')}
                      >
                        {LOCATIONS.map((l) => (
                          <option
                            key={l.slug}
                            value={`${l.city}, ${l.province}`}
                          >
                            {l.city}, {l.province}
                          </option>
                        ))}
                      </select>
                      {errors.preferredLocation && (
                        <p className={errorClass}>
                          {errors.preferredLocation.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="car-exp" className={labelClass}>
                      Relevant Experience *
                    </label>
                    <textarea
                      id="car-exp"
                      rows={3}
                      placeholder="Summarize your recent roles, kitchen or dining room stations, and years of experience..."
                      className={inputClass}
                      {...register('relevantExperience')}
                    />
                    {errors.relevantExperience && (
                      <p className={errorClass}>
                        {errors.relevantExperience.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="car-cover" className={labelClass}>
                      Cover Letter / Introduction *
                    </label>
                    <textarea
                      id="car-cover"
                      rows={4}
                      placeholder="Tell us what kind of hospitality environment brings out your best work..."
                      className={inputClass}
                      {...register('coverLetter')}
                    />
                    {errors.coverLetter && (
                      <p className={errorClass}>{errors.coverLetter.message}</p>
                    )}
                  </div>

                  <DocumentUploadDemo
                    label="Resume Upload (Simulated Local Selection)"
                    files={resumeFiles}
                    onChange={setResumeFiles}
                    onOpenSecurityNote={onOpenSecurityNote}
                  />

                  <div className="pt-4 border-t border-stone flex justify-end">
                    <button
                      type="button"
                      onClick={handleProceedToReview}
                      className="inline-flex items-center gap-2.5 px-8 py-4 bg-olive text-white text-xs uppercase tracking-editorial hover:bg-olive-dark transition-colors"
                    >
                      <span>Review Application</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </>
              ) : (
                <div className="space-y-6">
                  <div className="border border-stone bg-ivory p-6 space-y-4 text-sm">
                    <p className="text-[11px] uppercase tracking-editorial text-olive font-semibold">
                      REVIEW YOUR APPLICATION DETAILS
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <span className="text-xs text-muted block">Applicant</span>
                        <span className="font-medium text-charcoal">{vals.fullName}</span>
                      </div>
                      <div>
                        <span className="text-xs text-muted block">Contact</span>
                        <span className="font-medium text-charcoal">
                          {vals.email} · {vals.phone}
                        </span>
                      </div>
                      <div>
                        <span className="text-xs text-muted block">Position</span>
                        <span className="font-medium text-charcoal">{vals.position}</span>
                      </div>
                      <div>
                        <span className="text-xs text-muted block">Preferred Location</span>
                        <span className="font-medium text-charcoal">
                          {vals.preferredLocation}
                        </span>
                      </div>
                    </div>
                    <div>
                      <span className="text-xs text-muted block">Experience Summary</span>
                      <p className="text-charcoal mt-0.5">{vals.relevantExperience}</p>
                    </div>
                    <div>
                      <span className="text-xs text-muted block">Cover Note</span>
                      <p className="text-charcoal mt-0.5">{vals.coverLetter}</p>
                    </div>
                    <div>
                      <span className="text-xs text-muted block">Resume Attachment</span>
                      <p className="text-olive font-medium">
                        {resumeFiles.length > 0
                          ? `${resumeFiles[0].name} (local browser memory only)`
                          : 'No file selected'}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => setReviewStep(false)}
                      className="px-5 py-3 border border-stone bg-ivory text-xs uppercase tracking-editorial text-charcoal hover:border-charcoal"
                    >
                      Edit Details
                    </button>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center gap-2.5 px-8 py-4 bg-olive text-white text-xs uppercase tracking-editorial hover:bg-olive-dark transition-colors disabled:opacity-60"
                    >
                      <span>
                        {submitting
                          ? 'Simulating Submission...'
                          : 'Confirm & Submit Application'}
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
