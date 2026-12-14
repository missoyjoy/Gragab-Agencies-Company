import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  Eye,
  Target,
  ShieldCheck,
  BadgeCheck,
  Leaf,
  ClipboardCheck,
  Lightbulb,
  Users,
  Award,
  Factory,
  Trophy,
  Clock,
  Truck,
  Layers,
  Construction,
  Droplets,
  HardHat,
  CalendarDays,
  FileText,
  MapPin,
  ArrowRight,
  CheckCircle2,
  X,
} from "lucide-react";

/*
  COLORS (from the company profile + logo)
  Deep navy   #1B2A5C   Steel blue #1A5FA0   Cyan accent #27B5E8
  Bright blue #1D6FD0 (card wording)
  Profile grey #E8EAEE  Soft off-white #F5F7FB
  Faded blue tints #EEF3FA / #E4EDF8 / #DCE8F7
*/

/* ------------------------------------------------------------------ */
/* DATA (all taken from the company profile)                           */
/* ------------------------------------------------------------------ */

const coreValues = [
  {
    icon: ShieldCheck,
    title: "Professionalism & Integrity",
    text: "The highest standards of conduct in every contract we undertake.",
  },
  {
    icon: BadgeCheck,
    title: "Quality & Attention to Detail",
    text: "Care and precision across every phase, from start to handover.",
  },
  {
    icon: Leaf,
    title: "Environmental Consciousness",
    text: "Construction methods that respect the environment and the climate.",
  },
  {
    icon: ClipboardCheck,
    title: "Accountability & Transparency",
    text: "Clear, honest project management our clients can rely on.",
  },
  {
    icon: Lightbulb,
    title: "Efficiency & Innovation",
    text: "Smart use of plant and resources to deliver on time.",
  },
  {
    icon: Users,
    title: "Collaboration",
    text: "Working hand in hand with clients, communities and regulators.",
  },
];

const reasons = [
  {
    icon: Award,
    title: "NCA 1 Road Works Contractor",
    text: "The highest road works NCA category, eligible for any road contract value.",
  },
  {
    icon: Factory,
    title: "In-house Asphalt Production",
    text: "We own 120 t/hr and 60 t/hr asphalt mixing plants, which eliminates supply chain delays.",
  },
  {
    icon: Trophy,
    title: "Proven with KeNHA, KURA & KeRRA",
    text: "Over 25 completed road contracts with Kenya’s national road authorities.",
  },
  {
    icon: Clock,
    title: "Over 25 Years of Operation",
    text: "Incorporated in 1997, with deep institutional knowledge and lasting client relationships.",
  },
  {
    icon: Truck,
    title: "Own Plant & Equipment Fleet",
    text: "Full road, water and building equipment for rapid mobilisation, with no dependence on hired plant.",
  },
  {
    icon: Layers,
    title: "Multi-Sector Capacity",
    text: "Road, water and building works under one contractor, ideal for integrated projects.",
  },
];

// These reuse the 3 service photos from the Home page (public/services/)
const ncaCards = [
  {
    key: "roads",
    icon: Construction,
    title: "Road Works",
    classLabel: "NCA 1",
    regNo: "3026/R/0314",
    summary:
      "Our road works registration is in the highest NCA category, eligible for any road contract value.",
    description: "Unlimited road works contracts",
    covers: [
      "Construction and upgrading of roads to bitumen standard",
      "Performance-based maintenance contracts for national and county roads",
      "Periodic and routine maintenance of classified and urban roads",
      "Pavement rehabilitation, overlays and structural repairs",
      "Bridge design, construction and rehabilitation",
      "Earthworks, grading and gravelling",
    ],
    image: "/Road1.jpeg",
    to: "/services/roads",
  },
  {
    key: "water",
    icon: Droplets,
    title: "Water Works",
    classLabel: "NCA 2",
    regNo: "3026/W/1014",
    summary:
      "Our dedicated water and sanitation capability, registered for water supply, sewerage and drainage.",
    description: "Water supply, sewerage & drainage works",
    covers: [
      "Gravity and pumped water supply systems",
      "Sewerage construction, rehabilitation and upgrading",
      "Storm water drainage facilities and culverts",
      "Water storage tanks, reservoirs and elevated towers",
      "Water and waste water treatment works",
      "Borehole siting, drilling supervision and pump installation",
    ],
    image: "/Water4.jpg",
    to: "/services/water",
  },
  {
    key: "building",
    icon: HardHat,
    title: "Building Works",
    classLabel: "NCA 2",
    regNo: "3026/B/1014",
    summary:
      "Our building works registration covers structures for government and institutional clients.",
    description: "Institutional, residential & civil structures",
    covers: [
      "Institutional buildings: hospitals, schools, offices, training centres",
      "Residential buildings: staff housing, police flats, hostels",
      "Industrial and commercial structures",
      "Reinforced concrete structures: bridges, culverts, retaining walls, reservoirs",
      "Rehabilitation and refurbishment of existing facilities",
    ],
    image: "/hero/kttc1.jpeg",
    to: "/services/building",
  },
];

/* ------------------------------------------------------------------ */
/* HELPERS                                                             */
/* ------------------------------------------------------------------ */

/* True once the element has scrolled into view (fires once) */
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

/* Slides / fades its children in when they scroll into view.
   `far` makes the side slides start much further away, so they are easy to notice. */
function Reveal({ children, from = "up", far = false, delay = 0, duration = 1100, className = "" }) {
  const [ref, inView] = useInView(0.15);

  const hiddenClass = {
    up: "translate-y-8 opacity-0",
    right: far ? "translate-x-72 opacity-0" : "translate-x-28 opacity-0",
    left: far ? "-translate-x-72 opacity-0" : "-translate-x-28 opacity-0",
  }[from];

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms`, transitionDuration: `${duration}ms` }}
      className={`transition-all ease-out motion-reduce:transition-none ${
        inView ? "translate-x-0 translate-y-0 opacity-100" : hiddenClass
      } ${className}`}
    >
      {children}
    </div>
  );
}

/* Section heading used by sections 2 to 5 */
function SectionHeading({ eyebrow, title }) {
  return (
    <Reveal className="text-center">
      <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#1A5FA0]">
        {eyebrow}
      </span>
      <h2 className="mt-2 text-3xl font-extrabold text-[#1B2A5C] sm:text-4xl">{title}</h2>
      <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-[#27B5E8]" />
    </Reveal>
  );
}

/* Modal that opens when an NCA card is clicked */
function NcaModal({ item, onClose }) {
  const closeRef = useRef(null);
  const Icon = item.icon;

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="nca-modal-title"
    >
      {/* glassy backdrop */}
      <div
        className="nca-fade absolute inset-0 bg-[#1B2A5C]/50 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="nca-pop relative z-10 max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-white/90 shadow-2xl ring-1 ring-white backdrop-blur-xl">
        {/* image header */}
        <div className="relative flex h-52 items-center justify-center overflow-hidden bg-gradient-to-br from-[#1B2A5C] to-[#1A5FA0]">
          <Icon className="h-14 w-14 text-white/60" />
          <img
            src={item.image}
            alt={item.title}
            onError={(e) => (e.currentTarget.style.display = "none")}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1B2A5C]/70 to-transparent" />
          <h3
            id="nca-modal-title"
            className="absolute bottom-4 left-6 text-2xl font-extrabold text-white sm:text-3xl"
          >
            {item.title}
          </h3>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/85 text-[#1B2A5C] shadow-md backdrop-blur transition hover:bg-white hover:shadow-[0_0_18px_rgba(39,181,232,0.7)]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl bg-[#E4EDF8] p-4">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#1A5FA0]">
                Registration No.
              </p>
              <p className="mt-1 font-mono text-lg font-bold text-[#1B2A5C]">{item.regNo}</p>
            </div>
            <div className="rounded-xl bg-[#E4EDF8] p-4">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#1A5FA0]">
                Class
              </p>
              <p className="mt-1 text-lg font-bold text-[#1B2A5C]">{item.classLabel}</p>
            </div>
            <div className="rounded-xl bg-[#E4EDF8] p-4">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#1A5FA0]">
                Description
              </p>
              <p className="mt-1 text-sm font-bold leading-snug text-[#1B2A5C]">
                {item.description}
              </p>
            </div>
          </div>

          <p className="mt-6 leading-relaxed text-slate-600">{item.summary}</p>
          <p className="mt-3 text-sm leading-relaxed text-slate-500">
            Gragab Agencies holds an active NCA Contractor Registration Certificate and
            Annual Practising Licence in this category.
          </p>

          <h4 className="mt-6 font-bold text-[#1B2A5C]">What this covers</h4>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {item.covers.map((c) => (
              <li
                key={c}
                className="flex items-start gap-2 rounded-lg bg-[#F5F7FB] px-3 py-2 text-sm font-medium text-[#1B2A5C]"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1A5FA0]" />
                {c}
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              to={item.to}
              onClick={onClose}
              className="inline-flex items-center gap-2 rounded-lg bg-[#1A5FA0] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1B2A5C] hover:shadow-[0_0_22px_rgba(26,95,160,0.5)]"
            >
              View This Service <ArrowRight className="h-4 w-4" />
            </Link>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-[#1A5FA0]/40 px-5 py-2.5 text-sm font-semibold text-[#1B2A5C] transition hover:bg-[#E4EDF8]"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 1. ABOUT US: soft grey, text left, plain logo right, full width     */
/* ------------------------------------------------------------------ */
function AboutIntro() {
  return (
    <section className="w-full bg-[#E8EAEE] py-12 sm:py-16">
      <div className="grid w-full items-center gap-10 px-6 lg:grid-cols-2 lg:gap-16 lg:px-16 xl:px-24">
        {/* LEFT: about us text */}
        <Reveal>
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#1A5FA0]">
            Who We Are
          </span>
          <h1 className="mt-2 text-3xl font-extrabold text-[#1B2A5C] sm:text-4xl lg:text-5xl">
            About Us
          </h1>
          <div className="mt-4 h-1 w-16 rounded-full bg-[#27B5E8]" />

          <p className="mt-6 leading-relaxed text-slate-600">
            Gragab Agencies Company Limited was incorporated under the Companies Act
            of Kenya on 2nd December 1997 (Certificate No. C.79001). Over more than
            two decades of continuous operation, the firm has grown into a
            well-established civil works contractor specialising in road
            construction and maintenance, building works, and water and sewerage
            infrastructure across Kenya.
          </p>
          <p className="mt-4 leading-relaxed text-slate-600">
            We are registered with the National Construction Authority under three
            categories: NCA 1 for Road Works, NCA 2 for Water Works and NCA 2 for
            Building Works. With a cumulative project portfolio exceeding KES 10
            billion and contracts awarded by KeNHA, KURA, KeRRA, county governments
            and key government ministries, we have shown a consistent capacity to
            deliver large-scale infrastructure on time and to specification.
          </p>
          <p className="mt-4 leading-relaxed text-slate-600">
            Headquartered on our own land along Old Mombasa Road, opposite Jomo
            Kenyatta International Airport (JKIA), Nairobi, we operate with a
            permanent professional workforce supported by specialist consultants. We
            have the plant, equipment and financial capacity to handle simultaneous
            multi-site projects, and the company is led by its Founder and Managing
            Director, Gabriel Gitau Muchuku.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            {[
              { icon: CalendarDays, label: "Incorporated 2 Dec 1997" },
              { icon: FileText, label: "Certificate No. C.79001" },
              { icon: MapPin, label: "Old Mombasa Road, Opp. JKIA" },
            ].map(({ icon: Icon, label }) => (
              <span
                key={label}
                className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#1B2A5C] shadow-sm ring-1 ring-slate-200"
              >
                <Icon className="h-4 w-4 text-[#1A5FA0]" />
                {label}
              </span>
            ))}
          </div>
        </Reveal>

        {/* RIGHT: plain logo. Glassy glow and pop-out only on hover */}
        <Reveal delay={200}>
          <div
            className="group relative mx-auto max-w-md cursor-pointer overflow-hidden rounded-3xl p-8 transition-all duration-500 ease-out
              hover:-translate-y-2 hover:scale-110 hover:bg-white/50 hover:ring-1 hover:ring-white hover:backdrop-blur-xl
              hover:shadow-[0_25px_70px_rgba(26,95,160,0.3),0_0_45px_rgba(39,181,232,0.4)]"
          >
            <img
              src="/GragabSharplogo.png"
              alt="Gragab Agencies Company Limited logo"
              className="relative z-10 mx-auto max-h-[360px] w-full object-contain drop-shadow-[0_10px_20px_rgba(27,42,92,0.18)] transition-all duration-500 group-hover:drop-shadow-[0_0_20px_rgba(39,181,232,0.55)]"
            />
            {/* glass shine that sweeps across on hover */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-20 w-1/2 -translate-x-full -skew-x-12 bg-gradient-to-r from-transparent via-white/70 to-transparent opacity-0 transition-all duration-1000 ease-out group-hover:translate-x-[240%] group-hover:opacity-100"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 2. OUR VISION & MISSION: two full-width columns, same background    */
/* ------------------------------------------------------------------ */
function VisionMission() {
  const panels = [
    {
      icon: Eye,
      title: "Vision",
      text: "To be the leading civil works contractor in East and Central Africa, recognised for quality, reliability and innovation in road, water and building construction.",
    },
    {
      icon: Target,
      title: "Mission",
      text: "To deliver infrastructure projects of the highest quality, on time, within budget and in full compliance with client specifications and regulatory standards, while building lasting relationships with clients through consistent service excellence.",
    },
  ];

  return (
    <section className="w-full overflow-hidden bg-[#E4EDF8]">
      <div className="px-6 pb-2 pt-10 sm:pt-12">
        <SectionHeading eyebrow="What Drives Us" title="Our Vision & Mission" />
      </div>

      <div className="grid w-full md:grid-cols-2">
        {panels.map(({ icon: Icon, title, text }, i) => (
          // Both columns slide in slowly from the left, one after the other
          <Reveal key={title} from="left" far delay={i * 450} duration={1700} className="h-full">
            <div className="h-full px-6 py-10 sm:py-12 lg:px-16 xl:px-24">
              <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#1D6FD0] to-[#27B5E8] shadow-lg">
                <Icon className="h-8 w-8 text-white" />
              </span>
              <h3 className="mt-5 text-2xl font-bold text-[#1B2A5C]">{title}</h3>
              <p className="mt-3 text-base font-normal leading-relaxed text-slate-600">
                {text}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 3. OUR CORE VALUES: 6 columns, faded background, cards pop          */
/* ------------------------------------------------------------------ */
function CoreValues() {
  return (
    <section className="w-full bg-gradient-to-br from-[#F5F7FB] via-[#EEF3FA] to-[#E8EAEE] py-12 sm:py-16">
      <div className="w-full px-6 lg:px-16 xl:px-24">
        <SectionHeading eyebrow="What We Stand For" title="Our Core Values" />

        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
          {coreValues.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 100} className="h-full">
              <div className="group h-full cursor-default rounded-2xl bg-white p-6 text-center shadow-lg ring-1 ring-white transition-all duration-500 hover:z-10 hover:-translate-y-3 hover:scale-[1.07] hover:ring-2 hover:ring-[#27B5E8]/60 hover:shadow-[0_25px_60px_rgba(29,111,208,0.3),0_0_40px_rgba(39,181,232,0.4)]">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#1D6FD0] to-[#27B5E8] shadow-md transition-shadow duration-500 group-hover:shadow-[0_0_22px_rgba(39,181,232,0.8)]">
                  <Icon className="h-7 w-7 text-white" />
                </span>
                <h3 className="mt-4 text-base font-bold leading-snug text-[#1B2A5C]">
                  {title}
                </h3>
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
/* 4. WHY GRAGAB AGENCIES: 6 glass cards sliding in from the right     */
/* ------------------------------------------------------------------ */
function WhyGragab() {
  return (
    <section className="relative w-full overflow-hidden bg-white py-12 sm:py-16">
      {/* soft glows so the glass cards have something to blur */}
      <div className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-[#27B5E8]/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-[#1D6FD0]/15 blur-3xl" />

      <div className="relative mx-auto max-w-[1300px] px-4 sm:px-6">
        <SectionHeading eyebrow="Our Strengths" title="Why Gragab Agencies" />

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reasons.map(({ icon: Icon, title, text }, i) => (
            // Outer wrapper slides in slowly from far right, one by one; inner card does the hover pop-up
            <Reveal key={title} from="right" far delay={(i % 3) * 450} duration={1900}>
              <div
                className="group relative h-full cursor-default overflow-hidden rounded-2xl bg-white/60 p-7 shadow-md ring-1 ring-slate-200 backdrop-blur-xl transition-all duration-500 ease-out
                  hover:z-20 hover:-translate-y-3 hover:scale-[1.07] hover:bg-white/80 hover:ring-2 hover:ring-[#27B5E8]/60
                  hover:shadow-[0_25px_70px_rgba(29,111,208,0.3),0_0_45px_rgba(39,181,232,0.45)]"
              >
                <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#1D6FD0] to-[#27B5E8]" />
                {/* glass sheen on hover */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                <div className="relative">
                  <span className="text-sm font-bold tracking-widest text-[#27B5E8]">
                    0{i + 1}
                  </span>
                  <h3 className="mt-2 text-xl font-bold leading-snug text-[#1D6FD0]">
                    {title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-slate-500">{text}</p>

                  <span className="mt-5 flex h-11 w-11 items-center justify-center rounded-xl bg-[#1D6FD0]/10 transition-all duration-500 group-hover:bg-[#1D6FD0] group-hover:shadow-[0_0_22px_rgba(39,181,232,0.7)]">
                    <Icon className="h-5 w-5 text-[#1D6FD0] transition-colors duration-500 group-hover:text-white" />
                  </span>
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
/* 5. NCA REGISTRATION & COMPLIANCE: 3 cards that open a modal         */
/* ------------------------------------------------------------------ */
function NcaCompliance() {
  const [active, setActive] = useState(null);
  const close = useCallback(() => setActive(null), []);

  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-br from-[#EEF3FA] via-[#F5F7FB] to-[#E4EDF8] py-12 sm:py-16">
      <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#27B5E8]/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-28 -left-24 h-80 w-80 rounded-full bg-[#1D6FD0]/15 blur-3xl" />

      <div className="relative mx-auto max-w-[1300px] px-4 sm:px-6">
        <SectionHeading eyebrow="Licensed & Registered" title="NCA Registration & Compliance" />
        <Reveal delay={150}>
          <p className="mx-auto mt-5 max-w-3xl text-center text-slate-600">
            Gragab Agencies holds active NCA Contractor Registration Certificates and
            Annual Practising Licences in all three categories relevant to civil
            works contracts. Click a card for the full details.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {ncaCards.map((item, i) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.key} delay={i * 200} className="h-full">
                <button
                  type="button"
                  onClick={() => setActive(item)}
                  aria-haspopup="dialog"
                  className="group relative flex h-full w-full flex-col overflow-hidden rounded-2xl bg-white text-left shadow-md ring-1 ring-slate-200 transition-all duration-500 ease-out
                    hover:z-20 hover:-translate-y-3 hover:scale-[1.05] hover:bg-white/70 hover:ring-2 hover:ring-[#27B5E8]/60 hover:backdrop-blur-xl
                    hover:shadow-[0_25px_70px_rgba(29,111,208,0.3),0_0_45px_rgba(39,181,232,0.45)]
                    focus:outline-none focus-visible:ring-2 focus-visible:ring-[#27B5E8]"
                >
                  {/* image */}
                  <div className="relative flex h-40 items-center justify-center overflow-hidden bg-gradient-to-br from-[#1B2A5C] to-[#1A5FA0]">
                    <Icon className="h-12 w-12 text-white/60" />
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      onError={(e) => (e.currentTarget.style.display = "none")}
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-white/85 px-3 py-1 text-xs font-extrabold text-[#1A5FA0] shadow backdrop-blur">
                      {item.classLabel}
                    </span>
                  </div>

                  {/* glass sheen on hover */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/60 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                  <div className="relative flex flex-1 flex-col p-6">
                    <h3 className="text-xl font-bold text-[#1D6FD0]">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-500">
                      {item.summary}
                    </p>

                    <dl className="mt-4 space-y-2 border-t border-slate-200 pt-4 text-sm">
                      <div className="flex justify-between gap-4">
                        <dt className="font-semibold text-slate-500">Reg. No.</dt>
                        <dd className="font-mono font-bold text-[#1B2A5C]">{item.regNo}</dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="font-semibold text-slate-500">Class</dt>
                        <dd className="font-bold text-[#1B2A5C]">{item.classLabel}</dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="font-semibold text-slate-500">Description</dt>
                        <dd className="text-right font-bold text-[#1B2A5C]">
                          {item.description}
                        </dd>
                      </div>
                    </dl>

                    {/* View Details button (the whole card is clickable too) */}
                    <span className="mt-6 block w-full rounded-lg bg-[#1A5FA0] px-5 py-3 text-center text-sm font-semibold text-white shadow-sm transition-all duration-300 group-hover:bg-[#1B2A5C] group-hover:shadow-[0_0_22px_rgba(26,95,160,0.55)]">
                      View Details
                    </span>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>

      {active && <NcaModal item={active} onClose={close} />}
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* PAGE                                                                */
/* ------------------------------------------------------------------ */
export default function AboutUs() {
  return (
    <div className="overflow-x-hidden bg-white text-slate-800">
      {/* modal animations */}
      <style>{`
        @keyframes ncaFade { from { opacity: 0; } to { opacity: 1; } }
        @keyframes ncaPop {
          from { opacity: 0; transform: translateY(24px) scale(0.94); }
          to   { opacity: 1; transform: none; }
        }
        .nca-fade { animation: ncaFade 0.25s ease-out both; }
        .nca-pop  { animation: ncaPop 0.35s cubic-bezier(0.2, 0.8, 0.2, 1) both; }
        @media (prefers-reduced-motion: reduce) {
          .nca-fade, .nca-pop { animation: none; }
        }
      `}</style>

      <AboutIntro />
      <VisionMission />
      <CoreValues />
      <WhyGragab />
      <NcaCompliance />
    </div>
  );
}