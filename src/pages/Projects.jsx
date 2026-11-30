import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  CalendarCheck,
  Construction,
  Droplets,
  HardHat,
  Search,
  X,
} from "lucide-react";

/*
  COLORS (from the company profile + logo)
  Deep navy #1B2A5C   Steel blue #1A5FA0   Cyan accent #27B5E8
  Bright blue #1D6FD0   Soft off-white #F5F7FB   Profile grey #E8EAEE
  Faded blue #EEF3FA / #E4EDF8
*/

// Placeholder hero image: public/Truck.jpeg
const HERO_IMAGE = "/Truck.jpeg";

/* ------------------------------------------------------------------ */
/* DATA                                                                */
/* ------------------------------------------------------------------ */

const CATEGORIES = {
  roads: { label: "Roads", icon: Construction, to: "/services/roads", service: "Road Construction & Maintenance" },
  water: { label: "Water & Sewerage", icon: Droplets, to: "/services/water", service: "Water & Sewerage Works" },
  building: { label: "Building", icon: HardHat, to: "/services/building", service: "Building & Civil Structures" },
};

// date is "YYYY-MM" so projects can be sorted.
// `value` is kept in the data (not displayed) in case you want prices back later.
const projects = [
  // ROADS (18)
  { id: 1, cat: "roads", title: "Reconstruction of Mamboleo–Miwani–Chemelil–Muhoroni–Kipsitet Road to Bitumen Standard, Lot 2 (KM 12+600–40+000)", client: "KeNHA", value: 1985886753, date: "2021-03", ongoing: true },
  { id: 2, cat: "roads", title: "Dualling of Meru Town Roads (B66/A9) Phase 1", client: "KeNHA", value: 1898392608, date: "2022-06", ongoing: true },
  { id: 3, cat: "roads", title: "Performance Based Contract: Maintenance of Mai Mahiu–Duka Moja (B7) Road", client: "KeNHA", value: 982688955, date: "2019-02", ongoing: false },
  { id: 4, cat: "roads", title: "Upgrading to Bitumen Standards: Kapcherop–Makutano–Kapyego–Chesoi Roads, Elgeyo Marakwet County", client: "KeRRA", value: 589166030, date: "2022-04", ongoing: true },
  { id: 5, cat: "roads", title: "Performance Based Contract: Maintenance of Outering Rd/Kangundo–Kamulu (B63)", client: "KeNHA", value: 583333952, date: "2022-03", ongoing: true },
  { id: 6, cat: "roads", title: "Performance Based Contract: Maintenance of Kamwosor–Eldama Ravine (B77) Road", client: "KeNHA", value: 534914549, date: "2020-03", ongoing: false },
  { id: 7, cat: "roads", title: "Performance Based Contract: Maintenance of Gilgil–Olkalou (A4) Road", client: "KeNHA", value: 495996118, date: "2020-03", ongoing: false },
  { id: 8, cat: "roads", title: "Upgrading to Bitumen Standards: Othaya Town Roads", client: "KURA", value: 454137100, date: "2020-06", ongoing: false },
  { id: 9, cat: "roads", title: "Periodic Maintenance: Othaya–Karima–Kiandu Road", client: "KeRRA", value: 389525158, date: "2018-10", ongoing: false },
  { id: 10, cat: "roads", title: "Performance Based Contract: Maintenance of A2 Jct Thika–Gatakaini (B20)", client: "KeNHA", value: 366377990, date: "2017-08", ongoing: false },
  { id: 11, cat: "roads", title: "Upgrading: Mwireri–Mutwe Wathi–Gatiki Jct C514, Nyeri County", client: "KeRRA", value: 216045685, date: "2022-06", ongoing: true },
  { id: 12, cat: "roads", title: "Performance Based Contract: JCN A104 (Eldoret)–Nyaru–Kamwasor (C54/C53)", client: "KeNHA", value: 206476520, date: "2015-10", ongoing: false },
  { id: 13, cat: "roads", title: "Construction of Kipchoge Keino Road, Matundu Road and Crater Climb, Nakuru County", client: "Nakuru County", value: 100816759, date: "2022-01", ongoing: false },
  { id: 14, cat: "roads", title: "Construction to Low Volume Seal: Gakoigo Jct–Maragwa River Road D421", client: "KeRRA", value: 70267510, date: "2013-02", ongoing: false },
  { id: 15, cat: "roads", title: "Periodic Maintenance: Kaseve–Masii (C97) Road", client: "KeNHA", value: 60237536, date: "2013-03", ongoing: false },
  { id: 16, cat: "roads", title: "Upgrade: Makutano–Kithimani Road (C100) Lot 7, Machakos", client: "Machakos County", value: 48706285, date: "2014-02", ongoing: false },
  { id: 17, cat: "roads", title: "Internal Road Repair Works, Kenya Pipeline Company, Nakuru", client: "Kenya Pipeline Company", value: 19899034, date: "2008-10", ongoing: false },
  { id: 18, cat: "roads", title: "Periodic Maintenance: Bomas–Karen Road (C63)", client: "KeNHA", value: 19485610, date: "2011-05", ongoing: false },

  // WATER & SEWERAGE (3)
  { id: 19, cat: "water", title: "Construction of Storm Water Drainage Facilities: Kapsuser, Kapsoit, Nyangacho & Majengo", client: "Kericho County", value: 97700768, date: "2021-05", ongoing: false },
  { id: 20, cat: "water", title: "Internal Upgrading of Sewer Lines & Sanitary Facilities, Moi Teaching & Referral Hospital", client: "Moi Teaching & Referral Hospital", value: 48000000, date: "2009-08", ongoing: false },
  { id: 21, cat: "water", title: "Rehabilitation & Upgrading of Sewer Line, NHU/NYS HQ Ruaka", client: "National Youth Service", value: 41308509, date: "2020-02", ongoing: false },

  // BUILDING (6)
  { id: 22, cat: "building", title: "Construction of Institutional Management Training Centre, Kenya Technical Teachers College", client: "KTTC", value: 231760100, date: "2012-12", ongoing: false },
  { id: 23, cat: "building", title: "Erection & Completion of Boys Hostel, Kenya Institute of Mass Communication", client: "Ministry of Information & Communications", value: 119945800, date: "2011-01", ongoing: false },
  { id: 24, cat: "building", title: "Construction of Classrooms & Workshop, NYS Engineering Institute", client: "Ministry of Youth Affairs", value: 88794355, date: "2011-05", ongoing: false },
  { id: 25, cat: "building", title: "Construction of 112 Type E Flats, Karatina Police Station", client: "Office of the President", value: 79726519, date: "2012-04", ongoing: false },
  { id: 26, cat: "building", title: "Construction of Four-Storey Twin Block, 16 Type E Flats, GSU Chepchoina", client: "Office of the President", value: 72120555, date: "2012-05", ongoing: false },
  { id: 27, cat: "building", title: "Construction of Highland Type E District HQ, Starehe", client: "Ministry of Public Works", value: 29983891, date: "2011-02", ongoing: false },
];

const ongoingCount = projects.filter((p) => p.ongoing).length;

// Cumulative value of works executed (KES millions), from the financial track record
const growth = [
  { label: "2008–2012", value: 747.9 },
  { label: "2013–2015", value: 1282.7 },
  { label: "2016–2018", value: 2050.6 },
  { label: "2019–2020", value: 4559.7 },
  { label: "2021–2022", value: 10031.0 },
];

// Portfolio split by value
const split = [
  { label: "Road works", pct: 92, bar: "bg-gradient-to-r from-[#1B2A5C] to-[#1A5FA0]", dot: "bg-[#1A5FA0]" },
  { label: "Building works", pct: 6, bar: "bg-[#27B5E8]", dot: "bg-[#27B5E8]" },
  { label: "Water & sewerage works", pct: 2, bar: "bg-[#8ED1F0]", dot: "bg-[#8ED1F0]" },
];

const clients = [
  { short: "KeNHA", initials: "KeNHA", full: "Kenya National Highways Authority", logo: "/clients/kenha.png" },
  { short: "KURA", initials: "KURA", full: "Kenya Urban Roads Authority", logo: "/clients/kura.png" },
  { short: "KeRRA", initials: "KeRRA", full: "Kenya Rural Roads Authority", logo: "/clients/kerra.png" },
  { short: "Nakuru County", initials: "NC", full: "County Government", logo: "/clients/nakuru-county.jpg" },
  { short: "Machakos County", initials: "MC", full: "County Government", logo: "/clients/machakos-county.jpg" },
  { short: "Kericho County", initials: "KC", full: "County Government", logo: "/clients/kericho-county.png" },
  { short: "KPC", initials: "KPC", full: "Kenya Pipeline Company", logo: "/clients/kpc.png" },
  { short: "NYS", initials: "NYS", full: "National Youth Service", logo: "/clients/nys.jpeg" },
  { short: "Moi T&R Hospital", initials: "MTRH", full: "Moi Teaching & Referral Hospital", logo: "/clients/mtrhlogo.jpeg" },
  { short: "KTTC", initials: "KTTC", full: "Kenya Technical Teachers College", logo: "/clients/kttc.jpeg" },
  { short: "Min. of Info & Comms", initials: "MICT", full: "Ministry of Information & Communications", logo: "/clients/mct.jpeg" },
  { short: "Min. of Youth Affairs", initials: "MYA", full: "Ministry of Youth Affairs", logo: "/clients/Youth-affairs.jpeg" },
  { short: "Office of the President", initials: "OP", full: "Government of Kenya", logo: "/clients/GOKlogo.png" },
  { short: "Min. of Public Works", initials: "MPW", full: "Ministry of Public Works", logo: "/clients/publicworks.png" },
];

/* ------------------------------------------------------------------ */
/* FORMATTING                                                          */
/* ------------------------------------------------------------------ */

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const fmtDate = (d) => {
  const [y, m] = d.split("-");
  return `${MONTHS[Number(m) - 1]} ${y}`;
};
const fmtM = (n) =>
  `${n.toLocaleString("en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 })}M`;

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

/* Counts from 0 up to `end` once `start` becomes true */
function Counter({ end, prefix = "", suffix = "", start, duration = 2400 }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!start) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setValue(end);
      return;
    }
    let raf;
    const t0 = performance.now();
    const tick = (now) => {
      const p = Math.min((now - t0) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(end * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, end, duration]);

  return (
    <>
      {prefix}
      {value}
      <span className="text-[#1A5FA0]">{suffix}</span>
    </>
  );
}

const pillBase = "rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300";
const pillOn = "bg-[#1A5FA0] text-white shadow-[0_0_18px_rgba(26,95,160,0.45)]";
const pillOff = "bg-white text-[#1B2A5C] ring-1 ring-slate-300 hover:bg-[#E4EDF8]";

const statusPill = (ongoing) =>
  `rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${
    ongoing ? "bg-[#27B5E8]/20 text-[#0a86b3]" : "bg-[#1A5FA0]/10 text-[#1A5FA0]"
  }`;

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
        alt="Gragab Agencies plant and equipment"
        onError={(e) => (e.currentTarget.style.display = "none")}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0d1636]/85 via-[#0d1636]/35 to-[#0d1636]/20" />

      <div className="relative z-10 flex h-full flex-col justify-between px-6 py-8 lg:px-16 xl:px-24">
        <nav aria-label="Breadcrumb" className="text-sm text-white/75">
          <Link to="/" className="hover:text-white">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-white">Projects</span>
        </nav>

        <div
          className={`pb-4 transition-all duration-1000 ${
            loaded ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#27B5E8]/70 bg-[#27B5E8]/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#27B5E8] backdrop-blur">
            Our Portfolio
          </span>
          <h1 className="mt-4 max-w-4xl text-3xl font-extrabold leading-tight text-white drop-shadow-lg sm:text-5xl">
            Our Projects
          </h1>
          <p className="mt-3 max-w-2xl text-base text-white/85 sm:text-lg">
            Over KES 10 billion in road, water and building works delivered for
            Kenya’s national authorities, counties and ministries.
          </p>
          <div className="mt-4 h-1 w-16 rounded-full bg-[#27B5E8]" />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 2. PORTFOLIO AT A GLANCE                                            */
/* ------------------------------------------------------------------ */
function AtAGlance() {
  const [ref, inView] = useInView(0.3);

  const items = [
    { end: projects.length, label: "Contracts Listed" },
    { end: 10, prefix: "KES ", suffix: "B+", label: "Works Delivered" },
    { end: ongoingCount, label: "Ongoing Projects" },
    { end: 3, label: "National Road Authorities" },
  ];

  return (
    <section className="w-full bg-[#E8EAEE] py-10 sm:py-14">
      <div
        ref={ref}
        className="grid w-full grid-cols-2 gap-y-10 px-6 lg:grid-cols-4 lg:px-16 xl:px-24"
      >
        {items.map(({ end, prefix, suffix, label }, i) => (
          <div
            key={label}
            className={`border-[#1B2A5C]/15 px-4 text-center sm:px-8 ${
              i % 2 === 1 ? "border-l" : ""
            } ${i % 4 === 0 ? "lg:border-l-0" : "lg:border-l"}`}
          >
            <div className="text-4xl font-extrabold tabular-nums text-[#1B2A5C] sm:text-5xl xl:text-6xl">
              <Counter end={end} prefix={prefix} suffix={suffix} start={inView} />
            </div>
            <div className="mx-auto mt-3 h-0.5 w-8 rounded-full bg-[#27B5E8]" />
            <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-slate-500 sm:text-sm">
              {label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* MODAL: opens when a project card is clicked                         */
/* ------------------------------------------------------------------ */
function ProjectModal({ project, onClose }) {
  const closeRef = useRef(null);
  const cat = CATEGORIES[project.cat];
  const Icon = cat.icon;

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

  const details = [
    ["Client", project.client],
    ["Awarded", fmtDate(project.date)],
    ["Status", project.ongoing ? "Ongoing" : "Completed"],
    ["Service", cat.service],
  ];

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      {/* glassy backdrop */}
      <div
        className="prj-fade absolute inset-0 bg-[#1B2A5C]/50 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="prj-pop relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white/90 shadow-2xl ring-1 ring-white backdrop-blur-xl">
        <div className="relative bg-gradient-to-br from-[#1B2A5C] to-[#1A5FA0] p-6 pr-16 text-white sm:p-8 sm:pr-20">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-xs font-bold backdrop-blur">
              <Icon className="h-4 w-4 text-[#27B5E8]" /> {cat.label}
            </span>
            <span className="rounded-full bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#1A5FA0]">
              {project.ongoing ? "Ongoing" : "Completed"}
            </span>
          </div>
          <h3 id="project-modal-title" className="mt-4 text-xl font-extrabold leading-snug sm:text-2xl">
            {project.title}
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
          <dl className="grid gap-3 sm:grid-cols-2">
            {details.map(([label, value]) => (
              <div key={label} className="rounded-xl bg-[#E4EDF8] p-4">
                <dt className="text-[11px] font-bold uppercase tracking-wider text-[#1A5FA0]">{label}</dt>
                <dd className="mt-1 text-sm font-bold text-[#1B2A5C]">{value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              to={cat.to}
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
/* 3. THE PROJECT BROWSER: filters, sort, glass cards                  */
/* ------------------------------------------------------------------ */
const sortOptions = [
  { id: "date-desc", label: "Newest first" },
  { id: "date-asc", label: "Oldest first" },
];

const statusOptions = [
  { id: "all", label: "All" },
  { id: "ongoing", label: "Ongoing" },
  { id: "completed", label: "Completed" },
];

function ProjectBrowser() {
  const [category, setCategory] = useState("all");
  const [status, setStatus] = useState("all");
  const [sort, setSort] = useState("date-desc");
  const [active, setActive] = useState(null);
  const close = useCallback(() => setActive(null), []);

  const categoryTabs = [
    { id: "all", label: "All Projects" },
    ...Object.entries(CATEGORIES).map(([id, c]) => ({ id, label: c.label })),
  ];
  const countFor = (id) =>
    id === "all" ? projects.length : projects.filter((p) => p.cat === id).length;

  const visible = useMemo(() => {
    const list = projects.filter(
      (p) =>
        (category === "all" || p.cat === category) &&
        (status === "all" || (status === "ongoing" ? p.ongoing : !p.ongoing))
    );
    const sorters = {
      "date-desc": (a, b) => b.date.localeCompare(a.date),
      "date-asc": (a, b) => a.date.localeCompare(b.date),
    };
    return [...list].sort(sorters[sort]);
  }, [category, status, sort]);

  const reset = () => {
    setCategory("all");
    setStatus("all");
  };

  return (
    <section className="relative w-full overflow-hidden bg-white py-12 sm:py-16">
      <div className="pointer-events-none absolute -left-24 top-40 h-80 w-80 rounded-full bg-[#27B5E8]/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-20 h-80 w-80 rounded-full bg-[#1D6FD0]/10 blur-3xl" />

      <div className="relative w-full px-6 lg:px-16 xl:px-24">
        <SectionHeading
          eyebrow="Browse the Portfolio"
          title="Contracts We Have Delivered"
          intro="Filter by service or status, and select any project for its full details."
        />

        {/* FILTER BAR */}
        <Reveal delay={150}>
          <div className="mt-10 rounded-2xl bg-[#F5F7FB] p-5 shadow-sm ring-1 ring-slate-200 sm:p-6">
            <div className="flex flex-wrap gap-2">
              {categoryTabs.map(({ id, label }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setCategory(id)}
                  aria-pressed={category === id}
                  className={`${pillBase} ${category === id ? pillOn : pillOff}`}
                >
                  {label} <span className="opacity-70">({countFor(id)})</span>
                </button>
              ))}
            </div>

            <div className="mt-5 flex flex-col gap-4 border-t border-slate-200 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-2">
                <span className="mr-1 text-sm font-bold text-[#1B2A5C]">Status</span>
                {statusOptions.map(({ id, label }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setStatus(id)}
                    aria-pressed={status === id}
                    className={`${pillBase} ${status === id ? pillOn : pillOff}`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-3">
                <label htmlFor="sort" className="text-sm font-bold text-[#1B2A5C]">
                  Sort by
                </label>
                <select
                  id="sort"
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#1B2A5C] outline-none transition focus:border-[#1A5FA0] focus:ring-2 focus:ring-[#27B5E8]/40"
                >
                  {sortOptions.map(({ id, label }) => (
                    <option key={id} value={id}>{label}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </Reveal>

        <p className="mt-6 text-sm font-semibold text-slate-500" aria-live="polite">
          Showing {visible.length} of {projects.length} projects
        </p>

        {/* CARDS */}
        {visible.length === 0 ? (
          <div className="mt-8 flex flex-col items-center rounded-2xl bg-[#F5F7FB] px-6 py-14 text-center ring-1 ring-slate-200">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#27B5E8]/20">
              <Search className="h-7 w-7 text-[#1A5FA0]" />
            </span>
            <h3 className="mt-4 text-lg font-bold text-[#1B2A5C]">No projects match these filters</h3>
            <p className="mt-1 text-sm text-slate-500">Try a different status or service.</p>
            <button
              type="button"
              onClick={reset}
              className="mt-5 rounded-lg bg-[#1A5FA0] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1B2A5C] hover:shadow-[0_0_22px_rgba(26,95,160,0.5)]"
            >
              Show All Projects
            </button>
          </div>
        ) : (
          <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {visible.map((p, i) => {
              const cat = CATEGORIES[p.cat];
              const Icon = cat.icon;
              return (
                <Reveal key={p.id} delay={(i % 3) * 100} className="h-full">
                  <button
                    type="button"
                    onClick={() => setActive(p)}
                    aria-haspopup="dialog"
                    className="group relative flex h-full w-full flex-col overflow-hidden rounded-2xl bg-white/70 p-6 text-left shadow-md ring-1 ring-slate-200 backdrop-blur-xl transition-all duration-500 ease-out
                      hover:z-20 hover:-translate-y-3 hover:scale-[1.05] hover:bg-white/90 hover:ring-2 hover:ring-[#27B5E8]/60
                      hover:shadow-[0_25px_70px_rgba(29,111,208,0.3),0_0_45px_rgba(39,181,232,0.45)]
                      focus:outline-none focus-visible:ring-2 focus-visible:ring-[#27B5E8]"
                  >
                    <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#1D6FD0] to-[#27B5E8]" />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                    <div className="relative flex flex-1 flex-col">
                      <div className="flex items-center justify-between gap-3">
                        <span className="inline-flex items-center gap-2 rounded-full bg-[#E4EDF8] px-3 py-1.5 text-xs font-bold text-[#1A5FA0]">
                          <Icon className="h-4 w-4" /> {cat.label}
                        </span>
                        <span className={statusPill(p.ongoing)}>
                          {p.ongoing ? "Ongoing" : "Completed"}
                        </span>
                      </div>

                      <h3 className="mt-4 flex-1 text-base font-bold leading-snug text-[#1B2A5C]">
                        {p.title}
                      </h3>

                      <div className="mt-5 border-t border-slate-200 pt-4">
                        <p className="text-sm font-semibold text-slate-600">{p.client}</p>
                        <p className="text-xs text-slate-500">Awarded {fmtDate(p.date)}</p>
                      </div>

                      <span className="mt-5 block w-full rounded-lg bg-[#1A5FA0] px-5 py-3 text-center text-sm font-semibold text-white shadow-sm transition-all duration-300 group-hover:bg-[#1B2A5C] group-hover:shadow-[0_0_22px_rgba(26,95,160,0.55)]">
                        View Details
                      </span>
                    </div>
                  </button>
                </Reveal>
              );
            })}
          </div>
        )}
      </div>

      {active && <ProjectModal project={active} onClose={close} />}
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 4. GROWTH OVER TIME                                                 */
/* ------------------------------------------------------------------ */
function GrowthOverTime() {
  const [ref, inView] = useInView(0.3);
  const max = Math.max(...growth.map((g) => g.value));

  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-br from-[#EEF3FA] via-[#F5F7FB] to-[#E4EDF8] py-12 sm:py-16">
      <div className="pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full bg-[#27B5E8]/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#1D6FD0]/15 blur-3xl" />

      <div className="relative w-full px-6 lg:px-16 xl:px-24">
        <SectionHeading
          eyebrow="Track Record"
          title="Growth Over Time"
          intro="Cumulative value of works executed from 2008 to 2022, in KES millions, showing steady growth in contract capacity."
        />

        <div ref={ref} className="mt-10 grid gap-8 lg:grid-cols-[1.7fr_1fr]">
          {/* BAR CHART */}
          <Reveal>
            <div className="h-full rounded-3xl bg-white/70 p-6 shadow-md ring-1 ring-white backdrop-blur-xl sm:p-8">
              <div className="flex h-72 items-end gap-3 border-b-2 border-[#1B2A5C]/30 sm:gap-6">
                {growth.map((g, i) => (
                  <div key={g.label} className="flex h-full flex-1 flex-col items-center justify-end">
                    <span className="mb-2 text-[11px] font-bold text-[#1B2A5C] sm:text-sm">
                      {fmtM(g.value)}
                    </span>
                    <div
                      className="w-full max-w-[90px] rounded-t-xl bg-gradient-to-t from-[#1A5FA0] to-[#27B5E8] shadow-[0_0_18px_rgba(39,181,232,0.35)] transition-all duration-[1600ms] ease-out motion-reduce:transition-none"
                      style={{
                        height: inView ? `${(g.value / max) * 80}%` : "0%",
                        transitionDelay: `${i * 200}ms`,
                      }}
                    />
                  </div>
                ))}
              </div>
              <div className="mt-3 flex gap-3 sm:gap-6">
                {growth.map((g) => (
                  <span key={g.label} className="flex-1 text-center text-[11px] font-semibold text-slate-500 sm:text-sm">
                    {g.label}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          {/* PORTFOLIO SPLIT */}
          <Reveal from="right" delay={200} duration={1400}>
            <div className="h-full rounded-3xl bg-white/70 p-6 shadow-md ring-1 ring-white backdrop-blur-xl sm:p-8">
              <h3 className="text-xl font-bold text-[#1B2A5C]">Portfolio by Value</h3>
              <div className="mt-3 h-1 w-12 rounded-full bg-[#27B5E8]" />

              <div className="mt-6 flex h-5 w-full overflow-hidden rounded-full bg-slate-200">
                {split.map((s, i) => (
                  <div
                    key={s.label}
                    className={`h-full transition-all duration-[1600ms] ease-out motion-reduce:transition-none ${s.bar}`}
                    style={{
                      width: inView ? `${s.pct}%` : "0%",
                      transitionDelay: `${i * 300}ms`,
                    }}
                  />
                ))}
              </div>

              <ul className="mt-6 space-y-4">
                {split.map((s) => (
                  <li key={s.label} className="flex items-center justify-between gap-4">
                    <span className="flex items-center gap-3 text-sm font-semibold text-[#1B2A5C]">
                      <span className={`h-3 w-3 rounded-full ${s.dot}`} />
                      {s.label}
                    </span>
                    <span className="text-2xl font-extrabold text-[#1D6FD0]">{s.pct}%</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 5. DELIVERED FOR                                                    */
/* ------------------------------------------------------------------ */
function ClientLogo({ short, initials, logo }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="flex h-16 items-center justify-center">
      {failed ? (
        <div className="flex h-16 w-full items-center justify-center rounded-xl bg-gradient-to-br from-[#1B2A5C] to-[#1A5FA0] text-lg font-extrabold tracking-wide text-white">
          {initials}
        </div>
      ) : (
        <img
          src={logo}
          alt={`${short} logo`}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-16 w-auto max-w-full object-contain"
        />
      )}
    </div>
  );
}

function DeliveredFor() {
  return (
    <section className="w-full bg-white py-12 sm:py-16">
      <div className="w-full px-6 lg:px-16 xl:px-24">
        <SectionHeading
          eyebrow="Our Clients"
          title="Delivered For"
          intro="Road authorities, county governments, ministries and institutions across Kenya."
        />

        <div className="mt-10 flex flex-wrap justify-center gap-5">
          {clients.map(({ short, initials, full, logo }, i) => (
            <Reveal
              key={short}
              delay={(i % 7) * 90}
              className="basis-[calc(50%-0.625rem)] sm:basis-[calc(33.333%-0.85rem)] md:basis-[calc(25%-0.95rem)] xl:basis-[calc(14.2857%-1.1rem)]"
            >
              <div className="h-full rounded-2xl bg-[#F5F7FB] p-5 text-center ring-1 ring-slate-200 transition-all duration-300 hover:-translate-y-1.5 hover:bg-white hover:ring-[#27B5E8]/60 hover:shadow-[0_14px_40px_rgba(26,95,160,0.25)]">
                <ClientLogo short={short} initials={initials} logo={logo} />
                <p className="mt-4 text-sm font-bold leading-snug text-[#1B2A5C]">{short}</p>
                <p className="mt-1 text-[11px] leading-snug text-slate-500">{full}</p>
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
          Have a project in mind? Let’s talk.
        </h2>
        <div className="flex flex-col items-center gap-3 sm:flex-row">
          <Link
            to="/contact?type=quote#enquiry-form"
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
export default function Projects() {
  return (
    <div className="overflow-x-hidden bg-white text-slate-800">
      {/* modal animations */}
      <style>{`
        @keyframes prjFade { from { opacity: 0; } to { opacity: 1; } }
        @keyframes prjPop {
          from { opacity: 0; transform: translateY(24px) scale(0.94); }
          to   { opacity: 1; transform: none; }
        }
        .prj-fade { animation: prjFade 0.25s ease-out both; }
        .prj-pop  { animation: prjPop 0.35s cubic-bezier(0.2, 0.8, 0.2, 1) both; }
        @media (prefers-reduced-motion: reduce) {
          .prj-fade, .prj-pop { animation: none; }
        }
      `}</style>

      <Hero />
      <AtAGlance />
      <ProjectBrowser />
      <GrowthOverTime />
      <DeliveredFor />
      <CallToAction />
    </div>
  );
}