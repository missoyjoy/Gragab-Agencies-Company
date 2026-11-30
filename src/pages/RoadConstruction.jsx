import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  Construction,
  ArrowRight,
  CalendarCheck,
  Route,
  Wrench,
  Layers,
  Waves,
  TrafficCone,
  Landmark,
  Mountain,
  Award,
  Factory,
  Truck,
  ShieldCheck,
} from "lucide-react";

/*
  COLORS (from the company profile + logo)
  Deep navy #1B2A5C   Steel blue #1A5FA0   Cyan accent #27B5E8
  Bright blue #1D6FD0   Soft off-white #F5F7FB   Faded blue #EEF3FA / #E4EDF8
*/

/* ------------------------------------------------------------------ */
/* DATA (from the company profile)                                     */
/* ------------------------------------------------------------------ */

// Placeholder hero image: public/Truck.jpeg
const HERO_IMAGE = "/Truck.jpeg";

const offerings = [
  { icon: Route, title: "Bitumen Road Construction", text: "New roads and upgrades to bitumen standard, in surface dressing or asphalt concrete." },
  { icon: Wrench, title: "Performance-Based Maintenance", text: "Maintenance contracts that keep national and county roads in service year after year." },
  { icon: CalendarCheck, title: "Periodic & Routine Maintenance", text: "Planned upkeep of classified and urban roads that extends their working life." },
  { icon: Layers, title: "Pavement Rehabilitation", text: "Overlays and structural repairs that bring worn pavements back to life." },
  { icon: Waves, title: "Drainage & Culverts", text: "Storm water drainage, culverts and roadside structures that protect the road." },
  { icon: TrafficCone, title: "Road Marking & Safety", text: "Road marking, signage and safety furniture for safer journeys." },
  { icon: Landmark, title: "Bridges", text: "Design, construction and rehabilitation of bridges." },
  { icon: Mountain, title: "Earthworks & Gravelling", text: "Earthworks, grading and gravelling that lay a solid foundation." },
];

const projects = [
  { title: "Reconstruction of Mamboleo–Miwani–Chemelil–Muhoroni–Kipsitet Road to Bitumen Standard (Lot 2)", client: "KeNHA", value: "1,985,886,753", awarded: "Mar 2021", ongoing: true },
  { title: "Dualling of Meru Town Roads (B66/A9) Phase 1", client: "KeNHA", value: "1,898,392,608", awarded: "Jun 2022", ongoing: true },
  { title: "Upgrading to Bitumen Standards: Kapcherop–Makutano–Kapyego–Chesoi Roads, Elgeyo Marakwet County", client: "KeRRA", value: "589,166,030", awarded: "Apr 2022", ongoing: true },
  { title: "Performance Based Contract: Maintenance of Outering Rd/Kangundo–Kamulu (B63)", client: "KeNHA", value: "583,333,952", awarded: "Mar 2022", ongoing: true },
  { title: "Performance Based Contract: Maintenance of Mai Mahiu–Duka Moja (B7) Road", client: "KeNHA", value: "982,688,955", awarded: "Feb 2019", ongoing: false },
  { title: "Upgrading to Bitumen Standards: Othaya Town Roads", client: "KURA", value: "454,137,100", awarded: "Jun 2020", ongoing: false },
];

const reasons = [
  { icon: Award, title: "NCA 1 Road Works", text: "The highest road works category, so we can bid for and deliver road contracts of any value." },
  { icon: Factory, title: "In-house Asphalt Production", text: "Our two asphalt mixing plants (120 t/hr and 60 t/hr) remove supply chain delays." },
  { icon: Truck, title: "Own Plant & Equipment", text: "Graders, rollers, bitumen distributors, tippers and more, ready to mobilise with no hired plant." },
  { icon: ShieldCheck, title: "Trusted by Road Authorities", text: "Over 25 completed road contracts for KeNHA, KURA and KeRRA." },
];

/* ------------------------------------------------------------------ */
/* HELPERS                                                             */
/* ------------------------------------------------------------------ */

function useInView(threshold = 0.2) {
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

/* Slides / fades its children in when they scroll into view */
function Reveal({ children, from = "up", far = false, delay = 0, duration = 1100, className = "" }) {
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
      style={{ transitionDelay: `${delay}ms`, transitionDuration: `${duration}ms` }}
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
      <h2 className="mt-2 text-3xl font-extrabold text-[#1B2A5C] sm:text-4xl">{title}</h2>
      <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-[#27B5E8]" />
      {intro && <p className="mx-auto mt-5 max-w-3xl text-slate-600">{intro}</p>}
    </Reveal>
  );
}

/* ------------------------------------------------------------------ */
/* 1. HERO                                                             */
/* ------------------------------------------------------------------ */
function Hero() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => setLoaded(true), []);

  return (
    <section className="relative h-[60vh] max-h-[640px] min-h-[380px] overflow-hidden bg-gradient-to-br from-[#1B2A5C] to-[#1A5FA0]">
      <img
        src={HERO_IMAGE}
        alt="Road construction by Gragab Agencies"
        onError={(e) => (e.currentTarget.style.display = "none")}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0d1636]/85 via-[#0d1636]/35 to-[#0d1636]/20" />

      <div className="relative z-10 flex h-full flex-col justify-between px-6 py-8 lg:px-16 xl:px-24">
        <nav aria-label="Breadcrumb" className="text-sm text-white/75">
          <Link to="/" className="hover:text-white">Home</Link>
          <span className="mx-2">/</span>
          <Link to="/services" className="hover:text-white">Services</Link>
          <span className="mx-2">/</span>
          <span className="text-white">Road Construction & Maintenance</span>
        </nav>

        <div
          className={`pb-4 transition-all duration-1000 ${
            loaded ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#27B5E8]/70 bg-[#27B5E8]/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#27B5E8] backdrop-blur">
            <Construction className="h-4 w-4" /> NCA 1 Road Works Contractor
          </span>
          <h1 className="mt-4 max-w-4xl text-3xl font-extrabold leading-tight text-white drop-shadow-lg sm:text-5xl">
            Road Construction & Maintenance
          </h1>
          <div className="mt-4 h-1 w-16 rounded-full bg-[#27B5E8]" />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 2. OVERVIEW                                                         */
/* ------------------------------------------------------------------ */
function Overview() {
  return (
    <section className="w-full bg-white py-10 sm:py-14">
      <Reveal className="w-full px-6 text-center lg:px-16 xl:px-24">
        <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#1A5FA0]">
          Overview
        </span>
        <h2 className="mt-2 text-3xl font-extrabold text-[#1B2A5C] sm:text-4xl">
          The Roads Kenya Drives On, Built and Kept in Service
        </h2>
        <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
          Road works make up over 92% of our project portfolio by value. We deliver
          the full spectrum of road infrastructure, from design through to
          construction and performance-based maintenance, for KeNHA, KURA, KeRRA,
          county governments and national ministries, supported by our own asphalt
          mixing plants and a full fleet of road plant.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {["NCA 1 · Reg. No. 3026/R/0314", "92% of our portfolio by value", "KeNHA · KURA · KeRRA"].map((c) => (
            <span
              key={c}
              className="rounded-full bg-[#E4EDF8] px-4 py-2 text-xs font-semibold text-[#1B2A5C] ring-1 ring-[#1A5FA0]/20"
            >
              {c}
            </span>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 3. WHAT WE OFFER                                                    */
/* ------------------------------------------------------------------ */
function WhatWeOffer() {
  return (
    <section className="w-full bg-gradient-to-br from-[#EEF3FA] via-[#F5F7FB] to-[#E4EDF8] py-12 sm:py-16">
      <div className="w-full px-6 lg:px-16 xl:px-24">
        <SectionHeading
          eyebrow="What We Offer"
          title="Our Road Works Services"
          intro="Every service below is delivered in-house, with our own plant and equipment, to the specifications our clients set."
        />

        <div className="mt-10 flex flex-wrap justify-center gap-5">
          {offerings.map(({ icon: Icon, title, text }, i) => (
            <Reveal
              key={title}
              delay={(i % 4) * 120}
              className="basis-full sm:basis-[calc(50%-0.625rem)] lg:basis-[calc(33.333%-0.8333rem)] xl:basis-[calc(25%-0.9375rem)]"
            >
              <div className="group h-full rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 transition-all duration-300 hover:-translate-y-2 hover:ring-[#27B5E8]/60 hover:shadow-[0_18px_45px_rgba(26,95,160,0.25)]">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#1D6FD0] to-[#27B5E8] shadow-md transition-shadow duration-300 group-hover:shadow-[0_0_20px_rgba(39,181,232,0.7)]">
                  <Icon className="h-6 w-6 text-white" />
                </span>
                <h3 className="mt-4 text-base font-bold leading-snug text-[#1B2A5C]">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 4. SELECTED PROJECTS                                                */
/* ------------------------------------------------------------------ */
function SelectedProjects() {
  return (
    <section className="w-full bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-[1300px] px-4 sm:px-6">
        <SectionHeading
          eyebrow="Our Work"
          title="Selected Road Projects"
          intro="Contracts we have delivered, and are delivering, for Kenya’s national road authorities."
        />

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map(({ title, client, value, awarded, ongoing }, i) => (
            <Reveal key={title} delay={(i % 3) * 150} className="h-full">
              <div className="flex h-full flex-col rounded-2xl bg-[#F5F7FB] p-6 ring-1 ring-slate-200 transition-all duration-500 hover:-translate-y-2 hover:bg-white hover:ring-[#27B5E8]/60 hover:shadow-[0_22px_55px_rgba(26,95,160,0.28)]">
                <span
                  className={`w-fit rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${
                    ongoing ? "bg-[#27B5E8]/20 text-[#0a86b3]" : "bg-[#1A5FA0]/10 text-[#1A5FA0]"
                  }`}
                >
                  {ongoing ? "Ongoing" : "Completed"}
                </span>
                <h3 className="mt-4 flex-1 text-base font-bold leading-snug text-[#1B2A5C]">{title}</h3>
                <div className="mt-5 border-t border-slate-200 pt-4">
                  <p className="text-xl font-extrabold text-[#1D6FD0]">KES {value}</p>
                  <p className="mt-1 text-sm font-semibold text-slate-600">{client}</p>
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
/* 5. WHY CHOOSE US FOR ROADS                                          */
/* ------------------------------------------------------------------ */
function WhyChooseUs() {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-br from-[#F5F7FB] via-[#E8EAEE] to-[#EEF3FA] py-12 sm:py-16">
      <div className="pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full bg-[#27B5E8]/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#1D6FD0]/15 blur-3xl" />

      <div className="relative mx-auto max-w-[1300px] px-4 sm:px-6">
        <SectionHeading eyebrow="Why Choose Us" title="Why Choose Us for Roads" />

        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {reasons.map(({ icon: Icon, title, text }, i) => (
            // Outer wrapper slides in from the right; inner card does the glassy hover pop-up
            <Reveal key={title} from="right" far delay={i * 400} duration={1700} className="h-full">
              <div
                className="group relative h-full cursor-default overflow-hidden rounded-2xl bg-white/60 p-7 shadow-md ring-1 ring-white backdrop-blur-xl transition-all duration-500 ease-out
                  hover:z-20 hover:-translate-y-3 hover:scale-[1.06] hover:bg-white/85 hover:ring-2 hover:ring-[#27B5E8]/60
                  hover:shadow-[0_25px_70px_rgba(29,111,208,0.3),0_0_45px_rgba(39,181,232,0.45)]"
              >
                <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#1D6FD0] to-[#27B5E8]" />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="relative">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#1D6FD0] to-[#27B5E8] shadow-md transition-shadow duration-500 group-hover:shadow-[0_0_22px_rgba(39,181,232,0.8)]">
                    <Icon className="h-6 w-6 text-white" />
                  </span>
                  <h3 className="mt-5 text-lg font-bold leading-snug text-[#1D6FD0]">{title}</h3>
                  <p className="mt-2 leading-relaxed text-slate-500">{text}</p>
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
/* 6. CALL TO ACTION                                                   */
/* ------------------------------------------------------------------ */
function CallToAction() {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-r from-[#E4EDF8] via-[#F5F7FB] to-[#E4EDF8] py-8 sm:py-10">
      <div className="pointer-events-none absolute -left-20 -top-20 h-60 w-60 rounded-full bg-[#27B5E8]/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-20 h-60 w-60 rounded-full bg-[#1D6FD0]/10 blur-3xl" />

      <Reveal className="relative flex flex-col items-center justify-center gap-5 px-4 text-center sm:px-6 lg:flex-row lg:gap-10">
        <h2 className="text-xl font-extrabold text-[#1B2A5C] sm:text-2xl lg:whitespace-nowrap lg:text-3xl">
          Planning a road project? Let’s talk.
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
/* PAGE                                                                */
/* ------------------------------------------------------------------ */
export default function RoadConstruction() {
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