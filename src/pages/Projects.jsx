import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, ChevronRight, Construction, Droplets, HardHat, Search, X } from "lucide-react";
import { PillLink, Reveal, pillClass, useInView } from "../components/ui";
import { SectionHeader, CtaBand } from "../components/sections";

/*
  PROJECTS: every contract from the company profile.
  To add a project, add a line to `projects` below (date is "YYYY-MM").
*/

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

// Portfolio split by value (from the company profile)
const split = [
  { label: "Road works", pct: 92 },
  { label: "Building works", pct: 6 },
  { label: "Water & sewerage works", pct: 2 },
];

// Client name (as written in the project data) → logo
const clientLogos = {
  KeNHA: "/partners/kenha.webp",
  KeRRA: "/partners/kerra.webp",
  KURA: "/partners/kura.webp",
  "Nakuru County": "/partners/nakuru.webp",
  "Machakos County": "/partners/machakos.webp",
  "Kericho County": "/partners/kericho.webp",
  "Kenya Pipeline Company": "/partners/kpc.webp",
  "National Youth Service": "/partners/nys.webp",
  "Moi Teaching & Referral Hospital": "/partners/mtrh.webp",
  KTTC: "/partners/kttc.webp",
  "Ministry of Information & Communications": "/partners/ict.webp",
  "Ministry of Youth Affairs": "/partners/youth.webp",
  "Office of the President": "/partners/gok.webp",
  "Ministry of Public Works": "/partners/publicworks.webp",
};

/* ------------------------------------------------------------------ */
/* FORMATTING                                                          */
/* ------------------------------------------------------------------ */

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const fmtDate = (d) => {
  const [y, m] = d.split("-");
  return `${MONTHS[Number(m) - 1]} ${y}`;
};
const fmtM = (n) => `KES ${n.toLocaleString("en-US", { maximumFractionDigits: 0 })}M`;

/* ------------------------------------------------------------------ */
/* HERO                                                                */
/* ------------------------------------------------------------------ */
function Hero() {
  const stats = [
    { value: projects.length, label: "Contracts listed" },
    { value: "KES 10B+", label: "Works delivered" },
    { value: ongoingCount, label: "Ongoing" },
    { value: 14, label: "Public-sector clients" },
  ];

  return (
    <section className="bg-grid relative overflow-hidden bg-deep text-white">
      <img
        src="/media/Road3.webp"
        alt=""
        aria-hidden="true"
        className="absolute inset-y-0 right-0 hidden h-full w-1/2 object-cover opacity-40 lg:block"
        style={{ maskImage: "linear-gradient(90deg, transparent, #000 45%)", WebkitMaskImage: "linear-gradient(90deg, transparent, #000 45%)" }}
      />
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 -top-40 h-[480px] w-[480px] rounded-full bg-steel/30 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-4 pb-14 pt-8 sm:px-6 lg:px-8 lg:pb-16 lg:pt-10">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-sm text-white/55">
          <Link to="/" viewTransition className="hover:text-white">Home</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span aria-current="page" className="text-white/85">Projects</span>
        </nav>

        <Reveal className="mt-14 max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan" /> Our portfolio
          </span>
          <h1 className="mt-6 text-4xl font-medium leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            Contracts that keep <span className="text-cyan">Kenya moving</span>
          </h1>
          <p className="mt-6 max-w-xl text-base font-light leading-relaxed text-white/75 sm:text-lg">
            Over KES 10 billion in road, water and building works delivered for Kenya’s national
            authorities, counties and ministries.
          </p>
        </Reveal>

        <dl className="mt-12 grid grid-cols-2 overflow-hidden rounded-2xl border border-white/15 bg-white/[0.06] backdrop-blur-xl lg:grid-cols-4">
          {stats.map(({ value, label }, i) => (
            <div
              key={label}
              className={`px-5 py-5 sm:px-7 ${i % 2 === 1 ? "border-l border-white/10" : ""} ${
                i >= 2 ? "border-t border-white/10 lg:border-t-0" : ""
              } ${i === 2 ? "lg:border-l" : ""}`}
            >
              <dd className="font-heading text-2xl font-medium tabular-nums sm:text-3xl">{value}</dd>
              <dt className="mt-1 text-xs text-white/60 sm:text-sm">{label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* PROJECT DETAIL DIALOG                                               */
/* ------------------------------------------------------------------ */
function ProjectModal({ project, onClose }) {
  const closeRef = useRef(null);
  const cat = CATEGORIES[project.cat];
  const Icon = cat.icon;
  const logo = clientLogos[project.client];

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
    <div className="fixed inset-0 z-[100] flex items-end justify-center p-0 sm:items-center sm:p-4" role="dialog" aria-modal="true" aria-labelledby="project-modal-title">
      <div className="prj-fade absolute inset-0 bg-deep/60 backdrop-blur-sm" onClick={onClose} />

      <div className="prj-pop relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl">
        <div className="relative overflow-hidden bg-navy p-7 pr-16 text-white sm:p-9 sm:pr-20">
          <div aria-hidden="true" className="absolute -right-10 -top-10 h-44 w-44 rounded-full bg-cyan/20 blur-2xl" />
          <div className="relative flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs">
              <Icon className="h-3.5 w-3.5 text-cyan" /> {cat.label}
            </span>
            <span className={`rounded-full px-3 py-1 text-xs ${project.ongoing ? "bg-cyan/20 text-cyan" : "bg-white/10 text-white/70"}`}>
              {project.ongoing ? "Ongoing" : "Completed"}
            </span>
          </div>
          <h3 id="project-modal-title" className="relative mt-4 text-xl font-medium leading-snug sm:text-2xl">
            {project.title}
          </h3>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white hover:text-navy"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-7 sm:p-9">
          <div className="flex items-start gap-5">
            {logo && (
              <span className="flex h-16 w-20 shrink-0 items-center justify-center rounded-2xl bg-mist p-2">
                <img src={logo} alt={`${project.client} logo`} className="max-h-full max-w-full object-contain" />
              </span>
            )}
            <dl className="grid flex-1 gap-x-6 gap-y-4 sm:grid-cols-2">
              {details.map(([label, value]) => (
                <div key={label}>
                  <dt className="text-xs uppercase tracking-wider text-ink/50">{label}</dt>
                  <dd className="mt-1 text-sm font-medium text-navy">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <PillLink to={cat.to} onClick={onClose}>
              View this service <ArrowRight className="h-4 w-4" />
            </PillLink>
            <button type="button" onClick={onClose} className={pillClass("outline")}>
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* PROJECT BROWSER: search, filters, sort                              */
/* ------------------------------------------------------------------ */
const statusOptions = [
  { id: "all", label: "All" },
  { id: "ongoing", label: "Ongoing" },
  { id: "completed", label: "Completed" },
];

const segBtn = (on) =>
  `whitespace-nowrap rounded-full px-4 py-2 text-sm transition-all duration-200 ${
    on ? "bg-navy text-white shadow-sm" : "text-ink/70 hover:bg-white hover:text-navy"
  }`;

function ProjectBrowser() {
  const [category, setCategory] = useState("all");
  const [status, setStatus] = useState("all");
  const [sort, setSort] = useState("date-desc");
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(null);
  const close = useCallback(() => setActive(null), []);

  const categoryTabs = [
    { id: "all", label: "All" },
    ...Object.entries(CATEGORIES).map(([id, c]) => ({ id, label: c.label })),
  ];
  const countFor = (id) => (id === "all" ? projects.length : projects.filter((p) => p.cat === id).length);

  const q = query.trim().toLowerCase();
  const visible = projects
    .filter(
      (p) =>
        (category === "all" || p.cat === category) &&
        (status === "all" || (status === "ongoing" ? p.ongoing : !p.ongoing)) &&
        (!q || p.title.toLowerCase().includes(q) || p.client.toLowerCase().includes(q))
    )
    .sort((a, b) => (sort === "date-desc" ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date)));

  const reset = () => {
    setCategory("all");
    setStatus("all");
    setQuery("");
  };

  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Browse the portfolio"
          title="Every contract, in one place"
          intro="Search by road, town or client, filter by service or status, and select any project for its details."
        />

        {/* FILTER BAR (sticks under the navbar while scrolling) */}
        <div className="sticky top-[76px] z-20 -mx-4 mt-10 bg-white/85 px-4 py-3 backdrop-blur-xl sm:mx-0 sm:rounded-2xl sm:px-0">
          <div className="flex min-w-0 flex-col gap-3 rounded-2xl bg-mist p-2 ring-1 ring-slate-200/70 lg:flex-row lg:items-center">
            <label className="relative flex-1">
              <span className="sr-only">Search projects</span>
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search roads, towns or clients…"
                className="w-full rounded-full border-0 bg-white py-2.5 pl-11 pr-4 text-sm text-ink outline-none ring-1 ring-slate-200 placeholder:text-ink/40 focus:ring-2 focus:ring-cyan"
              />
            </label>

            <div className="flex min-w-0 max-w-full gap-1 overflow-x-auto" role="group" aria-label="Service">
              {categoryTabs.map(({ id, label }) => (
                <button key={id} type="button" onClick={() => setCategory(id)} aria-pressed={category === id} className={segBtn(category === id)}>
                  {label} <span className="opacity-60">{countFor(id)}</span>
                </button>
              ))}
            </div>

            <div className="flex min-w-0 flex-wrap items-center gap-2">
              <div className="flex gap-1" role="group" aria-label="Status">
                {statusOptions.map(({ id, label }) => (
                  <button key={id} type="button" onClick={() => setStatus(id)} aria-pressed={status === id} className={segBtn(status === id)}>
                    {label}
                  </button>
                ))}
              </div>
              <label className="ml-auto">
                <span className="sr-only">Sort by</span>
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="rounded-full border-0 bg-white px-4 py-2 text-sm text-navy outline-none ring-1 ring-slate-200 focus:ring-2 focus:ring-cyan"
                >
                  <option value="date-desc">Newest</option>
                  <option value="date-asc">Oldest</option>
                </select>
              </label>
            </div>
          </div>
        </div>

        <p className="mt-6 text-sm text-ink/55" aria-live="polite">
          Showing {visible.length} of {projects.length} projects
        </p>

        {visible.length === 0 ? (
          <div className="mt-6 flex flex-col items-center rounded-3xl bg-mist px-6 py-16 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-steel shadow-sm">
              <Search className="h-6 w-6" />
            </span>
            <h3 className="mt-4 text-lg font-medium text-navy">No projects match</h3>
            <p className="mt-1 text-sm text-ink/60">Try a different search, service or status.</p>
            <button type="button" onClick={reset} className={pillClass("solid", "mt-6")}>
              Show all projects
            </button>
          </div>
        ) : (
          <ul className="mt-4 border-t border-slate-200">
            {visible.map((p) => {
              const cat = CATEGORIES[p.cat];
              const Icon = cat.icon;
              const logo = clientLogos[p.client];
              return (
                <li key={p.id}>
                  <button
                    type="button"
                    onClick={() => setActive(p)}
                    aria-haspopup="dialog"
                    className="group grid w-full grid-cols-[auto_1fr_auto] items-center gap-4 border-b border-slate-200 py-5 text-left transition-colors hover:bg-mist focus:outline-none focus-visible:bg-mist sm:grid-cols-[6.5rem_auto_1fr_auto] sm:gap-6 sm:px-4"
                  >
                    <span className="hidden font-heading text-sm tabular-nums text-ink/45 sm:block">{fmtDate(p.date)}</span>
                    <span className="flex h-12 w-14 items-center justify-center rounded-xl bg-white p-1.5 ring-1 ring-slate-200">
                      {logo ? (
                        <img src={logo} alt="" loading="lazy" className="max-h-full max-w-full object-contain" />
                      ) : (
                        <Icon className="h-5 w-5 text-steel" />
                      )}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[15px] leading-snug text-ink transition-colors group-hover:text-steel sm:text-base">
                        {p.title}
                      </span>
                      <span className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-ink/55">
                        <span>{p.client}</span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1">
                          <Icon className="h-3.5 w-3.5" /> {cat.label}
                        </span>
                        <span aria-hidden="true" className="sm:hidden">·</span>
                        <span className="sm:hidden">{fmtDate(p.date)}</span>
                        {p.ongoing && (
                          <span className="rounded-full bg-cyan/15 px-2 py-0.5 text-[11px] font-medium text-[#0a7fae]">Ongoing</span>
                        )}
                      </span>
                    </span>
                    <ArrowUpRight className="h-5 w-5 text-ink/30 transition-all duration-300 group-hover:rotate-45 group-hover:text-steel" />
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {active && <ProjectModal project={active} onClose={close} />}
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* GROWTH OVER TIME (single-series bar chart + portfolio split)        */
/* ------------------------------------------------------------------ */
function GrowthOverTime() {
  const [ref, inView] = useInView(0.3);
  const [hover, setHover] = useState(null);
  const max = Math.max(...growth.map((g) => g.value));

  return (
    <section className="bg-mist py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Track record"
          title="Growth over time"
          intro="Cumulative value of works executed, 2008 to 2022, in KES millions."
        />

        <div ref={ref} className="mt-12 grid gap-5 lg:grid-cols-[1.7fr_1fr]">
          {/* BAR CHART */}
          <figure className="rounded-3xl bg-white p-6 shadow-[0_14px_40px_rgba(27,42,92,0.08)] sm:p-8">
            <figcaption className="text-sm font-medium text-navy">Cumulative works executed (KES millions)</figcaption>
            <div className="relative mt-6 flex h-72 items-end gap-3 border-b border-slate-200 sm:gap-6">
              {/* recessive gridlines */}
              {[0.25, 0.5, 0.75].map((f) => (
                <span key={f} aria-hidden="true" className="absolute inset-x-0 border-t border-dashed border-slate-100" style={{ bottom: `${f * 85}%` }} />
              ))}
              {growth.map((g, i) => {
                const last = i === growth.length - 1;
                return (
                  <div
                    key={g.label}
                    className="relative flex h-full flex-1 cursor-default flex-col items-center justify-end"
                    onMouseEnter={() => setHover(i)}
                    onMouseLeave={() => setHover(null)}
                    onFocus={() => setHover(i)}
                    onBlur={() => setHover(null)}
                    tabIndex={0}
                    aria-label={`${g.label}: ${fmtM(g.value)}`}
                  >
                    {(hover === i || (hover === null && last)) && (
                      <span className="absolute z-10 -translate-y-2 whitespace-nowrap rounded-lg bg-navy px-2.5 py-1.5 text-xs font-medium text-white shadow-lg" style={{ bottom: `${(g.value / max) * 85}%` }}>
                        {fmtM(g.value)}
                      </span>
                    )}
                    <div
                      className={`w-full max-w-[72px] rounded-t transition-all duration-[1400ms] ease-out motion-reduce:transition-none ${
                        hover === i || (hover === null && last) ? "bg-steel" : "bg-steel/70"
                      }`}
                      style={{ height: inView ? `${(g.value / max) * 85}%` : "0%", transitionDelay: `${i * 150}ms` }}
                    />
                  </div>
                );
              })}
            </div>
            <div className="mt-3 flex gap-3 sm:gap-6">
              {growth.map((g) => (
                <span key={g.label} className="flex-1 text-center text-[11px] text-ink/55 sm:text-sm">{g.label}</span>
              ))}
            </div>

            {/* table view for screen readers */}
            <div className="sr-only">
            <table>
              <caption>Cumulative value of works executed, KES millions</caption>
              <thead><tr><th>Period</th><th>Value</th></tr></thead>
              <tbody>
                {growth.map((g) => (
                  <tr key={g.label}><td>{g.label}</td><td>{fmtM(g.value)}</td></tr>
                ))}
              </tbody>
            </table>
            </div>
          </figure>

          {/* PORTFOLIO SPLIT */}
          <div className="rounded-3xl bg-white p-6 shadow-[0_14px_40px_rgba(27,42,92,0.08)] sm:p-8">
            <h3 className="text-sm font-medium text-navy">Portfolio by value</h3>
            <ul className="mt-8 space-y-7">
              {split.map((s, i) => (
                <li key={s.label}>
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-sm text-ink/75">{s.label}</span>
                    <span className="font-heading text-2xl font-medium text-navy">{s.pct}%</span>
                  </div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-mist">
                    <div
                      className="h-full rounded-full bg-steel transition-all duration-[1400ms] ease-out motion-reduce:transition-none"
                      style={{ width: inView ? `${s.pct}%` : "0%", transitionDelay: `${i * 200}ms` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* CLIENT LOGO WALL                                                    */
/* ------------------------------------------------------------------ */
function DeliveredFor() {
  const names = Object.keys(clientLogos);
  return (
    <section className="bg-white py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader center eyebrow="Our clients" title="Delivered for" intro="Road authorities, county governments, ministries and institutions across Kenya." />
        <ul className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-slate-200/70 ring-1 ring-slate-200/70 sm:grid-cols-3 lg:grid-cols-7">
          {names.map((name) => (
            <li key={name} className="group flex flex-col items-center justify-center gap-3 bg-white px-4 py-7 text-center transition-colors hover:bg-mist">
              <img src={clientLogos[name]} alt={`${name} logo`} loading="lazy" className="h-14 w-auto max-w-[130px] object-contain transition-transform duration-300 group-hover:scale-110" />
              <span className="text-xs leading-snug text-ink/60">{name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* PAGE                                                                */
/* ------------------------------------------------------------------ */
export default function Projects() {
  return (
    <div className="overflow-x-hidden bg-white">
      <style>{`
        @keyframes prjFade { from { opacity: 0; } to { opacity: 1; } }
        @keyframes prjPop { from { opacity: 0; transform: translateY(24px) scale(0.97); } to { opacity: 1; transform: none; } }
        .prj-fade { animation: prjFade 0.25s ease-out both; }
        .prj-pop  { animation: prjPop 0.35s cubic-bezier(0.2, 0.8, 0.2, 1) both; }
        @media (prefers-reduced-motion: reduce) { .prj-fade, .prj-pop { animation: none; } }
      `}</style>
      <Hero />
      <ProjectBrowser />
      <GrowthOverTime />
      <DeliveredFor />
      <CtaBand title="Have a project in mind?" />
    </div>
  );
}
