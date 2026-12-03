import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  Award,
  BadgeCheck,
  BarChart3,
  Briefcase,
  ClipboardCheck,
  Compass,
  Eye,
  FileCheck,
  GraduationCap,
  Hammer,
  HeartPulse,
  Mail,
  MapPin,
  PencilRuler,
  Phone,
  Quote,
  Shield,
  SlidersHorizontal,
  Sprout,
  Target,
  Users,
  Wallet,
} from 'lucide-react';
import Clients from '../components/home/Clients';

/* =====================================================================
   Static data (hoisted outside the component so it is created once)
   ===================================================================== */

const reasons = [
  {
    title: '13+ Years Experience',
    text: 'Proven track record of designing and delivering sustainable socio-economic interventions at scale.',
    icon: Award,
  },
  {
    title: 'Ground Execution',
    text: 'Direct presence and trusted community relationships ensure zero reliance on unverified intermediaries.',
    icon: MapPin,
  },
  {
    title: 'Deep Community Reach',
    text: 'Access to remote rural clusters, urban slums, and underserved demographic segments.',
    icon: Compass,
  },
  {
    title: '100% Transparency',
    text: 'Real-time progress tracking, rigorous financial auditing, and total compliance with statutory frameworks.',
    icon: Eye,
  },
  {
    title: 'Measurable Impact',
    text: 'Data-driven KPIs, third-party evaluations, and comprehensive CSR impact assessment reports.',
    icon: BarChart3,
  },
  {
    title: 'Tailored Solutions',
    text: 'Custom project alignment tailored directly to your corporate ESG and CSR goals.',
    icon: SlidersHorizontal,
  },
];

const focusAreas = [
  {
    title: 'Healthcare & Nutrition',
    text: 'Mobile health clinics, preventive screening camps, maternal and child wellness programs, and malnutrition eradication.',
    icon: HeartPulse,
    bar: 'bg-rose-500',
    iconWrap: 'bg-rose-50 text-rose-600 ring-rose-100',
    number: 'text-rose-600',
    wash: 'from-rose-50/90 to-white',
  },
  {
    title: 'Quality Education',
    text: 'Remedial learning centers, digital literacy labs, teacher training, and school infrastructure development.',
    icon: GraduationCap,
    bar: 'bg-sky-500',
    iconWrap: 'bg-sky-50 text-sky-600 ring-sky-100',
    number: 'text-sky-600',
    wash: 'from-sky-50/90 to-white',
  },
  {
    title: 'Child Welfare & Protection',
    text: 'Safe spaces, child rights awareness, rescue and rehabilitation support, and nutritional supplementation.',
    icon: Shield,
    bar: 'bg-amber-500',
    iconWrap: 'bg-amber-50 text-amber-700 ring-amber-100',
    number: 'text-amber-700',
    wash: 'from-amber-50/90 to-white',
  },
  {
    title: 'Women Empowerment',
    text: 'Self-Help Group (SHG) formation, vocational skill training, financial literacy, and enterprise support.',
    icon: Users,
    bar: 'bg-fuchsia-500',
    iconWrap: 'bg-fuchsia-50 text-fuchsia-600 ring-fuchsia-100',
    number: 'text-fuchsia-600',
    wash: 'from-fuchsia-50/90 to-white',
  },
  {
    title: 'Livelihood & Skill Development',
    text: 'Youth employable training programs, agricultural capacity building, and micro-entrepreneurship creation.',
    icon: Briefcase,
    bar: 'bg-violet-500',
    iconWrap: 'bg-violet-50 text-violet-600 ring-violet-100',
    number: 'text-violet-600',
    wash: 'from-violet-50/90 to-white',
  },
  {
    title: 'Community Development',
    text: 'Clean water installations, sanitation facilities, solar lighting, and environmental sustainability projects.',
    icon: Sprout,
    bar: 'bg-emerald-500',
    iconWrap: 'bg-emerald-50 text-emerald-700 ring-emerald-100',
    number: 'text-emerald-700',
    wash: 'from-emerald-50/90 to-white',
  },
];

const steps = [
  {
    title: 'Understand CSR Objectives',
    text: 'We align with your corporate values, geographical preferences, and ESG priorities.',
    icon: Target,
  },
  {
    title: 'Identify & Design Suitable Projects',
    text: 'Needs-assessment studies and custom proposal creation with clear milestones and budgets.',
    icon: PencilRuler,
  },
  {
    title: 'On-Ground Implementation',
    text: 'Execution by trained field personnel, engaging local stakeholders for community ownership.',
    icon: Hammer,
  },
  {
    title: 'Monitor & Measure',
    text: 'Continuous monitoring through digital data collection and periodic milestone reviews.',
    icon: Activity,
  },
  {
    title: 'Documentation & Impact Reporting',
    text: 'Audited utilization certificates, quarterly progress updates, and final impact assessments.',
    icon: FileCheck,
  },
];

const compliance = [
  { title: 'CSR-1 Registered', text: 'MCA Approved for CSR Execution', icon: BadgeCheck },
  { title: '12A & 80G Compliant', text: 'Tax Exemptions for Donors', icon: FileCheck },
  { title: 'NITI Aayog / Darpan', text: 'Verified Government Portal', icon: Shield },
];

const stats = [
  { value: '13+', label: 'Years of Work' },
  { value: '150K+', label: 'Beneficiaries' },
  { value: '85+', label: 'Projects Completed' },
  { value: '25+', label: 'Corporate Partners' },
];

const projects = [
  {
    name: 'Project Digital Shiksha',
    objective: 'Deploy 10 smart classrooms in rural government schools.',
    beneficiaries: '2,500+ Students',
    budget: '₹15,00,000',
    location: 'Mahbubnagar, TS',
  },
  {
    name: 'Swasthya Mobile Unit',
    objective: 'Preventive healthcare and diagnostics for remote villages.',
    beneficiaries: '10,000+ Villagers',
    budget: '₹28,00,000',
    location: 'Raigad, MH',
  },
  {
    name: 'Nari Shakti Skill Hub',
    objective: 'Vocational tailoring and digital skills for women.',
    beneficiaries: '350+ Women',
    budget: '₹12,50,000',
    location: 'Peri-urban Thane',
  },
];

const stories = [
  {
    title: 'Empowering Rural Girls in STEM',
    before:
      'High dropout rates among female secondary students due to lack of science and computer infrastructure in tribal belts.',
    intervention:
      'Established a solar-powered computer lab and STEM coaching center through corporate CSR funding.',
    impact:
      'Zero female dropouts in 3 consecutive years; 120 girls passed Board exams with distinction.',
  },
  {
    title: 'Maternal Health Outreach',
    before:
      'Critical lack of prenatal care leading to elevated anemia rates in pregnant women in rural clusters.',
    intervention:
      'Deployed a dedicated mobile health unit delivering nutrition kits and monthly doctor check-ups.',
    impact:
      'Over 1,200 safe deliveries recorded; 45% reduction in local maternal malnutrition rates.',
  },
];

const storyPhases = [
  { key: 'before', label: 'Before', dot: 'bg-rose-500', text: 'text-rose-600' },
  { key: 'intervention', label: 'Intervention', dot: 'bg-amber-500', text: 'text-amber-700' },
  { key: 'impact', label: 'Impact', dot: 'bg-emerald-500', text: 'text-emerald-700' },
] as const;

/* =====================================================================
   Small, dependency-free animation helpers
   (IntersectionObserver only: no scroll listeners, transform/opacity only,
   fully disabled for prefers-reduced-motion)
   ===================================================================== */

const skipMotion = () =>
  typeof window === 'undefined' ||
  !('IntersectionObserver' in window) ||
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function useInView<T extends HTMLElement>(threshold = 0.15) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(skipMotion);

  useEffect(() => {
    const el = ref.current;
    if (!el || inView) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect(); // animate once
        }
      },
      { threshold, rootMargin: '0px 0px -5% 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [inView, threshold]);

  return [ref, inView] as const;
}

const revealClass = (inView: boolean) =>
  `transition-[opacity,transform] duration-700 ease-out motion-reduce:transition-none ${
    inView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
  }`;

function Reveal({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const [ref, inView] = useInView<HTMLDivElement>();
  return (
    <div
      ref={ref}
      style={{ transitionDelay: inView ? `${delay}ms` : '0ms' }}
      className={`${revealClass(inView)} ${className}`}
    >
      {children}
    </div>
  );
}

/** Counts "150K+" / "13+" up from 0 when it scrolls into view. */
function CountUp({ value }: { value: string }) {
  const [ref, inView] = useInView<HTMLSpanElement>(0.6);
  const match = value.match(/[\d,.]+/);
  const [display, setDisplay] = useState(() =>
    !match || skipMotion() ? value : value.replace(match[0], '0')
  );

  useEffect(() => {
    if (!match || !inView || skipMotion()) return;
    const target = parseFloat(match[0].replace(/,/g, ''));
    const idx = match.index ?? 0;
    const before = value.slice(0, idx);
    const after = value.slice(idx + match[0].length);
    const start = performance.now();
    const duration = 1400;
    let raf = 0;

    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      if (t < 1) {
        setDisplay(before + Math.round(target * eased).toLocaleString('en-US') + after);
        raf = requestAnimationFrame(tick);
      } else {
        setDisplay(value); // always land on the exact original text
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
    </span>
  );
}

function SectionHeading({
  id,
  eyebrow,
  title,
  subtitle,
  light = false,
}: {
  id: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  light?: boolean;
}) {
  return (
    <Reveal className="mx-auto mb-10 max-w-3xl text-center md:mb-14">
      <span
        className={`mb-3 inline-block text-sm font-semibold uppercase tracking-wider ${
          light ? 'text-primary-300' : 'text-primary-600'
        }`}
      >
        {eyebrow}
      </span>
      <h2 id={id} className={`mb-4 ${light ? 'text-white' : ''}`}>
        {title}
      </h2>
      <span
        aria-hidden
        className="mx-auto mb-4 block h-1 w-16 rounded-full bg-gradient-to-r from-primary-400 to-primary-700"
      />
      {subtitle ? (
        <p className={`text-lg ${light ? 'text-neutral-300' : 'text-neutral-600'}`}>{subtitle}</p>
      ) : null}
    </Reveal>
  );
}

/* Step needs its own component because it is an <li> with its own observer */
function StepItem({
  step,
  index,
  isLast,
}: {
  step: (typeof steps)[number];
  index: number;
  isLast: boolean;
}) {
  const [ref, inView] = useInView<HTMLLIElement>();
  const Icon = step.icon;

  return (
    <li
      ref={ref}
      style={{ transitionDelay: inView ? `${index * 90}ms` : '0ms' }}
      className={`relative pl-16 lg:pl-0 lg:text-center ${revealClass(inView)}`}
    >
      {/* connector: vertical on mobile, horizontal on desktop */}
      {!isLast && (
        <span
          aria-hidden
          className="absolute bottom-[-2rem] left-6 top-14 w-px -translate-x-1/2 bg-primary-200 lg:bottom-auto lg:left-[calc(50%+2rem)] lg:right-[calc(-50%+0.5rem)] lg:top-6 lg:h-px lg:w-auto lg:translate-x-0 lg:border-t lg:border-dashed lg:border-primary-300 lg:bg-transparent"
        />
      )}

      <span className="absolute left-0 top-0 flex h-12 w-12 items-center justify-center rounded-full bg-primary-600 text-white shadow-lg shadow-primary-600/30 ring-4 ring-white lg:static lg:mx-auto lg:mb-4">
        <Icon className="h-5 w-5" aria-hidden />
      </span>

      <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-primary-600">
        Step {index + 1}
      </p>
      <h3 className="mb-1 text-lg font-semibold leading-snug text-neutral-900">{step.title}</h3>
      <p className="text-sm leading-relaxed text-neutral-700">{step.text}</p>
    </li>
  );
}

/* =====================================================================
   Page
   ===================================================================== */

export default function Csr() {
  return (
    <>
      {/* ------------------------------ HERO ------------------------------ */}
      <section
        aria-labelledby="csr-hero"
        className="relative isolate flex min-h-[50vh] items-center overflow-hidden pt-24 md:min-h-[55vh] md:pt-28"
      >
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary-800 via-primary-600 to-primary-700" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.18),transparent_45%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.08),transparent_40%)]" />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 opacity-[0.08] [background-image:radial-gradient(#fff_1px,transparent_1px)] [background-size:22px_22px]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -left-24 top-24 -z-10 h-72 w-72 rounded-full bg-white/10 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 bottom-10 -z-10 h-80 w-80 rounded-full bg-primary-300/20 blur-3xl"
        />

        <div className="container-custom py-12 text-center md:py-16">
          <Reveal>
            <p className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold uppercase tracking-wider text-primary-50 ring-1 ring-white/20 backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-emerald-300" aria-hidden />
              Aarna Foundation
            </p>
          </Reveal>
          <Reveal delay={80}>
            <h1 id="csr-hero" className="mx-auto mb-5 max-w-4xl text-balance text-white">
              Corporate Social Responsibility Partnership
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mx-auto mb-8 max-w-3xl text-lg text-white/90 md:text-xl">
              Empowering marginalized communities across India through sustainable, transparent, and
              high-impact CSR initiatives. We bridge corporate vision with ground-level execution to
              drive measurable social change.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a href="#partner" className="btn w-full bg-white text-primary-700 hover:bg-primary-50 sm:w-auto">
                Partner With Us
              </a>
              <a
                href="#projects"
                className="btn w-full border border-white/40 text-white hover:bg-white/10 sm:w-auto"
              >
                View Project Opportunities
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
              </a>
            </div>
          </Reveal>
          <Reveal delay={320}>
            <ul className="mx-auto mt-10 flex max-w-3xl flex-wrap items-center justify-center gap-2 sm:gap-3">
              {compliance.map((item) => {
                const Icon = item.icon;
                return (
                  <li
                    key={item.title}
                    className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-medium text-white ring-1 ring-white/20 backdrop-blur sm:text-sm"
                  >
                    <Icon className="h-4 w-4 text-primary-200" aria-hidden />
                    {item.title}
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------ WHY PARTNER ------------------------------ */}
      <section aria-labelledby="why-heading" className="section bg-white">
        <div className="container-custom">
          <SectionHeading
            id="why-heading"
            eyebrow="Why Aarna"
            title="Why Partner With Aarna Foundation?"
            subtitle="A delivery partner that combines field presence with the reporting corporates need."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map((reason, i) => {
              const Icon = reason.icon;
              return (
                <Reveal key={reason.title} delay={(i % 3) * 100} className="h-full">
                  <article className="group h-full rounded-2xl border border-neutral-200/80 bg-gradient-to-b from-white to-neutral-50 p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-primary-200 hover:shadow-xl motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                    <span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50 text-primary-600 ring-1 ring-primary-100 transition-colors duration-300 group-hover:bg-primary-600 group-hover:text-white">
                      <Icon className="h-6 w-6" aria-hidden />
                    </span>
                    <h3 className="mb-2 text-lg font-semibold text-neutral-900">{reason.title}</h3>
                    <p className="text-neutral-700">{reason.text}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ------------------------------ FOCUS AREAS ------------------------------ */}
      <section aria-labelledby="focus-heading" className="section bg-primary-50">
        <div className="container-custom">
          <SectionHeading
            id="focus-heading"
            eyebrow="Where We Work"
            title="Key CSR Focus Areas"
            subtitle="Six programme pillars you can align with your Schedule VII priorities."
          />
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {focusAreas.map((area, index) => {
              const Icon = area.icon;
              return (
                <Reveal key={area.title} delay={(index % 3) * 100} className="h-full">
                  <article
                    className={`group relative h-full overflow-hidden rounded-2xl border border-neutral-200/80 bg-gradient-to-br p-6 pl-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${area.wash}`}
                  >
                    <span className={`absolute inset-y-0 left-0 w-1.5 ${area.bar}`} aria-hidden />
                    <span
                      aria-hidden
                      className={`pointer-events-none absolute -right-1 -top-3 select-none text-7xl font-black leading-none opacity-[0.12] ${area.number}`}
                    >
                      0{index + 1}
                    </span>
                    <span
                      className={`relative mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl ring-1 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3 motion-reduce:transform-none ${area.iconWrap}`}
                    >
                      <Icon className="h-6 w-6" aria-hidden />
                    </span>
                    <h3 className="relative mb-2 text-xl font-semibold text-neutral-900">{area.title}</h3>
                    <p className="relative text-neutral-700">{area.text}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ------------------------------ HOW WE WORK ------------------------------ */}
      <section aria-labelledby="process-heading" className="section bg-white">
        <div className="container-custom">
          <SectionHeading
            id="process-heading"
            eyebrow="Our Process"
            title="How We Work With Corporate Partners"
            subtitle="Five clear stages from first conversation to audited impact report."
          />
          <ol className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-5 lg:gap-6">
            {steps.map((step, index) => (
              <StepItem key={step.title} step={step} index={index} isLast={index === steps.length - 1} />
            ))}
          </ol>
        </div>
      </section>

      {/* ------------------------------ COMPLIANCE + STATS ------------------------------ */}
      <section
        aria-labelledby="compliance-heading"
        className="section relative isolate overflow-hidden bg-neutral-900 text-white"
      >
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_55%)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-32 top-10 -z-10 h-80 w-80 rounded-full bg-primary-500/20 blur-3xl"
        />
        <div className="container-custom">
          <SectionHeading
            id="compliance-heading"
            eyebrow="Trust & Governance"
            title="Transparency, Governance & Compliance"
            light
          />
          <div className="grid gap-4 md:grid-cols-3">
            {compliance.map((item, i) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={i * 100} className="h-full">
                  <article className="h-full rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur transition duration-300 hover:border-primary-400/40 hover:bg-white/10 motion-reduce:transition-none">
                    <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary-500/15 text-primary-300 ring-1 ring-primary-400/30">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <h3 className="mb-1 text-lg font-semibold">{item.title}</h3>
                    <p className="text-neutral-300">{item.text}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
          <Reveal>
            <p className="mx-auto mt-8 max-w-4xl text-center text-sm leading-relaxed text-neutral-300">
              Complete compliance with the Indian Trust Act and the Companies Act, 2013 Section 135,
              FCRA registration where applicable, regular statutory financial audits, and
              project-wise fund utilization reports.
            </p>
          </Reveal>

          <div className="mt-14">
            <Reveal>
              <h3 className="mb-6 text-center text-2xl font-semibold">Our Verified Track Record</h3>
            </Reveal>
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              {stats.map((stat, i) => (
                <Reveal key={stat.label} delay={i * 80}>
                  <div className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/10 to-white/[0.03] px-4 py-6 text-center">
                    <p className="text-3xl font-semibold text-primary-300 sm:text-4xl lg:text-5xl">
                      <CountUp value={stat.value} />
                    </p>
                    <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-neutral-300 sm:text-sm">
                      {stat.label}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------ PROJECTS ------------------------------ */}
      <section id="projects" aria-labelledby="projects-heading" className="section scroll-mt-24 bg-white">
        <div className="container-custom">
          <SectionHeading
            id="projects-heading"
            eyebrow="Open For Funding"
            title="Current CSR Project Opportunities"
            subtitle="Ready-to-fund projects with defined budgets, beneficiaries, and locations."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, i) => (
              <Reveal
                key={project.name}
                delay={i * 100}
                className={`h-full ${i === projects.length - 1 ? 'sm:col-span-2 lg:col-span-1' : ''}`}
              >
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                  <div className="h-1.5 bg-gradient-to-r from-primary-400 to-primary-700" aria-hidden />
                  <div className="flex flex-1 flex-col p-6">
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-primary-600">
                      Project {String(i + 1).padStart(2, '0')}
                    </p>
                    <h3 className="mb-2 text-xl font-semibold text-neutral-900">{project.name}</h3>
                    <p className="mb-6 text-neutral-700">{project.objective}</p>

                    <dl className="mt-auto grid gap-3 text-sm">
                      <div className="flex items-center justify-between gap-3 rounded-xl bg-primary-50 px-4 py-3">
                        <dt className="inline-flex items-center gap-2 font-medium text-primary-800">
                          <Wallet className="h-4 w-4" aria-hidden />
                          Budget
                        </dt>
                        <dd className="text-base font-semibold text-primary-800">{project.budget}</dd>
                      </div>
                      <div className="flex items-start justify-between gap-3 px-1">
                        <dt className="inline-flex items-center gap-2 text-neutral-500">
                          <Users className="h-4 w-4" aria-hidden />
                          Beneficiaries
                        </dt>
                        <dd className="text-right font-medium text-neutral-900">{project.beneficiaries}</dd>
                      </div>
                      <div className="flex items-start justify-between gap-3 px-1">
                        <dt className="inline-flex items-center gap-2 text-neutral-500">
                          <MapPin className="h-4 w-4" aria-hidden />
                          Location
                        </dt>
                        <dd className="text-right font-medium text-neutral-900">{project.location}</dd>
                      </div>
                    </dl>

                    <a
                      href="#partner"
                      className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary-700 hover:text-primary-800"
                    >
                      Enquire about this project
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transform-none"
                        aria-hidden
                      />
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------ IMPACT STORIES ------------------------------ */}
      <section aria-labelledby="stories-heading" className="section bg-primary-50">
        <div className="container-custom">
          <SectionHeading
            id="stories-heading"
            eyebrow="Proof On The Ground"
            title="Impact Stories in Action"
          />
          <div className="grid gap-6 lg:grid-cols-2">
            {stories.map((story, index) => (
              <Reveal key={story.title} delay={index * 120} className="h-full">
                <article className="relative h-full overflow-hidden rounded-2xl border border-primary-100 bg-white p-6 shadow-sm sm:p-8">
                  <span
                    aria-hidden
                    className="pointer-events-none absolute -right-2 -top-4 select-none text-8xl font-black leading-none text-primary-50"
                  >
                    0{index + 1}
                  </span>
                  <p className="relative mb-2 text-sm font-semibold uppercase tracking-wider text-primary-600">
                    Case Study {index + 1}
                  </p>
                  <h3 className="relative mb-6 text-2xl font-semibold text-neutral-900">{story.title}</h3>

                  <ol className="relative space-y-5 border-l-2 border-dashed border-neutral-200 pl-6">
                    {storyPhases.map((phase) => (
                      <li key={phase.key} className="relative">
                        <span
                          aria-hidden
                          className={`absolute -left-[31px] top-1 h-3 w-3 rounded-full ring-4 ring-white ${phase.dot}`}
                        />
                        <p className={`mb-1 text-xs font-semibold uppercase tracking-wider ${phase.text}`}>
                          {phase.label}
                        </p>
                        <p
                          className={
                            phase.key === 'impact'
                              ? 'rounded-xl bg-emerald-50 p-3 font-medium text-emerald-900'
                              : 'text-neutral-700'
                          }
                        >
                          {story[phase.key]}
                        </p>
                      </li>
                    ))}
                  </ol>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------ TESTIMONIAL ------------------------------ */}
      <section aria-labelledby="testimonial-heading" className="section bg-white">
        <div className="container-custom">
          <SectionHeading
            id="testimonial-heading"
            eyebrow="Partner Voices"
            title="Corporate Partners & Testimonials"
          />
          <Reveal>
            <figure className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl border border-primary-100 bg-gradient-to-br from-primary-50 via-white to-white p-8 shadow-sm sm:p-12">
              <Quote
                className="absolute right-6 top-6 h-20 w-20 text-primary-100 sm:h-28 sm:w-28"
                aria-hidden
              />
              <blockquote className="relative text-xl leading-relaxed text-neutral-800 sm:text-2xl">
                Aarna Foundation’s professionalism and ground-level delivery made our CSR
                implementation seamless. Their quarterly impact metrics and transparent financial
                reporting are exemplary.
              </blockquote>
              <figcaption className="relative mt-6 flex items-center gap-3">
                <span className="h-px w-10 bg-primary-400" aria-hidden />
                <span className="text-sm font-semibold text-primary-700">
                  Head of CSR &amp; ESG, Regional Infrastructure Corp
                </span>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------ Clients Logos ------------------------------ */}
      <Clients/>

      {/* ------------------------------ CTA / CONTACT ------------------------------ */}
      <section
        id="partner"
        aria-labelledby="partner-heading"
        className="section relative isolate scroll-mt-28 overflow-hidden bg-primary-700 text-white"
      >
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary-800 via-primary-700 to-primary-600" />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 opacity-[0.08] [background-image:radial-gradient(#fff_1px,transparent_1px)] [background-size:22px_22px]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -left-20 -top-20 -z-10 h-72 w-72 rounded-full bg-white/10 blur-3xl"
        />
        <div className="container-custom">
          <Reveal className="mx-auto max-w-3xl text-center">
            <span className="mx-auto mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/20">
              <ClipboardCheck className="h-7 w-7 text-primary-100" aria-hidden />
            </span>
            <h2 id="partner-heading" className="mb-3 text-white">
              Partner With Us
            </h2>
            <p className="text-lg text-primary-50">
              Tell us your CSR priorities and we will design a project with clear milestones,
              budgets, and impact reporting.
            </p>
          </Reveal>

          <div className="mx-auto mt-10 grid max-w-4xl gap-4 sm:grid-cols-3">
            <Reveal className="h-full">
              <div className="flex h-full items-start gap-3 rounded-2xl bg-white/10 p-5 ring-1 ring-white/20 backdrop-blur">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-primary-700">
                  <Mail className="h-5 w-5" aria-hidden />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-semibold uppercase tracking-wider text-primary-100">
                    Email
                  </span>
                  <span className="mt-1 flex flex-col gap-1">
                    <a
                      href="mailto:corporate@aarnafoundation.org"
                      className="break-words font-medium transition hover:text-white"
                    >
                      corporate@aarnafoundation.org
                    </a>
                    <a
                      href="mailto:founders@aarnafoundation.org"
                      className="break-words font-medium transition hover:text-white"
                    >
                      founders@aarnafoundation.org
                    </a>
                  </span>
                </span>
              </div>
            </Reveal>
            <Reveal delay={100} className="h-full">
              <a
                href="tel:+919594096655"
                className="group flex h-full items-start gap-3 rounded-2xl bg-white/10 p-5 ring-1 ring-white/20 backdrop-blur transition hover:bg-white/15 motion-reduce:transition-none"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-primary-700">
                  <Phone className="h-5 w-5" aria-hidden />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-semibold uppercase tracking-wider text-primary-100">
                    Call
                  </span>
                  <span className="block font-medium">+91 9594096655</span>
                </span>
              </a>
            </Reveal>
            <Reveal delay={200} className="h-full">
              <div className="flex h-full items-start gap-3 rounded-2xl bg-white/10 p-5 ring-1 ring-white/20 backdrop-blur">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-primary-700">
                  <MapPin className="h-5 w-5" aria-hidden />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-semibold uppercase tracking-wider text-primary-100">
                    Visit
                  </span>
                  <span className="block font-medium">Savarkar Nagar, Thane (W) 400606, Maharashtra</span>
                </span>
              </div>
            </Reveal>
          </div>

          <Reveal>
            <p className="mt-8 text-center text-sm text-primary-100">
              Looking for donation receipts instead?{' '}
              <Link to="/tax-exemption" className="font-semibold text-white underline underline-offset-2">
                See tax exemption
              </Link>
              .
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}