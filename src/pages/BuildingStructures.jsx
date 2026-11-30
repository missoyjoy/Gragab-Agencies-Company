import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  HardHat,
  ArrowRight,
  CalendarCheck,
  School,
  Home,
  Factory,
  Layers,
  Wrench,
  Award,
  Truck,
  ShieldCheck,
  Building2,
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
/* DATA (Extracted directly from Gragab Profile - Building Works)      */
/* ------------------------------------------------------------------ */

const offerings = [
  {
    icon: School,
    title: "Institutional Buildings",
    text: "Construction and equipping of modern hospitals, schools, educational training centers, and administrative blocks[cite: 3].",
  },
  {
    icon: Home,
    title: "Residential Housing & Estates",
    text: "Erection of staff housing, police stations/flats, residential blocks, and institutional student hostels[cite: 3].",
  },
  {
    icon: Factory,
    title: "Industrial & Commercial Structures",
    text: "Heavy-duty industrial facilities, commercial warehouses, and corporate structures built to exact specifications[cite: 3].",
  },
  {
    icon: Layers,
    title: "Reinforced Concrete Structures",
    text: "Specialized civil engineering works including bridges, culverts, heavy-duty retaining walls, and ground water reservoirs[cite: 3].",
  },
  {
    icon: Wrench,
    title: "Refurbishment & Rehabilitation",
    text: "Comprehensive structural upgrades, remodeling, and historical or modern asset refurbishment of existing facilities[cite: 3].",
  },
];

const projects = [
  {
    title: "Construction of Institutional Management Training Centre, Kenya Technical Teachers College (KTTC)",
    client: "KTTC",
    value: "231,760,100",
    awarded: "Dec 2012",
    ongoing: false,
  },
  {
    title: "Erection & Completion of Boys Hostel, Kenya Institute of Mass Communication",
    client: "Ministry of Information & Comms",
    value: "119,945,800",
    awarded: "Jan 2011",
    ongoing: false,
  },
  {
    title: "Construction of Classrooms & Workshop, NYS Engineering Institute",
    client: "Ministry of Youth Affairs",
    value: "88,794,355",
    awarded: "May 2011",
    ongoing: false,
  },
  {
    title: "Construction of 112 No. Type E Flats, Karatina Police Station",
    client: "Office of the President",
    value: "79,726,519",
    awarded: "Apr 2012",
    ongoing: false,
  },
  {
    title: "Construction of Four-Storey Twin Block, 16 No. Type E Flats, GSU Chepchoina",
    client: "Office of the President",
    value: "72,120,555",
    awarded: "May 2012",
    ongoing: false,
  },
  {
    title: "Construction of Highland Type E District HQ, Starehe",
    client: "Ministry of Public Works",
    value: "29,983,891",
    awarded: "Feb 2011",
    ongoing: false,
  },
];

const reasons = [
  {
    icon: Award,
    title: "NCA 2 Building Works",
    text: "Registered under NCA 2 for Building Works (Reg No. 3026/B/1014), certifying capacity for major institutional and civil architectural structures[cite: 2, 7].",
  },
  {
    icon: Factory,
    title: "In-House Concrete Batching Plant",
    text: "Equipped with an on-site concrete batching plant ensuring structural integrity, strict quality control, and zero supply dependency[cite: 3].",
  },
  {
    icon: Truck,
    title: "Heavy Haulage & Equipment Fleet",
    text: "Supported by a massive fleet of 18-tonne tippers, excavators, and heavy logistics plant for seamless material delivery[cite: 3, 4].",
  },
  {
    icon: ShieldCheck,
    title: "Trusted Public Sector Partner",
    text: "Proven record delivering specialized government infrastructure, police housing units, training institutions, and public works[cite: 6].",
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
        alt="Building & Civil Structures by Gragab Agencies"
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
          <span className="text-[#27B5E8]">Building & Civil Structures</span>
        </nav>

        {/* Hero Title & Badge */}
        <div
          className={`pb-4 transition-all duration-1000 ${
            loaded ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#27B5E8]/70 bg-[#27B5E8]/15 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#27B5E8] backdrop-blur-md shadow-sm">
            <HardHat className="h-4 w-4 text-[#27B5E8]" /> NCA 2 Building Works Contractor
          </span>
          <h1 className="mt-4 max-w-4xl text-3xl font-extrabold leading-tight text-white drop-shadow-md sm:text-5xl">
            Building & Civil Structures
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
          Constructing Excellence Across Institutional and Residential Assets
        </h2>
        <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
          Gragab Agencies constructs and rehabilitates a broad spectrum of heavy building types for government ministries, public institutions, and corporate clients[cite: 3]. Backed by an in-house concrete batching plant and structural expertise, we deliver enduring architecture built to precise regulatory and engineering standards[cite: 3].
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {[
            "NCA 2 · Reg. No. 3026/B/1014",
            "Institutional & Residential Facilities",
            "In-House Concrete Batching Plant",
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
          title="Our Building & Civil Works Services"
          intro="Comprehensive construction solutions spanning institutional developments, residential housing complexes, and structural engineering."
        />

        <div className="mt-10 flex flex-wrap justify-center gap-5">
          {offerings.map(({ icon: Icon, title, text }, i) => (
            <Reveal
              key={title}
              delay={(i % 4) * 100}
              className="basis-full sm:basis-[calc(50%-0.625rem)] lg:basis-[calc(33.333%-0.8333rem)] xl:basis-[calc(33.333%-0.8333rem)]"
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
          title="Selected Building Projects"
          intro="Landmark institutional and state projects successfully delivered across Kenya."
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
          title="Why Choose Gragab for Building Works"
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
          Planning an institutional or building construction project? Let’s talk.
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
export default function BuildingStructures() {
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