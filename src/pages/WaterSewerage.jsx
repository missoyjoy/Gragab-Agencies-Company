import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  Droplets,
  ArrowRight,
  CalendarCheck,
  Pipette,
  Waves,
  Building,
  Container,
  Flame,
  Wrench,
  Compass,
  Award,
  Factory,
  Truck,
  ShieldCheck,
} from "lucide-react";

/*
  ------------------------------------------------------------------
  COLORS (From Gragab Profile & Brand Guidelines)
  ------------------------------------------------------------------
  Primary Navy   : #1B2A5C (Text headers, dark backgrounds, high contrast)
  Steel Blue     : #1A5FA0 (Brand secondary, primary action buttons, borders)
  Cyan Accent    : #27B5E8 (Glows, active indicators, highlights)
  Bright Blue    : #1D6FD0 (Gradient stops, emphasis icons, values)
  Off-White      : #F5F7FB (Card fills, background section overlays)
  Soft Blue Tint : #EEF3FA / #E4EDF8 (Subtle card backgrounds, badges)
  ------------------------------------------------------------------
*/

// Hero image (matches standard asset path structure)
const HERO_IMAGE = "/Truck.jpeg";

/* ------------------------------------------------------------------ */
/* DATA (Extracted directly from Gragab Profile)                       */
/* ------------------------------------------------------------------ */

const offerings = [
  {
    icon: Pipette,
    title: "Water Supply Systems",
    text: "Gravity and pumped water supply systems, including extensive pipeline laying and jointing across urban and rural setups.",
  },
  {
    icon: Waves,
    title: "Sewerage Infrastructure",
    text: "Construction, rehabilitation, and structural upgrading of municipal and institutional sewer line systems.",
  },
  {
    icon: Building,
    title: "Storm Water Drainage",
    text: "Comprehensive storm water drainage facilities, structural culverts, and roadside runoff management works.",
  },
  {
    icon: Container,
    title: "Water Storage Tanks & Towers",
    text: "Design and construction of high-capacity water storage tanks, ground reservoirs, and elevated steel/concrete towers.",
  },
  {
    icon: Flame,
    title: "Water & Wastewater Treatment",
    text: "Turnkey water treatment facilities and modern wastewater treatment plants tailored to community and industrial needs.",
  },
  {
    icon: Wrench,
    title: "Plumbing & Sanitary Installations",
    text: "Complete commercial plumbing works, specialized sanitary installations, and heavy-duty utility system repairs.",
  },
  {
    icon: Compass,
    title: "Borehole Drilling & Supervision",
    text: "Professional borehole siting, detailed drilling supervision, casing, and heavy-duty pump installations.",
  },
];

const projects = [
  {
    title: "Construction of Storm Water Drainage Facilities (Kapsuser, Kapsoit, Nyangacho & Majengo)",
    client: "Kericho County",
    value: "97,700,768",
    awarded: "May 2021",
    ongoing: false,
  },
  {
    title: "Rehabilitation & Upgrading of Sewer Line (NHU / NYS HQ Ruaka)",
    client: "National Youth Service (NYS)",
    value: "41,308,509",
    awarded: "Feb 2020",
    ongoing: false,
  },
  {
    title: "Internal Upgrading of Sewer Lines & Sanitary Facilities",
    client: "Moi Teaching & Referral Hospital",
    value: "48,000,000",
    awarded: "Aug 2009",
    ongoing: false,
  },
];

const reasons = [
  {
    icon: Award,
    title: "NCA 2 Water Works",
    text: "Registered under NCA 2 for Water Works (Reg No. 3026/W/1014), allowing us to handle major utility infrastructure projects nationwide.",
  },
  {
    icon: Factory,
    title: "In-House Specialized Machinery",
    text: "Equipped with dedicated backhoes (TLBs), excavators, and trenching plant for rapid pipeline and deep-sewer deployment.",
  },
  {
    icon: Truck,
    title: "Multi-Disciplinary Team",
    text: "Supported by experienced hydrologists, materials engineers, and civil technicians ready to mobilize immediately upon contract award.",
  },
  {
    icon: ShieldCheck,
    title: "Proven Institutional Partner",
    text: "Trusted track record delivering critical water and sanitation infrastructure for institutions like NYS, referral hospitals, and county governments.",
  },
];

/* ------------------------------------------------------------------ */
/* HELPERS & ANIMATIONS                                                */
/* ------------------------------------------------------------------ */

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, inView];
}

function Reveal({
  children,
  from = "up",
  far = false,
  delay = 0,
  duration = 1000,
  className = "",
}) {
  const [ref, inView] = useInView(0.15);
  const hidden =
    from === "right"
      ? far
        ? "translate-x-72 opacity-0"
        : "translate-x-28 opacity-0"
      : "translate-y-8 opacity-0";

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${delay}ms`,
        transitionDuration: `${duration}ms`,
      }}
      className={`transition-all ease-out motion-reduce:transition-none ${
        inView ? "translate-x-0 translate-y-0 opacity-100" : hidden
      } ${className}`}
    >
      {children}
    </div>
  );
}

function SectionHeading({ eyebrow, title, intro }) {
  return (
    <Reveal className="text-center">
      <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#1A5FA0]">
        {eyebrow}
      </span>
      <h2 className="mt-2 text-3xl font-extrabold text-[#1B2A5C] sm:text-4xl">
        {title}
      </h2>
      <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-[#27B5E8]" />
      {intro && (
        <p className="mx-auto mt-5 max-w-3xl text-slate-600 sm:text-base">
          {intro}
        </p>
      )}
    </Reveal>
  );
}

/* ------------------------------------------------------------------ */
/* 1. HERO SECTION                                                     */
/* ------------------------------------------------------------------ */
function Hero() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => setLoaded(true), []);

  return (
    <section className="relative h-[60vh] max-h-[640px] min-h-[380px] overflow-hidden bg-gradient-to-br from-[#1B2A5C] to-[#1A5FA0]">
      <img
        src={HERO_IMAGE}
        alt="Water & Sewerage Works by Gragab Agencies"
        onError={(e) => (e.currentTarget.style.display = "none")}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0d1636]/90 via-[#0d1636]/45 to-[#0d1636]/25" />

      <div className="relative z-10 flex h-full flex-col justify-between px-6 py-8 lg:px-16 xl:px-24">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="text-sm font-medium text-white/80">
          <Link to="/" className="transition hover:text-white hover:underline">
            Home
          </Link>
          <span className="mx-2 text-white/50">/</span>
          <Link to="/services" className="transition hover:text-white hover:underline">
            Services
          </Link>
          <span className="mx-2 text-white/50">/</span>
          <span className="text-[#27B5E8]">Water & Sewerage Works</span>
        </nav>

        {/* Hero Title & Badge */}
        <div
          className={`pb-4 transition-all duration-1000 ${
            loaded ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#27B5E8]/70 bg-[#27B5E8]/15 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#27B5E8] backdrop-blur-md shadow-sm">
            <Droplets className="h-4 w-4 text-[#27B5E8]" /> NCA 2 Water Works Contractor
          </span>
          <h1 className="mt-4 max-w-4xl text-3xl font-extrabold leading-tight text-white drop-shadow-md sm:text-5xl">
            Water Supply & Sewerage Works
          </h1>
          <div className="mt-4 h-1 w-16 rounded-full bg-[#27B5E8]" />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 2. OVERVIEW SECTION                                                 */
/* ------------------------------------------------------------------ */
function Overview() {
  return (
    <section className="w-full bg-white py-10 sm:py-14">
      <Reveal className="w-full px-6 text-center lg:px-16 xl:px-24">
        <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#1A5FA0]">
          Overview
        </span>
        <h2 className="mt-2 text-3xl font-extrabold text-[#1B2A5C] sm:text-4xl">
          Sustainable Water Infrastructure & Modern Sanitation Solutions
        </h2>
        <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
          Gragab Agencies possesses a dedicated water and sanitation engineering capability with broad expertise in the design, construction, and rehabilitation of heavy municipal supply pipelines, storm water systems, treatment facilities, and internal sanitation works across Kenya.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {[
            "NCA 2 · Reg. No. 3026/W/1014",
            "Turnkey Water & Sanitation Projects",
            "Dedicated Excavation Fleet",
          ].map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-[#EEF3FA] px-4 py-2 text-xs font-semibold text-[#1B2A5C] ring-1 ring-[#1A5FA0]/20 transition hover:bg-[#E4EDF8]"
            >
              {tag}
            </span>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 3. WHAT WE OFFER SECTION                                           */
/* ------------------------------------------------------------------ */
function WhatWeOffer() {
  return (
    <section className="w-full bg-gradient-to-br from-[#EEF3FA] via-[#F5F7FB] to-[#E4EDF8] py-12 sm:py-16">
      <div className="w-full px-6 lg:px-16 xl:px-24">
        <SectionHeading
          eyebrow="What We Offer"
          title="Our Water & Sanitation Services"
          intro="Fully integrated in-house solutions engineered to standard regulatory compliance and client specifications."
        />

        <div className="mt-10 flex flex-wrap justify-center gap-5">
          {offerings.map(({ icon: Icon, title, text }, i) => (
            <Reveal
              key={title}
              delay={(i % 4) * 100}
              className="basis-full sm:basis-[calc(50%-0.625rem)] lg:basis-[calc(33.333%-0.8333rem)] xl:basis-[calc(25%-0.9375rem)]"
            >
              <div className="group h-full rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 transition-all duration-300 hover:-translate-y-2 hover:ring-[#27B5E8]/60 hover:shadow-[0_18px_45px_rgba(26,95,160,0.22)]">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#1D6FD0] to-[#27B5E8] shadow-md transition-all duration-300 group-hover:shadow-[0_0_20px_rgba(39,181,232,0.7)]">
                  <Icon className="h-6 w-6 text-white" />
                </span>
                <h3 className="mt-4 text-base font-bold leading-snug text-[#1B2A5C]">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">
                  {text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 4. SELECTED PROJECTS SECTION                                        */
/* ------------------------------------------------------------------ */
function SelectedProjects() {
  return (
    <section className="w-full bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-[1300px] px-4 sm:px-6">
        <SectionHeading
          eyebrow="Our Track Record"
          title="Selected Water & Sewerage Projects"
          intro="Representative projects completed for public sector institutions and county governments."
        />

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map(({ title, client, value, awarded, ongoing }, i) => (
            <Reveal key={title} delay={(i % 3) * 150} className="h-full">
              <div className="flex h-full flex-col rounded-2xl bg-[#F5F7FB] p-6 ring-1 ring-slate-200 transition-all duration-500 hover:-translate-y-2 hover:bg-white hover:ring-[#27B5E8]/60 hover:shadow-[0_22px_55px_rgba(26,95,160,0.25)]">
                <span
                  className={`w-fit rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${
                    ongoing
                      ? "bg-[#27B5E8]/20 text-[#0a86b3]"
                      : "bg-[#1A5FA0]/10 text-[#1A5FA0]"
                  }`}
                >
                  {ongoing ? "Ongoing" : "Completed"}
                </span>
                <h3 className="mt-4 flex-1 text-base font-bold leading-snug text-[#1B2A5C]">
                  {title}
                </h3>
                <div className="mt-5 border-t border-slate-200 pt-4">
                  <p className="text-xl font-extrabold text-[#1D6FD0]">
                    KES {value}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-slate-600">
                    {client}
                  </p>
                  <p className="text-xs text-slate-500">Awarded {awarded}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 text-center">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 rounded-lg bg-[#1A5FA0] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#1B2A5C] hover:shadow-[0_0_24px_rgba(26,95,160,0.5)]"
          >
            View All Projects <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 5. WHY CHOOSE US SECTION                                            */
/* ------------------------------------------------------------------ */
function WhyChooseUs() {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-br from-[#F5F7FB] via-[#E8EAEE] to-[#EEF3FA] py-12 sm:py-16">
      {/* Background Decorative Blur Blobs */}
      <div className="pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full bg-[#27B5E8]/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#1D6FD0]/15 blur-3xl" />

      <div className="relative mx-auto max-w-[1300px] px-4 sm:px-6">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="Why Choose Gragab for Water Works"
        />

        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {reasons.map(({ icon: Icon, title, text }, i) => (
            <Reveal
              key={title}
              from="right"
              far
              delay={i * 120}
              duration={1000}
              className="h-full"
            >
              <div className="group relative h-full cursor-default overflow-hidden rounded-2xl bg-white/70 p-7 shadow-md ring-1 ring-white backdrop-blur-xl transition-all duration-500 ease-out hover:z-20 hover:-translate-y-3 hover:scale-[1.05] hover:bg-white/90 hover:ring-2 hover:ring-[#27B5E8]/60 hover:shadow-[0_25px_70px_rgba(29,111,208,0.28)]">
                <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#1D6FD0] to-[#27B5E8]" />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="relative">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#1D6FD0] to-[#27B5E8] shadow-md transition-shadow duration-500 group-hover:shadow-[0_0_22px_rgba(39,181,232,0.8)]">
                    <Icon className="h-6 w-6 text-white" />
                  </span>
                  <h3 className="mt-5 text-lg font-bold leading-snug text-[#1D6FD0]">
                    {title}
                  </h3>
                  <p className="mt-2 leading-relaxed text-slate-500 text-sm">
                    {text}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 6. CALL TO ACTION SECTION                                           */
/* ------------------------------------------------------------------ */
function CallToAction() {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-r from-[#E4EDF8] via-[#F5F7FB] to-[#E4EDF8] py-8 sm:py-10">
      <div className="pointer-events-none absolute -left-20 -top-20 h-60 w-60 rounded-full bg-[#27B5E8]/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-20 h-60 w-60 rounded-full bg-[#1D6FD0]/10 blur-3xl" />

      <Reveal className="relative flex flex-col items-center justify-center gap-5 px-4 text-center sm:px-6 lg:flex-row lg:gap-10">
        <h2 className="text-xl font-extrabold text-[#1B2A5C] sm:text-2xl lg:whitespace-nowrap lg:text-3xl">
          Need a water or sewerage infrastructure partner? Let’s talk.
        </h2>
        <div className="flex flex-col items-center gap-3 sm:flex-row">
          <Link
            to="/contact"
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#1A5FA0] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#1B2A5C] hover:shadow-[0_0_24px_rgba(26,95,160,0.5)] sm:w-auto"
          >
            Request a Quote <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/contact"
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#1A5FA0]/50 bg-white/60 px-7 py-3 text-sm font-semibold text-[#1B2A5C] backdrop-blur transition hover:bg-[#1A5FA0] hover:text-white hover:shadow-[0_0_24px_rgba(26,95,160,0.4)] sm:w-auto"
          >
            <CalendarCheck className="h-4 w-4" /> Contact Us
          </Link>
        </div>
      </Reveal>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* MAIN PAGE COMPONENT                                                 */
/* ------------------------------------------------------------------ */
export default function WaterSewerage() {
  return (
    <div className="overflow-x-hidden bg-white text-slate-800">
      <Hero />
      <Overview />
      <WhatWeOffer />
      <SelectedProjects />
      <WhyChooseUs />
      <CallToAction />
    </div>
  );
}