import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  X,
  Construction,
  Droplets,
  HardHat,
  Truck,
  TrendingUp,
  Clock,
  Award,
  ShieldCheck,
  Zap,
} from "lucide-react";

/*
  COLORS (from the company profile + logo)
  Deep navy   #1B2A5C   Steel blue #1A5FA0   Cyan accent #27B5E8
  Bright blue #1D6FD0 (card wording)
  Profile grey #E8EAEE  Soft off-white #F5F7FB
  Faded blue tints #EEF3FA / #E4EDF8
*/

/* ------------------------------------------------------------------ */
/* DATA (taken from the company profile)                               */
/* ------------------------------------------------------------------ */

// Placeholder image for every slide and card: public/Truck.jpeg
// To use real photos later, change the "image" value of each item.
const DEFAULT_IMAGE = "/Truck.jpeg";

const heroSlides = [
  { title: "Road Construction & Maintenance", image: DEFAULT_IMAGE },
  { title: "Water & Sewerage Works", image: DEFAULT_IMAGE },
  { title: "Building & Civil Structures", image: DEFAULT_IMAGE },
];

const serviceCards = [
  {
    key: "roads",
    icon: Construction,
    title: "Road Construction & Maintenance",
    summary:
      "Bitumen roads, performance-based maintenance, rehabilitation, drainage and bridges, backed by our own asphalt plants.",
    detail:
      "Road works make up over 92% of our portfolio by value. We deliver the full spectrum of road infrastructure, from construction and upgrading to performance-based maintenance, for KeNHA, KURA, KeRRA and county governments.",
    highlights: [
      "NCA 1 Road Works contractor",
      "Own asphalt mixing plants (120 t/hr + 60 t/hr)",
      "Bitumen upgrading: surface dressing and asphalt concrete",
      "Performance-based maintenance contracts",
      "Pavement rehabilitation, overlays and structural repairs",
      "Bridges, culverts and drainage",
    ],
    image: DEFAULT_IMAGE,
    to: "/services/roads",
  },
  {
    key: "water",
    icon: Droplets,
    title: "Water & Sewerage Works",
    summary:
      "Water supply systems, sewerage, storm water drainage, tanks, treatment works and borehole installation.",
    detail:
      "Our dedicated water and sanitation capability covers the design and construction of water supply, sewerage and drainage infrastructure for government and institutional clients.",
    highlights: [
      "NCA 2 Water Works contractor",
      "Pipeline laying and jointing",
      "Sewerage construction, rehabilitation and upgrading",
      "Tanks, reservoirs and elevated towers",
      "Water and waste water treatment works",
      "Borehole siting, drilling supervision and pump installation",
    ],
    image: DEFAULT_IMAGE,
    to: "/services/water",
  },
  {
    key: "building",
    icon: HardHat,
    title: "Building & Civil Structures",
    summary:
      "Hospitals, schools, offices, police housing and reinforced concrete structures for government and institutional clients.",
    detail:
      "We construct and rehabilitate a wide range of building types, backed by our own concrete batching plant and in-house plant and equipment.",
    highlights: [
      "NCA 2 Building Works contractor",
      "Own concrete batching plant",
      "Hospitals, schools, offices and training centres",
      "Staff housing, police flats and hostels",
      "Industrial and commercial structures",
      "Rehabilitation and refurbishment of existing facilities",
    ],
    image: DEFAULT_IMAGE,
    to: "/services/building",
  },
  {
    key: "equipment",
    icon: Truck,
    title: "Plant, Equipment & Machinery",
    summary:
      "A full owned fleet of plant and machinery, so projects start fast with no dependence on hired equipment.",
    detail:
      "We own and operate the plant and equipment needed to deliver road, water and building contracts in-house, from asphalt production to earthworks and compaction.",
    highlights: [
      "2 asphalt mixing plants (120 t/hr + 60 t/hr)",
      "1 concrete batching plant",
      "3 excavators and 2 backhoes (TLBs)",
      "15 tippers (18-tonne)",
      "1 motor grader and 1 D6 dozer",
      "Steel and pneumatic tyre rollers",
      "2 bitumen distributors and 1 chipping spreader",
      "Road marking machine, water bowser and 14 support vehicles",
    ],
    image: DEFAULT_IMAGE,
    to: "/equipment",
  },
];

// Ordered so each column of the grid holds one service: roads, water, building
const featuredProjects = [
  {
    category: "Roads",
    icon: Construction,
    title: "Reconstruction of Mamboleo–Miwani–Chemelil–Muhoroni–Kipsitet Road to Bitumen Standard (Lot 2)",
    client: "KeNHA",
    value: "1,985,886,753",
    awarded: "Mar 2021",
    ongoing: true,
  },
  {
    category: "Water & Sewerage",
    icon: Droplets,
    title: "Storm Water Drainage Facilities: Kapsuser, Kapsoit, Nyangacho & Majengo",
    client: "Kericho County",
    value: "97,700,768",
    awarded: "May 2021",
    ongoing: false,
  },
  {
    category: "Building",
    icon: HardHat,
    title: "Institutional Management Training Centre, Kenya Technical Teachers College",
    client: "KTTC",
    value: "231,760,100",
    awarded: "Dec 2012",
    ongoing: false,
  },
  {
    category: "Roads",
    icon: Construction,
    title: "Dualling of Meru Town Roads (B66/A9) Phase 1",
    client: "KeNHA",
    value: "1,898,392,608",
    awarded: "Jun 2022",
    ongoing: true,
  },
  {
    category: "Water & Sewerage",
    icon: Droplets,
    title: "Internal Upgrading of Sewer Lines & Sanitary Facilities, Moi Teaching & Referral Hospital",
    client: "Moi T&R Hospital",
    value: "48,000,000",
    awarded: "Aug 2009",
    ongoing: false,
  },
  {
    category: "Building",
    icon: HardHat,
    title: "Boys Hostel, Kenya Institute of Mass Communication",
    client: "Ministry of Information & Communications",
    value: "119,945,800",
    awarded: "Jan 2011",
    ongoing: false,
  },
];

const strengths = [
  {
    icon: TrendingUp,
    stat: "KES 10B+",
    title: "Built for Big Projects",
    text: "More than KES 10 billion in projects delivered, including contracts approaching KES 2 billion, shows we have the financial strength and capacity for large, complex infrastructure.",
  },
  {
    icon: Clock,
    stat: "25+ Years",
    title: "Experience That Shows",
    text: "Since 1997 we have built, maintained and refined our methods on road, water and building projects across Kenya. That depth of experience is behind work delivered to specification.",
  },
  {
    icon: Truck,
    stat: "In-house",
    title: "Our Own Machinery",
    text: "Two asphalt mixing plants, a concrete batching plant, excavators, graders, rollers and 15 tippers are all ours, so we start quickly and never wait on hired equipment.",
  },
  {
    icon: Award,
    stat: "NCA 1",
    title: "Highest Road Works Category",
    text: "Our NCA 1 registration makes us eligible for road works of any contract value, backed by active NCA registrations in water and building works too.",
  },
  {
    icon: ShieldCheck,
    stat: "KeNHA · KURA · KeRRA",
    title: "Trusted by Big Names",
    text: "Contracts awarded by Kenya’s national road authorities, county governments and government ministries show we meet the standards of the country’s biggest clients.",
  },
  {
    icon: Zap,
    stat: "Within Days",
    title: "Fast Mobilisation",
    text: "Our multi-disciplinary teams of engineers, surveyors and specialists mobilise within days of contract award, so your project starts on time.",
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

/* Slides / fades its children in when they scroll into view */
function Reveal({ children, from = "up", delay = 0, duration = 1100, className = "" }) {
  const [ref, inView] = useInView(0.15);
  const hidden = from === "right" ? "translate-x-28 opacity-0" : "translate-y-8 opacity-0";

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

/* Centered section heading */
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

/* Modal that opens when a service card is clicked */
function ServiceModal({ item, onClose }) {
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
      aria-labelledby="service-modal-title"
    >
      {/* glassy backdrop */}
      <div
        className="svc-fade absolute inset-0 bg-[#1B2A5C]/50 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="svc-pop relative z-10 max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-white/90 shadow-2xl ring-1 ring-white backdrop-blur-xl">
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
            id="service-modal-title"
            className="absolute bottom-4 left-6 right-16 text-2xl font-extrabold text-white sm:text-3xl"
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
          <p className="leading-relaxed text-slate-600">{item.detail}</p>

          <h4 className="mt-6 font-bold text-[#1B2A5C]">Highlights</h4>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {item.highlights.map((h) => (
              <li
                key={h}
                className="flex items-start gap-2 rounded-lg bg-[#F5F7FB] px-3 py-2 text-sm font-medium text-[#1B2A5C]"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1A5FA0]" />
                {h}
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              to={item.to}
              onClick={onClose}
              className="inline-flex items-center gap-2 rounded-lg bg-[#1A5FA0] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1B2A5C] hover:shadow-[0_0_22px_rgba(26,95,160,0.5)]"
            >
              Go to Full Page <ArrowRight className="h-4 w-4" />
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
/* 1. HERO: 3 fading slides, each with its service title               */
/* ------------------------------------------------------------------ */
function HeroSlides() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const id = setInterval(
      () => setCurrent((c) => (c + 1) % heroSlides.length),
      6500
    );
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative h-[calc(100vh-7.25rem)] max-h-[820px] min-h-[420px] overflow-hidden bg-[#1B2A5C]">
      {heroSlides.map((slide, i) => (
        <div
          key={slide.title}
          aria-hidden={i !== current}
          className={`absolute inset-0 bg-gradient-to-br from-[#1B2A5C] to-[#1A5FA0] transition-opacity duration-[1800ms] ease-in-out ${
            i === current ? "opacity-100" : "opacity-0"
          }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            onError={(e) => (e.currentTarget.style.display = "none")}
            className="h-full w-full object-cover"
          />
          {/* soft shade at the bottom so the title is readable */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d1636]/80 via-[#0d1636]/20 to-transparent" />

          <div className="absolute inset-x-0 bottom-0 px-6 pb-12 sm:pb-16 lg:px-16 xl:px-24">
            <h2 className="max-w-4xl text-3xl font-extrabold leading-tight text-white drop-shadow-lg sm:text-5xl">
              {slide.title}
            </h2>
            <div className="mt-4 h-1 w-16 rounded-full bg-[#27B5E8]" />
          </div>
        </div>
      ))}
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 2. HERO MESSAGE: full width, compact                                */
/* ------------------------------------------------------------------ */
function ServicesMessage() {
  return (
    <section className="w-full bg-white py-10 sm:py-14">
      <Reveal className="w-full px-6 text-center lg:px-16 xl:px-24">
        <span className="inline-block rounded-full border border-[#1A5FA0]/40 bg-[#1A5FA0]/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#1A5FA0]">
          Our Services
        </span>

        <h1 className="mt-4 text-3xl font-extrabold leading-tight text-[#1B2A5C] sm:text-4xl lg:text-5xl">
          One Contractor. Three Disciplines.{" "}
          <span className="text-[#1A5FA0]">Our Own Machinery.</span>
        </h1>

        <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg lg:text-xl">
          From bitumen roads and bridges to water and sewerage systems and
          institutional buildings, Gragab delivers it all under one roof. We own
          our asphalt mixing plants, concrete batching plant, excavators, graders,
          rollers and a fleet of tippers, so our crews mobilise fast and your
          project never waits on hired equipment.
        </p>
      </Reveal>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 3. FOUR SERVICE CARDS: glassy hover, modal on click                 */
/* ------------------------------------------------------------------ */
function ServiceCards() {
  const [active, setActive] = useState(null);
  const close = useCallback(() => setActive(null), []);

  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-br from-[#EEF3FA] via-[#F5F7FB] to-[#E4EDF8] py-12 sm:py-16">
      <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-[#27B5E8]/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-28 -right-24 h-80 w-80 rounded-full bg-[#1D6FD0]/15 blur-3xl" />

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6">
        <SectionHeading
          eyebrow="What We Do"
          title="Explore Our Services"
          intro="Delivering infrastructure excellence since 1997."
        />

        <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {serviceCards.map((item, i) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.key} delay={i * 180} className="h-full">
                <button
                  type="button"
                  onClick={() => setActive(item)}
                  aria-haspopup="dialog"
                  className="group relative flex h-full w-full flex-col overflow-hidden rounded-2xl bg-white text-left shadow-md ring-1 ring-slate-200 transition-all duration-500 ease-out
                    hover:z-20 hover:-translate-y-3 hover:scale-[1.05] hover:bg-white/70 hover:ring-2 hover:ring-[#27B5E8]/60 hover:backdrop-blur-xl
                    hover:shadow-[0_25px_70px_rgba(29,111,208,0.3),0_0_45px_rgba(39,181,232,0.45)]
                    focus:outline-none focus-visible:ring-2 focus-visible:ring-[#27B5E8]"
                >
                  {/* image of the work */}
                  <div className="relative flex h-44 items-center justify-center overflow-hidden bg-gradient-to-br from-[#1B2A5C] to-[#1A5FA0]">
                    <Icon className="h-12 w-12 text-white/60" />
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      onError={(e) => (e.currentTarget.style.display = "none")}
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <span className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-xl bg-white/85 shadow-md backdrop-blur">
                      <Icon className="h-5 w-5 text-[#1A5FA0]" />
                    </span>
                  </div>

                  {/* glass sheen on hover */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/60 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                  <div className="relative flex flex-1 flex-col p-6">
                    <h3 className="text-xl font-bold leading-snug text-[#1D6FD0]">
                      {item.title}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-500">
                      {item.summary}
                    </p>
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

      {active && <ServiceModal item={active} onClose={close} />}
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 4. PROJECTS THAT PROVE IT: real contracts from the profile          */
/* ------------------------------------------------------------------ */
function ProjectsThatProveIt() {
  return (
    <section className="w-full bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-[1300px] px-4 sm:px-6">
        <SectionHeading
          eyebrow="Our Work"
          title="Projects That Prove It"
          intro="A selection of contracts we have delivered, and are delivering, for national and county clients."
        />

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map(
            ({ category, icon: Icon, title, client, value, awarded, ongoing }, i) => (
              <Reveal key={title} delay={(i % 3) * 150} className="h-full">
                <div className="group flex h-full flex-col rounded-2xl bg-[#F5F7FB] p-6 ring-1 ring-slate-200 transition-all duration-500 hover:-translate-y-2 hover:bg-white hover:ring-[#27B5E8]/60 hover:shadow-[0_22px_55px_rgba(26,95,160,0.28)]">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-[#1A5FA0] ring-1 ring-slate-200">
                      <Icon className="h-4 w-4" />
                      {category}
                    </span>
                    <span
                      className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${
                        ongoing
                          ? "bg-[#27B5E8]/20 text-[#0a86b3]"
                          : "bg-[#1A5FA0]/10 text-[#1A5FA0]"
                      }`}
                    >
                      {ongoing ? "Ongoing" : "Completed"}
                    </span>
                  </div>

                  <h3 className="mt-4 flex-1 text-base font-bold leading-snug text-[#1B2A5C]">
                    {title}
                  </h3>

                  <div className="mt-5 border-t border-slate-200 pt-4">
                    <p className="text-xl font-extrabold text-[#1D6FD0]">KES {value}</p>
                    <p className="mt-1 text-sm font-semibold text-slate-600">{client}</p>
                    <p className="text-xs text-slate-500">Awarded {awarded}</p>
                  </div>
                </div>
              </Reveal>
            )
          )}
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
/* 5. OUR STRENGTHS: persuasive glass cards                            */
/* ------------------------------------------------------------------ */
function OurStrengths() {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-br from-[#F5F7FB] via-[#E8EAEE] to-[#EEF3FA] py-12 sm:py-16">
      <div className="pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full bg-[#27B5E8]/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#1D6FD0]/15 blur-3xl" />

      <div className="relative mx-auto max-w-[1300px] px-4 sm:px-6">
        <SectionHeading
          eyebrow="Our Strengths"
          title="Why Clients Trust Us With Their Biggest Projects"
          intro="Our record, our machinery and our people give you the confidence that the job will be done properly."
        />

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {strengths.map(({ icon: Icon, stat, title, text }, i) => (
            <Reveal key={title} delay={(i % 3) * 200} className="h-full">
              <div
                className="group relative h-full cursor-default overflow-hidden rounded-2xl bg-white/60 p-7 shadow-md ring-1 ring-white backdrop-blur-xl transition-all duration-500 ease-out
                  hover:z-20 hover:-translate-y-3 hover:scale-[1.06] hover:bg-white/85 hover:ring-2 hover:ring-[#27B5E8]/60
                  hover:shadow-[0_25px_70px_rgba(29,111,208,0.3),0_0_45px_rgba(39,181,232,0.45)]"
              >
                <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#1D6FD0] to-[#27B5E8]" />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                <div className="relative">
                  <div className="flex items-center gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#1D6FD0] to-[#27B5E8] shadow-md transition-shadow duration-500 group-hover:shadow-[0_0_22px_rgba(39,181,232,0.8)]">
                      <Icon className="h-6 w-6 text-white" />
                    </span>
                    <span className="text-xl font-extrabold leading-tight text-[#1D6FD0] sm:text-2xl">
                      {stat}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-bold leading-snug text-[#1B2A5C]">
                    {title}
                  </h3>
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
/* 6. CALL TO ACTION: full width, one compact line                     */
/* ------------------------------------------------------------------ */
function CallToAction() {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-r from-[#E4EDF8] via-[#F5F7FB] to-[#E4EDF8] py-8 sm:py-10">
      <div className="pointer-events-none absolute -left-20 -top-20 h-60 w-60 rounded-full bg-[#27B5E8]/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-20 h-60 w-60 rounded-full bg-[#1D6FD0]/10 blur-3xl" />

      <Reveal className="relative flex flex-col items-center justify-center gap-5 px-4 text-center sm:px-6 lg:flex-row lg:gap-10">
        <h2 className="text-xl font-extrabold text-[#1B2A5C] sm:text-2xl lg:whitespace-nowrap lg:text-3xl">
          Have a project in mind? Let’s talk.
        </h2>

        <div className="flex flex-col items-center gap-3 sm:flex-row">
          <Link
            to="/contact"
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#1A5FA0] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#1B2A5C] hover:shadow-[0_0_24px_rgba(26,95,160,0.5)] sm:w-auto"
          >
            Contact Us <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/contact"
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#1A5FA0]/50 bg-white/60 px-7 py-3 text-sm font-semibold text-[#1B2A5C] backdrop-blur transition hover:bg-[#1A5FA0] hover:text-white hover:shadow-[0_0_24px_rgba(26,95,160,0.4)] sm:w-auto"
          >
            <CalendarCheck className="h-4 w-4" /> Book an Appointment
          </Link>
        </div>
      </Reveal>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* PAGE                                                                */
/* ------------------------------------------------------------------ */
export default function Services() {
  return (
    <div className="overflow-x-hidden bg-white text-slate-800">
      {/* modal animations */}
      <style>{`
        @keyframes svcFade { from { opacity: 0; } to { opacity: 1; } }
        @keyframes svcPop {
          from { opacity: 0; transform: translateY(24px) scale(0.94); }
          to   { opacity: 1; transform: none; }
        }
        .svc-fade { animation: svcFade 0.25s ease-out both; }
        .svc-pop  { animation: svcPop 0.35s cubic-bezier(0.2, 0.8, 0.2, 1) both; }
        @media (prefers-reduced-motion: reduce) {
          .svc-fade, .svc-pop { animation: none; }
        }
      `}</style>

      <HeroSlides />
      <ServicesMessage />
      <ServiceCards />
      <ProjectsThatProveIt />
      <OurStrengths />
      <CallToAction />
    </div>
  );
}