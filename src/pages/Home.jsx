import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  ArrowRight,
  Award,
  Factory,
  ShieldCheck,
  CalendarCheck,
  Pause,
  Play,
  ChevronDown,
  ClipboardList,
  Shovel,
  Construction,
  KeyRound,
} from "lucide-react";
import { Mark, PillLink, SectionTitle, Reveal, useInView } from "../components/ui";

/*
  HOME PAGE
  Video hero → partner logos → scroll-lit statement → services bento →
  how we deliver → featured projects → strengths → call to action.
  All text, images and links are edited in the DATA section below.

  Media credits (see public/media/CREDITS.md):
  - Hero video: cut from free Pexels clips (Pexels License).
  - Water tile photo: Pexels (Pexels License). Swap for a Gragab water project photo when available.
  - All other photos are Gragab's own.
*/

/* ------------------------------------------------------------------ */
/* DATA                                                                */
/* ------------------------------------------------------------------ */

const HERO_VIDEO = {
  large: "/media/hero-road-1600.mp4",
  small: "/media/hero-road-960.mp4",
  poster: "/media/hero-road-poster.webp",
};

const heroStats = [
  { end: 25, suffix: "+", label: "Years building Kenya" },
  { end: 10, prefix: "KES ", suffix: "B+", label: "Project value delivered" },
  { end: 25, suffix: "+", label: "Road contracts completed" },
  { text: "NCA 1", label: "Highest road works category" },
];

const partners = [
  { name: "Kenya National Highways Authority", logo: "/partners/kenha.webp" },
  { name: "Kenya Urban Roads Authority", logo: "/partners/kura.webp" },
  { name: "Kenya Rural Roads Authority", logo: "/partners/kerra.webp" },
  { name: "Kenya Pipeline Company", logo: "/partners/kpc.webp" },
  { name: "Nakuru County", logo: "/partners/nakuru.webp" },
  { name: "Machakos County", logo: "/partners/machakos.webp" },
  { name: "Kericho County", logo: "/partners/kericho.webp" },
  { name: "National Youth Service", logo: "/partners/nys.webp" },
  { name: "Moi Teaching & Referral Hospital", logo: "/partners/mtrh.webp" },
  { name: "Kenya Technical Trainers College", logo: "/partners/kttc.webp" },
  { name: "Ministry of Information, Communications & the Digital Economy", logo: "/partners/ict.webp" },
  { name: "State Department for Youth Affairs", logo: "/partners/youth.webp" },
  {
    name: "Office of the President",
    logo: "/partners/gok.webp",
    credit: "Coat of arms of Kenya: Wikimedia Commons, CC BY-SA 3.0",
  },
  { name: "State Department for Public Works", logo: "/partners/publicworks.webp" },
];

const STATEMENT =
  "For over 25 years we have built the roads, water systems and public buildings that connect Kenyan communities, with our own plant, our own asphalt and our own people.";

const services = [
  {
    title: "Road Construction & Maintenance",
    text: "Bitumen upgrading, dualling, rehabilitation, drainage and bridges, backed by our own asphalt plants.",
    image: "/media/Road3.webp",
    to: "/services/roads",
    tag: "92% of our portfolio",
    size: "lg",
  },
  {
    title: "Water & Sewerage",
    text: "Water supply, sewer lines, storm water drainage, tanks and treatment works.",
    image: "/media/water-trench.webp", // stock photo, see credits
    to: "/services/water",
    size: "md",
  },
  {
    title: "Building & Civil Structures",
    text: "Training centres, hostels, classrooms and housing for government institutions.",
    image: "/media/kttc2.webp",
    to: "/services/building",
    size: "md",
  },
  {
    title: "Plant & Equipment",
    text: "Pavers, rollers, graders, excavators and 18-tonne tippers, for our projects and for hire.",
    image: "/media/Equipment2.webp",
    to: "/equipment",
    size: "wide",
  },
];

const steps = [
  { icon: ClipboardList, title: "Plan & survey", text: "Site investigation, setting out and a programme agreed with the client’s engineer." },
  { icon: Shovel, title: "Earthworks & drainage", text: "Clearing, cut and fill, culverts and drains, done with our own fleet." },
  { icon: Construction, title: "Paving & structures", text: "Asphalt from our own plants, concrete works and building structures." },
  { icon: KeyRound, title: "Handover & care", text: "Testing, handover and performance-based maintenance where contracted." },
];

// A few real contracts from the project list (src/pages/Projects.jsx)
const featuredProjects = [
  {
    year: "2022",
    title: "Dualling of Meru Town Roads (B66/A9), Phase 1",
    client: "KeNHA",
    logo: "/partners/kenha.webp",
    cat: "Roads",
  },
  {
    year: "2021",
    title: "Mamboleo–Miwani–Chemelil–Muhoroni–Kipsitet Road to bitumen standard, Lot 2",
    client: "KeNHA",
    logo: "/partners/kenha.webp",
    cat: "Roads",
  },
  {
    year: "2022",
    title: "Kapcherop–Makutano–Kapyego–Chesoi Roads to bitumen standard, Elgeyo Marakwet",
    client: "KeRRA",
    logo: "/partners/kerra.webp",
    cat: "Roads",
  },
  {
    year: "2021",
    title: "Storm water drainage: Kapsuser, Kapsoit, Nyangacho & Majengo",
    client: "Kericho County",
    logo: "/partners/kericho.webp",
    cat: "Water",
  },
  {
    year: "2012",
    title: "Institutional Management Training Centre, Kenya Technical Teachers College",
    client: "KTTC",
    logo: "/partners/kttc.webp",
    cat: "Building",
  },
];

const strengths = [
  {
    icon: Award,
    title: "Highest category",
    text: "As an NCA 1 road works contractor we are eligible for road contracts of any value.",
    color: "bg-steel",
  },
  {
    icon: Factory,
    title: "No supply delays",
    text: "Our in-house asphalt production keeps paving on schedule, whatever the market does.",
    color: "bg-cyan",
  },
  {
    icon: ShieldCheck,
    title: "Proven partner",
    text: "Over 25 completed road contracts for Kenya’s national road authorities and counties.",
    color: "bg-navy",
  },
];

/* ------------------------------------------------------------------ */
/* HELPERS                                                             */
/* ------------------------------------------------------------------ */

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Counts from 0 up to `end` once `start` becomes true */
function Counter({ end, prefix = "", suffix = "", start, duration = 1800 }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!start) return;
    let raf;
    if (prefersReducedMotion()) {
      raf = requestAnimationFrame(() => setValue(end));
      return () => cancelAnimationFrame(raf);
    }
    const t0 = performance.now();
    const tick = (now) => {
      const p = Math.min((now - t0) / duration, 1);
      setValue(Math.round(end * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, end, duration]);

  return (
    <>
      {prefix}
      {value}
      {suffix}
    </>
  );
}

/* ------------------------------------------------------------------ */
/* 1. VIDEO HERO                                                       */
/* ------------------------------------------------------------------ */
function Hero() {
  const videoRef = useRef(null);
  const [reduced] = useState(prefersReducedMotion);
  const [playing, setPlaying] = useState(!reduced);
  const [statsRef, statsInView] = useInView(0.2);

  const toggle = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play();
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  const headline = ["Building", "the", "roads", "Kenya", "runs", "on."];

  return (
    <section className="relative flex flex-col overflow-hidden bg-deep text-white lg:h-[78svh] lg:min-h-[560px] lg:max-h-[720px]">
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        poster={HERO_VIDEO.poster}
        autoPlay={!reduced}
        muted
        loop
        playsInline
        preload={reduced ? "none" : "auto"}
        aria-hidden="true"
      >
        <source src={HERO_VIDEO.small} type="video/mp4" media="(max-width: 768px)" />
        <source src={HERO_VIDEO.large} type="video/mp4" />
      </video>

      {/* Cinematic shading: dark at the top for the navbar, darker bottom-left for the text */}
      <div className="absolute inset-0 bg-gradient-to-t from-deep via-deep/40 to-black/30" />
      <div className="absolute inset-0 bg-gradient-to-r from-deep/70 via-transparent to-transparent" />

      <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-4 pb-8 pt-36 sm:px-6 lg:pt-28 lg:px-8 lg:pb-10">
        <span className="word-rise inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium tracking-wide text-white/90 backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan shadow-[0_0_10px_var(--color-cyan)]" />
          NCA 1 Road Works Contractor · Since 1997
        </span>

        <h1 className="mt-5 max-w-3xl text-4xl font-medium leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
          {headline.map((w, i) => (
            <span key={i} className="word-rise mr-[0.25em] inline-block" style={{ animationDelay: `${150 + i * 90}ms` }}>
              {w === "Kenya" ? <span className="text-cyan">{w}</span> : w}
            </span>
          ))}
        </h1>

        <p
          className="word-rise mt-4 max-w-xl text-base font-light leading-relaxed text-white/80 sm:text-lg"
          style={{ animationDelay: "800ms" }}
        >
          Roads, bridges, water and sewerage systems and public buildings for national
          authorities, counties and ministries, delivered with our own plant and asphalt.
        </p>

        <div className="word-rise mt-6 flex flex-wrap gap-3" style={{ animationDelay: "950ms" }}>
          <PillLink to="/projects" variant="cyan" className="px-7 py-3">
            Explore our projects <ArrowRight className="h-4 w-4" />
          </PillLink>
          <PillLink to="/contact?type=appointment#enquiry-form" variant="glass" className="px-7 py-3">
            Book an appointment
          </PillLink>
        </div>

        {/* Glass stats bar */}
        <div
          ref={statsRef}
          className="word-rise mt-8 grid grid-cols-2 overflow-hidden rounded-2xl border border-white/15 bg-white/[0.07] backdrop-blur-xl lg:grid-cols-4"
          style={{ animationDelay: "1100ms" }}
        >
          {heroStats.map(({ end, prefix, suffix, text, label }, i) => (
            <div
              key={label}
              className={`px-5 py-3.5 sm:px-6 ${i % 2 === 1 ? "border-l border-white/10" : ""} ${
                i >= 2 ? "border-t border-white/10 lg:border-t-0" : ""
              } ${i === 2 ? "lg:border-l" : ""}`}
            >
              <div className="font-heading text-xl font-medium tabular-nums sm:text-2xl">
                {text ?? <Counter end={end} prefix={prefix} suffix={suffix} start={statsInView} />}
              </div>
              <p className="mt-1 text-xs text-white/60 sm:text-sm">{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Pause / play (needed for any autoplaying video) */}
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause background video" : "Play background video"}
        className="absolute right-4 top-[88px] flex h-9 w-9 items-center lg:top-24 lg:h-10 lg:w-10 justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-md transition hover:bg-white hover:text-navy sm:right-6 lg:right-8"
      >
        {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
      </button>

      <ChevronDown aria-hidden="true" className="scroll-cue absolute bottom-3 left-1/2 hidden h-5 w-5 -translate-x-1/2 text-white/60 lg:block" />
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 2. PARTNER LOGOS                                                    */
/* ------------------------------------------------------------------ */
function Partners() {
  return (
    <section className="border-b border-slate-100 bg-white py-14">
      <p className="text-center text-xs font-medium uppercase tracking-[0.22em] text-ink/50">
        Trusted by Kenya’s road authorities, counties and ministries
      </p>
      <div className="marquee mt-9 overflow-hidden">
        <ul className="marquee-track flex w-max items-center">
          {[...partners, ...partners].map(({ name, logo, credit }, i) => {
            const copy = i >= partners.length;
            return (
              <li key={`${i}-${name}`} aria-hidden={copy || undefined} className="shrink-0 px-7 sm:px-10">
                <img
                  src={logo}
                  alt={copy ? "" : name}
                  title={credit ? `${name} (${credit})` : name}
                  loading="lazy"
                  className="h-12 w-auto max-w-[170px] object-contain transition duration-300 hover:scale-110 sm:h-14"
                />
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 3. STATEMENT: words light up as you scroll past                    */
/* ------------------------------------------------------------------ */
function Statement() {
  const ref = useRef(null);
  const words = STATEMENT.split(" ");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      el.style.setProperty("--p", "1");
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the block's top reaches 85% of the screen, 1 when its bottom passes 45%
      const p = (vh * 0.85 - r.top) / (r.height + vh * 0.4);
      el.style.setProperty("--p", String(Math.min(Math.max(p, 0), 1)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <Mark />
        <p
          ref={ref}
          style={{ "--p": 0 }}
          className="mt-6 font-heading text-[1.75rem] font-normal leading-[1.3] tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]"
        >
          {words.map((w, i) => (
            <span
              key={i}
              className="transition-opacity duration-200"
              style={{ opacity: `clamp(0.15, calc(var(--p) * ${words.length * 1.15} - ${i}), 1)` }}
            >
              {w}{" "}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 4. SERVICES BENTO                                                   */
/* ------------------------------------------------------------------ */
const tileSize = {
  lg: "md:col-span-7 md:row-span-2 min-h-[420px] md:min-h-[560px]",
  md: "md:col-span-5 min-h-[300px]",
  wide: "md:col-span-12 min-h-[300px] md:min-h-[280px]",
};

function Services() {
  return (
    <section className="bg-white pb-24 sm:pb-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-steel">What we do</p>
            <h2 className="mt-3 max-w-xl text-4xl font-normal leading-tight tracking-tight sm:text-5xl">
              Three disciplines, one accountable contractor
            </h2>
          </div>
          <PillLink to="/services" variant="outline" className="w-fit">
            All services <ArrowRight className="h-4 w-4" />
          </PillLink>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-12 md:gap-5">
          {services.map(({ title, text, image, to, tag, size }, i) => (
            <Reveal key={to} delay={i * 100} className={tileSize[size]}>
              <Link
                to={to}
                viewTransition
                className="group relative flex h-full flex-col justify-end overflow-hidden rounded-3xl bg-navy p-6 text-white sm:p-8"
              >
                <img
                  src={image}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deep/90 via-deep/30 to-transparent" />

                <span className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-white/10 backdrop-blur-md transition-all duration-500 group-hover:rotate-45 group-hover:bg-cyan group-hover:text-navy">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
                {tag && (
                  <span className="absolute left-5 top-5 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs backdrop-blur-md">
                    {tag}
                  </span>
                )}

                <div className="relative max-w-md">
                  <h3 className={`font-medium leading-tight ${size === "lg" ? "text-3xl sm:text-4xl" : "text-2xl"}`}>
                    {title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/75 sm:text-[15px]">{text}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 5. HOW WE DELIVER                                                   */
/* ------------------------------------------------------------------ */
function Process() {
  return (
    <section className="bg-mist py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle eyebrow="How we deliver">From first survey to final surface</SectionTitle>

        <ol className="relative mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {/* connecting line on large screens */}
          <span aria-hidden="true" className="absolute left-[12.5%] right-[12.5%] top-7 hidden h-px bg-gradient-to-r from-cyan/0 via-cyan/60 to-cyan/0 lg:block" />
          {steps.map(({ icon: Icon, title, text }, i) => (
            <Reveal as="li" key={title} delay={i * 120} className="relative text-center">
              <span className="relative mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-steel shadow-[0_10px_30px_rgba(27,42,92,0.12)] ring-1 ring-slate-100">
                <Icon className="h-6 w-6" strokeWidth={1.6} />
                <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-navy text-[11px] font-semibold text-white">
                  {i + 1}
                </span>
              </span>
              <h3 className="mt-5 text-lg font-medium text-navy">{title}</h3>
              <p className="mx-auto mt-2 max-w-[16rem] text-sm leading-relaxed text-ink/65">{text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 6. FEATURED PROJECTS                                                */
/* ------------------------------------------------------------------ */
function FeaturedProjects() {
  return (
    <section className="bg-grid relative overflow-hidden bg-deep py-24 text-white sm:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-steel/30 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-cyan">Selected work</p>
            <h2 className="mt-3 max-w-xl text-4xl font-normal leading-tight tracking-tight sm:text-5xl">
              Contracts that keep Kenya moving
            </h2>
          </div>
          <PillLink to="/projects" variant="light" className="w-fit">
            View all 27 projects <ArrowRight className="h-4 w-4" />
          </PillLink>
        </div>

        <ul className="mt-14 border-t border-white/10">
          {featuredProjects.map(({ year, title, client, logo, cat }) => (
            <li key={title}>
              <Link
                to="/projects"
                viewTransition
                className="group grid grid-cols-[auto_1fr_auto] items-center gap-4 border-b border-white/10 py-6 transition-colors hover:bg-white/[0.03] sm:gap-8 sm:px-4"
              >
                <span className="font-heading text-sm tabular-nums text-white/45 sm:text-base">{year}</span>
                <div className="min-w-0">
                  <h3 className="text-base font-normal leading-snug text-white/90 transition-colors group-hover:text-white sm:text-xl">
                    {title}
                  </h3>
                  <p className="mt-1.5 text-xs text-white/50 sm:text-sm">
                    {client} · {cat}
                  </p>
                </div>
                <span className="flex items-center gap-4">
                  <span className="hidden h-12 w-24 items-center justify-center rounded-xl bg-white px-2 py-1.5 sm:flex">
                    <img src={logo} alt={`${client} logo`} loading="lazy" className="max-h-full max-w-full object-contain" />
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-white/40 transition-all duration-300 group-hover:rotate-45 group-hover:text-cyan" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 7. STRENGTH CARDS (curved coloured base)                            */
/* ------------------------------------------------------------------ */
function Strengths() {
  return (
    <section className="bg-gradient-to-b from-white to-mist py-24 sm:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionTitle eyebrow="Why Gragab">Why clients choose us</SectionTitle>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {strengths.map(({ icon: Icon, title, text, color }, i) => (
            <Reveal key={title} delay={i * 150}>
              <article className="flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-[0_14px_40px_rgba(27,42,92,0.12)] transition-transform duration-300 hover:-translate-y-1.5">
                <p className="flex-1 px-7 pb-10 pt-8 text-center text-[15px] leading-relaxed text-ink/80">{text}</p>
                <div className={`relative ${color} px-6 pb-7 pt-12 text-center text-white`}>
                  <svg viewBox="0 0 400 40" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-x-0 -top-px h-8 w-full">
                    <path d="M0 0 H400 V12 C300 44 120 -4 0 26 Z" fill="white" />
                  </svg>
                  <span className="absolute left-1/2 top-0 flex h-14 w-14 -translate-x-1/2 -translate-y-1/3 items-center justify-center rounded-full bg-white shadow-md">
                    <Icon className="h-6 w-6 text-steel" strokeWidth={1.6} />
                  </span>
                  <h3 className="text-lg font-semibold">{title}</h3>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 8. CALL TO ACTION                                                   */
/* ------------------------------------------------------------------ */
function CallToAction() {
  return (
    <section className="bg-mist px-4 pb-16 sm:px-6 lg:px-8">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-navy">
        <img src="/media/RoughRoad.webp" alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-deep/95 via-navy/80 to-navy/40" />

        <Reveal className="relative px-6 py-20 sm:px-12 sm:py-24 lg:px-16">
          <Mark />
          <h2 className="mt-5 max-w-2xl text-4xl font-normal leading-tight tracking-tight text-white sm:text-5xl">
            Have a road, water or building project?
          </h2>
          <p className="mt-5 max-w-xl font-light leading-relaxed text-white/80 sm:text-lg">
            Tell us what you need and our team will get back to you promptly.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <PillLink to="/contact?type=appointment#enquiry-form" variant="cyan" className="px-7 py-3">
              <CalendarCheck className="h-4 w-4" /> Book an appointment
            </PillLink>
            <PillLink to="/equipment" variant="glass" className="px-7 py-3">
              Hire our equipment <ArrowRight className="h-4 w-4" />
            </PillLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* PAGE                                                                */
/* ------------------------------------------------------------------ */
export default function Home() {
  return (
    <div className="overflow-x-hidden bg-white">
      <Hero />
      <Partners />
      <Statement />
      <Services />
      <Process />
      <FeaturedProjects />
      <Strengths />
      <CallToAction />
    </div>
  );
}
