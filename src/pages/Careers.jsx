
import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  Briefcase,
  Users,
  Award,
  GraduationCap,
  CheckCircle2,
  ShieldCheck,
  Heart,
  Scale,
  ShieldAlert,
  Mail,
  RefreshCw,
  Sparkles,
  Building2,
  ArrowRight,
} from "lucide-react";

/* ============================================================
   GRAGAB AGENCIES - BRAND CONFIGURATION
============================================================ */

const COLORS = {
  navy: "#1B2A5C",
  steel: "#1A5FA0",
  cyan: "#27B5E8",
  blue: "#1D6FD0",
  white: "#F5F7FB",
  lightBlue: "#EEF3FA",
};

const HERO_IMAGE = "/Equipment2.jpeg";
const MD_IMAGE = "/Equipment2.jpeg";

const HR_EMAIL = "gragab2006@yahoo.co.uk";

/* ============================================================
   PAGE CONTENT
============================================================ */

const departments = [
  {
    name: "Construction & Engineering",
    head: "Chief Construction Officer",
    roles:
      "Civil Engineers, Materials Engineers, Surveyors, Quality Controllers",
    description:
      "Oversees field engineering, survey alignment, project execution and regulatory quality control across road, water and building projects.",
  },
  {
    name: "Operations & Business Development",
    head: "Chief Operating Officer",
    roles:
      "Tendering Specialists, Procurement Officers, Contract Administrators",
    description:
      "Drives strategic tendering, procurement processes, plant logistics and client contract administration.",
  },
  {
    name: "Finance & IT",
    head: "Chief Financial Officer",
    roles:
      "Financial Accountants, System Administrators, IT Infrastructure Technicians",
    description:
      "Manages financial planning, project accounting, corporate reporting and digital enterprise systems.",
  },
  {
    name: "Human Resources",
    head: "Chief HR Officer",
    roles:
      "HR Officers, Compliance Specialists, Safety & Welfare Officers",
    description:
      "Oversees talent acquisition, employee development, statutory compliance and staff welfare.",
  },
];

const culturePoints = [
  {
    icon: Users,
    title: "Experienced Professionals",
    description:
      "Work alongside engineers, surveyors, hydrologists and skilled technical professionals with practical industry experience.",
  },
  {
    icon: Award,
    title: "Infrastructure Development",
    description:
      "Contribute to infrastructure development through civil engineering, construction and large-scale project execution.",
  },
  {
    icon: GraduationCap,
    title: "Professional Development",
    description:
      "Gain practical exposure, develop technical expertise and learn from experienced professionals across different disciplines.",
  },
  {
    icon: ShieldCheck,
    title: "Safety & Integrity",
    description:
      "Be part of a professional environment that values workplace safety, accountability, transparency and ethical conduct.",
  },
];

const employeePillars = [
  {
    icon: Scale,
    title: "Equal Opportunity Employer",
    subtitle: "Equality & Inclusion",
    description:
      "We are committed to fair recruitment, merit-based selection and equal employment opportunities across our engineering, site management and corporate teams.",
    gradient: "from-sky-500 to-indigo-600",
  },
  {
    icon: Heart,
    title: "Employee Welfare",
    subtitle: "Health & Wellbeing",
    description:
      "We recognize the importance of employee wellbeing and are committed to maintaining a supportive workplace that respects staff welfare and applicable employment rights.",
    gradient: "from-blue-600 to-cyan-500",
  },
  {
    icon: ShieldAlert,
    title: "Ethics & Accountability",
    subtitle: "Professional Integrity",
    description:
      "We value transparency, professional conduct, accountability and compliance with applicable laws and ethical business practices.",
    gradient: "from-indigo-700 to-blue-500",
  },
];

/* ============================================================
   REUSABLE ANIMATION HOOK
============================================================ */

function useInView(threshold = 0.15) {
  const elementRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = elementRef.current;

    if (!element) return;

    // Graceful fallback for unsupported browsers.
    if (typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(element);
        }
      },
      {
        threshold,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [threshold]);

  return [elementRef, isVisible];
}

/* ============================================================
   REUSABLE REVEAL COMPONENT
============================================================ */

function Reveal({
  children,
  delay = 0,
  duration = 700,
  from = "up",
  className = "",
}) {
  const [ref, isVisible] = useInView();

  const hiddenPosition =
    from === "right"
      ? "translate-x-12"
      : from === "left"
        ? "-translate-x-12"
        : "translate-y-8";

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${delay}ms`,
        transitionDuration: `${duration}ms`,
      }}
      className={`
        transition-[opacity,transform]
        ease-out
        motion-reduce:!transform-none
        motion-reduce:!opacity-100
        motion-reduce:!transition-none
        ${
          isVisible
            ? "translate-x-0 translate-y-0 opacity-100"
            : `${hiddenPosition} opacity-0`
        }
        ${className}
      `}
    >
      {children}
    </div>
  );
}

/* ============================================================
   REUSABLE SECTION HEADING
============================================================ */

function SectionHeading({ eyebrow, title, intro }) {
  return (
    <Reveal className="mx-auto max-w-3xl text-center">
      <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#1A5FA0]">
        {eyebrow}
      </span>

      <h2 className="mt-3 text-3xl font-extrabold leading-tight text-[#1B2A5C] sm:text-4xl lg:text-[42px]">
        {title}
      </h2>

      <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-[#27B5E8]" />

      {intro && (
        <p className="mt-5 text-sm leading-7 text-slate-600 sm:text-base">
          {intro}
        </p>
      )}
    </Reveal>
  );
}

/* ============================================================
   REUSABLE ICON CONTAINER
============================================================ */

function IconContainer({ icon: Icon, size = "normal" }) {
  return (
    <span
      className={`
        flex shrink-0 items-center justify-center
        rounded-2xl
        bg-gradient-to-br from-[#1D6FD0] to-[#27B5E8]
        shadow-md
        ${size === "large" ? "h-14 w-14" : "h-12 w-12"}
      `}
    >
      <Icon
        className={size === "large" ? "h-7 w-7" : "h-6 w-6"}
        aria-hidden="true"
      />
    </span>
  );
}

/* ============================================================
   1. HERO SECTION
============================================================ */

function Hero() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  return (
    <section className="relative flex min-h-[400px] h-[60vh] max-h-[650px] items-end overflow-hidden bg-[#1B2A5C] sm:min-h-[480px]">

      {/* Hero Background */}
      <img
        src={HERO_IMAGE}
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover object-center"
        onError={(event) => {
          event.currentTarget.style.display = "none";
        }}
      />

      {/* Bottom Gradient */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#101C42]/90 via-[#101C42]/25 to-transparent"
      />

      <div className="relative z-10 mx-auto flex h-full w-full max-w-[1400px] flex-col justify-between px-5 py-8 sm:px-8 lg:px-16 xl:px-24">

        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-sm font-medium text-white">
          <Link
            to="/"
            className="transition-colors hover:text-[#27B5E8]"
          >
            Home
          </Link>

          <span className="mx-3 text-white/60">/</span>

          <span aria-current="page" className="text-[#27B5E8]">
            Careers
          </span>
        </nav>

        {/* Hero Content */}
        <div
          className={`
            max-w-4xl pb-8
            transition-all duration-1000 ease-out
            motion-reduce:!translate-y-0
            motion-reduce:!opacity-100
            motion-reduce:!transition-none
            ${
              loaded
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            }
          `}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#27B5E8]/60 bg-[#1B2A5C]/80 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#27B5E8] sm:text-xs">
            <Briefcase className="h-4 w-4" />
            Join Our Professional Team
          </span>

          <h1 className="mt-5 text-3xl font-extrabold leading-tight text-white drop-shadow-lg sm:text-5xl lg:text-6xl">
            Build Your Career in Infrastructure Excellence
          </h1>

          <div className="mt-5 h-1 w-20 rounded-full bg-[#27B5E8]" />

          <p className="mt-5 max-w-2xl text-sm leading-7 text-white/90 sm:text-lg">
            Be part of a team committed to engineering excellence,
            infrastructure development and building a better future.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   2. EMPLOYEE COMMITMENT
============================================================ */

function EmployeeCommitment() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-[1300px] px-5 sm:px-8">

        <SectionHeading
          eyebrow="Our Work Standard"
          title="Equality, Welfare & Ethical Standards"
          intro="At Gragab Agencies Company Limited, we believe that a strong organization is built on people. We strive to foster an environment that values equality, employee wellbeing, transparency and professional integrity."
        />

        <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {employeePillars.map((item, index) => {
            const Icon = item.icon;

            return (
              <Reveal
                key={item.title}
                delay={index * 120}
                className="h-full"
              >
                <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl bg-[#F5F7FB] p-7 ring-1 ring-slate-200 transition-all duration-500 hover:-translate-y-2 hover:bg-white hover:ring-[#27B5E8]/60 hover:shadow-[0_25px_60px_rgba(26,95,160,0.16)] sm:p-8">

                  {/* Top Accent */}
                  <div
                    className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${item.gradient}`}
                  />

                  <div>
                    <div className="flex items-center justify-between">
                      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#1D6FD0] to-[#27B5E8] shadow-md transition-all duration-300 group-hover:shadow-[0_0_22px_rgba(39,181,232,0.5)]">
                        <Icon className="h-7 w-7 text-white" />
                      </span>

                      <Sparkles
                        aria-hidden="true"
                        className="h-5 w-5 text-[#27B5E8]/60 opacity-0 transition-opacity group-hover:opacity-100"
                      />
                    </div>

                    <span className="mt-6 block text-xs font-bold uppercase tracking-wider text-[#1A5FA0]">
                      {item.subtitle}
                    </span>

                    <h3 className="mt-2 text-xl font-extrabold leading-snug text-[#1B2A5C]">
                      {item.title}
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-slate-600">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-7 border-t border-slate-200 pt-5">
                    <span className="inline-flex items-center gap-2 text-xs font-bold text-[#1B2A5C]">
                      <CheckCircle2
                        className="h-4 w-4 text-emerald-500"
                        aria-hidden="true"
                      />
                      Our Commitment
                    </span>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   3. WHY WORK WITH US
============================================================ */

function WhyWorkWithUs() {
  return (
    <section className="bg-gradient-to-br from-[#EEF3FA] via-[#F5F7FB] to-[#E4EDF8] py-16 sm:py-20">
      <div className="mx-auto max-w-[1300px] px-5 sm:px-8">

        <SectionHeading
          eyebrow="Life At Gragab"
          title="Why Build Your Career With Us?"
          intro="We believe professional growth comes from meaningful work, practical experience and a commitment to delivering quality. At Gragab Agencies, our teams contribute to projects that make a lasting difference."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {culturePoints.map((item, index) => {
            const Icon = item.icon;

            return (
              <Reveal
                key={item.title}
                delay={index * 100}
                className="h-full"
              >
                <article className="group h-full rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 transition-all duration-300 hover:-translate-y-2 hover:ring-[#27B5E8]/60 hover:shadow-[0_20px_45px_rgba(26,95,160,0.16)]">

                  <IconContainer icon={Icon} />

                  <h3 className="mt-5 text-lg font-extrabold leading-snug text-[#1B2A5C]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {item.description}
                  </p>

                  <div className="mt-5 h-1 w-10 rounded-full bg-[#27B5E8] transition-all duration-300 group-hover:w-16" />
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   4. DEPARTMENT STRUCTURE
============================================================ */

function DepartmentStructure() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-[1300px] px-5 sm:px-8">

        <SectionHeading
          eyebrow="Our Structure"
          title="Four Pillars of Operational Excellence"
          intro="Our organizational structure brings together specialized teams working collaboratively to deliver quality projects, maintain operational efficiency and support sustainable growth."
        />

        <div className="mt-12 grid gap-7 md:grid-cols-2">
          {departments.map((department, index) => (
            <Reveal
              key={department.name}
              delay={index * 100}
              className="h-full"
            >
              <article className="group h-full rounded-2xl bg-[#F5F7FB] p-7 ring-1 ring-slate-200 transition-all duration-300 hover:-translate-y-2 hover:bg-white hover:ring-[#27B5E8]/60 hover:shadow-[0_22px_55px_rgba(26,95,160,0.15)] sm:p-8">

                <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-center">

                  <h3 className="text-lg font-extrabold text-[#1B2A5C] sm:text-xl">
                    {department.name}
                  </h3>

                  <span className="w-fit rounded-full bg-[#1A5FA0]/10 px-3 py-2 text-xs font-bold text-[#1A5FA0]">
                    {department.head}
                  </span>
                </div>

                <p className="mt-5 text-sm leading-7 text-slate-600">
                  {department.description}
                </p>

                <div className="mt-5 rounded-xl bg-[#EEF3FA] p-4">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#1A5FA0]">
                    Key Disciplines
                  </span>

                  <p className="mt-2 text-sm leading-6 text-[#1B2A5C]">
                    {department.roles}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   5. MANAGING DIRECTOR'S MESSAGE
============================================================ */

function MDMessageSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section className="bg-gradient-to-br from-[#EEF3FA] via-[#F5F7FB] to-[#E4EDF8] py-16 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">

        <Reveal>
          <div className="rounded-3xl bg-white p-7 shadow-sm ring-1 ring-slate-200 sm:p-10 lg:p-14">

            <div className="grid items-center gap-10 lg:grid-cols-12">

              {/* Leadership Message */}
              <div className="flex flex-col justify-center lg:col-span-8">

                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#1A5FA0]">
                  Leadership Perspective
                </span>

                <h2 className="mt-3 text-2xl font-extrabold leading-tight text-[#1B2A5C] sm:text-3xl lg:text-4xl">
                  A Message from Our Managing Director
                </h2>

                <div className="mt-5 h-1 w-16 rounded-full bg-[#27B5E8]" />

                <blockquote className="mt-7 text-base leading-8 text-slate-600 sm:text-lg">
                  &ldquo;Our strength as a civil works contractor is
                  anchored in our people. From our engineering
                  professionals to our dedicated field teams, we are
                  committed to building infrastructure that connects
                  communities, stands the test of time and upholds the
                  highest standards of integrity.

                  We don't just construct roads and buildings; we build
                  lasting trust.&rdquo;
                </blockquote>

                <div className="mt-8 border-l-4 border-[#27B5E8] pl-5">

                  <h3 className="text-lg font-extrabold text-[#1B2A5C]">
                    Gabriel Gitau Muchuku
                  </h3>

                  <p className="mt-1 text-xs font-bold uppercase tracking-wider text-[#1A5FA0]">
                    Founder & Managing Director
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    Gragab Agencies Company Limited
                  </p>
                </div>
              </div>

              {/* Managing Director Image */}
              <div className="flex justify-center lg:col-span-4">

                <div className="relative h-64 w-64 overflow-hidden rounded-full bg-[#EEF3FA] shadow-xl ring-8 ring-[#1A5FA0]/10 sm:h-72 sm:w-72">

                  {!imageError ? (
                    <img
                      src={MD_IMAGE}
                      alt="Gabriel Gitau Muchuku, Founder and Managing Director of Gragab Agencies"
                      loading="lazy"
                      onError={() => setImageError(true)}
                      className="h-full w-full object-cover object-center"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center text-center">
                      <Building2 className="h-16 w-16 text-[#1A5FA0]/50" />

                      <span className="mt-4 px-5 text-sm font-bold text-[#1B2A5C]">
                        Gabriel Gitau Muchuku
                      </span>

                      <span className="mt-1 text-xs text-slate-500">
                        Managing Director
                      </span>
                    </div>
                  )}

                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ============================================================
   6. CURRENT VACANCIES & CAREER INQUIRIES
============================================================ */

function VacancyAndTalentNotice() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-[1100px] px-5 sm:px-8">

        <SectionHeading
          eyebrow="Recruitment & Opportunities"
          title="Take the Next Step in Your Career"
          intro="We welcome professionals who share our commitment to quality, innovation, responsibility and infrastructure development."
        />

        <Reveal className="mt-12">

          <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-[#F5F7FB] to-[#EEF3FA] p-7 text-center ring-1 ring-slate-200 shadow-sm sm:p-12">

            {/* Vacancy Status */}
            <div className="mx-auto inline-flex items-center gap-2 rounded-full bg-amber-500/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-amber-700 ring-1 ring-amber-500/30">

              <span className="h-2 w-2 animate-pulse rounded-full bg-amber-500" />

              No Active Vacancies
            </div>

            <h3 className="mx-auto mt-7 max-w-3xl text-2xl font-extrabold leading-tight text-[#1B2A5C] sm:text-3xl lg:text-4xl">
              Thank You for Your Interest in Joining Gragab Agencies
            </h3>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
              We currently have no active advertised job openings.
              Recruitment opportunities will be communicated through
              this page as they become available.
            </p>

            {/* Future Opportunities */}
            <div className="mx-auto mt-9 max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">

              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#EEF3FA] text-[#1A5FA0]">
                <RefreshCw className="h-6 w-6" />
              </div>

              <h4 className="mt-4 text-lg font-extrabold text-[#1B2A5C]">
                Stay Connected for Future Opportunities
              </h4>

              <p className="mt-3 text-sm leading-7 text-slate-500">
                Check this page regularly for future recruitment
                announcements across engineering, construction,
                surveying, plant operations, project management
                and corporate administration.
              </p>
            </div>

            {/* Email Contact */}
            <div className="mt-10 flex flex-col items-center justify-center gap-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:text-left sm:p-7">

              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#EEF3FA] text-[#1A5FA0]">
                <Mail className="h-7 w-7" />
              </div>

              <div className="flex-1">
                <h4 className="text-base font-extrabold text-[#1B2A5C]">
                  Have a Career Inquiry?
                </h4>

                <p className="mt-2 text-sm text-slate-500">
                  Contact our team for professional and recruitment-related inquiries.
                </p>

                <a
                  href={`mailto:${HR_EMAIL}?subject=${encodeURIComponent(
                    "Career and Talent Inquiry"
                  )}`}
                  className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-[#1A5FA0] transition-colors hover:text-[#27B5E8] hover:underline"
                >
                  {HR_EMAIL}
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            <p className="mt-7 text-xs text-slate-400">
              Gragab Agencies Company Limited | Careers & Recruitment
            </p>

          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ============================================================
   MAIN CAREERS PAGE
============================================================ */

export default function Careers() {
  return (
    <main className="w-full overflow-x-hidden bg-white text-slate-800">

      <Hero />

      <EmployeeCommitment />

      <WhyWorkWithUs />

      <DepartmentStructure />

      <MDMessageSection />

      <VacancyAndTalentNotice />

    </main>
  );
}
