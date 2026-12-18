import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Award,
  Factory,
  ShieldCheck,
  CalendarCheck,
  Construction,
  Droplets,
  HardHat,
  MapPin,
} from "lucide-react";
import Photo from "../components/Photo";
import { COUNTIES } from "../seo/site";
import Faq from "../components/Faq";
import Reveal from "../components/Reveal";
import { useInView } from "../hooks/useInView";

/*
  COLORS (from the company profile + logo)
  Deep navy   #1B2A5C   Steel blue #1A5FA0   Cyan accent #27B5E8
  Bright blue #1D6FD0 (card wording)
  Profile grey #E8EAEE  Soft off-white #F5F7FB
  Faded blue tint #EEF3FA / #E4EDF8 (soft section backgrounds)
*/

/* ------------------------------------------------------------------ */
/* DATA                                                                */
/* ------------------------------------------------------------------ */

const heroSlides = [
  { src: "/Asphalt3.webp", alt: "Road construction by Gragab Agencies" },
  { src: "/Water7.webp", alt: "Water and sewerage works by Gragab Agencies" },
  { src: "/hero/kttc1.webp", alt: "Building construction by Gragab Agencies" },
];

const reasons = [
  {
    icon: Award,
    title: "NCA 1 Road Works Contractor",
    text: "The highest road works category, eligible for road contracts of any value.",
  },
  {
    icon: Factory,
    title: "In-house Asphalt Production",
    text: "Our own 120 t/hr and 60 t/hr asphalt mixing plants remove supply chain delays.",
  },
  {
    icon: ShieldCheck,
    title: "Proven with KeNHA, KURA & KeRRA",
    text: "Over 25 completed road contracts for Kenya’s national road authorities.",
  },
];

// Put these 3 images in  public/services/
const services = [
  {
    icon: Construction,
    title: "Road Construction & Maintenance",
    text: "Bitumen upgrading, performance-based maintenance, rehabilitation, drainage and bridges, backed by our own asphalt plants.",
    image: "/Road1.webp",
    to: "/services/roads",
  },
  {
    icon: Droplets,
    title: "Water & Sewerage Works",
    text: "Water supply systems, sewerage, storm water drainage, tanks, treatment works and borehole installation.",
    image: "/Water2.webp",
    to: "/services/water",
  },
  {
    icon: HardHat,
    title: "Building & Civil Structures",
    text: "Hospitals, schools, offices, police housing and reinforced concrete structures for government and institutional clients.",
    image: "/hero/kttc1.webp",
    to: "/services/building",
  },
];

const stats = [
  { end: 25, suffix: "+", label: "Years of Operation" },
  { end: 10, prefix: "KES ", suffix: "B+", label: "Cumulative Project Value" },
  { end: 100, suffix: "+", label: "Permanent Staff" },
  { end: 25, suffix: "+", label: "Completed Road Contracts" },
  { end: 92, suffix: "%", label: "Portfolio in Road Works" },
  { end: 3, label: "NCA Registrations" },
  { end: 2, label: "Asphalt Mixing Plants" },
  { end: 15, label: "18-Tonne Tippers" },
];

const clients = [
  { short: "KeNHA", initials: "KeNHA", full: "Kenya National Highways Authority", logo: "/clients/kenha.png" },
  { short: "KURA", initials: "KURA", full: "Kenya Urban Roads Authority", logo: "/clients/kura.png" },
  { short: "KeRRA", initials: "KeRRA", full: "Kenya Rural Roads Authority", logo: "/clients/kerra.png" },
  { short: "Nakuru County", initials: "NC", full: "County Government", logo: "/clients/nakuru-county.jpg" },
  { short: "Machakos County", initials: "MC", full: "County Government", logo: "/clients/machakos-county.jpg" },
  { short: "Kericho County", initials: "KC", full: "County Government", logo: "/clients/kericho-county.webp" },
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
/* HELPERS                                                             */
/* ------------------------------------------------------------------ */

/* Counts from 0 up to `end` once `start` becomes true */
function Counter({ end, prefix = "", suffix = "", start, duration = 2400 }) {
  const [value, setValue] = useState(end); // real figure until the count-up starts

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
      const eased = 1 - Math.pow(1 - p, 3); // slows down as it nears the figure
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

/* Client logo with an initials fallback */
function ClientLogo({ short, initials, logo }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="flex h-20 items-center justify-center">
      {failed ? (
        <div className="flex h-20 w-full items-center justify-center rounded-xl bg-gradient-to-br from-[#1B2A5C] to-[#1A5FA0] text-xl font-extrabold tracking-wide text-white">
          {initials}
        </div>
      ) : (
        <img
          src={logo}
          alt={`${short} logo`}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-20 w-auto max-w-full object-contain"
        />
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 1. HERO: CLEAN IMAGE SLIDESHOW                                      */
/* ------------------------------------------------------------------ */
function Hero() {
  const [current, setCurrent] = useState(0);
  const [loadRest, setLoadRest] = useState(false);

  // Fetch slides 2 and 3 only after the page has settled, well before they are shown
  useEffect(() => {
    const id = setTimeout(() => setLoadRest(true), 3000);
    return () => clearTimeout(id);
  }, []);

  useEffect(() => {
    const id = setInterval(
      () => setCurrent((c) => (c + 1) % heroSlides.length),
      7000
    );
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative h-[calc(100vh-7.25rem)] max-h-[820px] min-h-[420px] overflow-hidden bg-[#1B2A5C]">
      {heroSlides.map((slide, i) => {
        const state =
          i === current
            ? "active"
            : i === (current - 1 + heroSlides.length) % heroSlides.length
            ? "leaving"
            : "waiting";

        return (
          <div
            key={slide.src}
            aria-hidden={state !== "active"}
            className={`absolute inset-0 bg-gradient-to-br from-[#1B2A5C] to-[#1A5FA0] transition-all duration-[1800ms] ease-in-out motion-reduce:transition-none ${
              state === "active"
                ? "translate-x-0 opacity-100"
                : state === "leaving"
                ? "-translate-x-[6%] opacity-0"
                : "translate-x-[6%] opacity-0"
            }`}
          >
            {(i === 0 || loadRest) && (
              <Photo
                src={slide.src}
                alt={slide.alt}
                fetchPriority={i === 0 ? "high" : "low"}
                className={`h-full w-full object-cover transition-transform duration-[9000ms] ease-out motion-reduce:transition-none ${
                  state === "active" ? "scale-110" : "scale-100"
                }`}
              />
            )}
          </div>
        );
      })}
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 2. HERO MESSAGE: full width, compact                                */
/* ------------------------------------------------------------------ */
function HeroMessage() {
  return (
    <section className="w-full bg-white py-10 sm:py-14">
      <Reveal className="w-full px-6 text-center lg:px-16 xl:px-24">
        <span className="inline-block rounded-full border border-[#1A5FA0]/40 bg-[#1A5FA0]/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#1A5FA0]">
          NCA 1 Road Works Contractor · Since 1997
        </span>

        <h1 className="mt-4 text-3xl font-extrabold leading-tight text-[#1B2A5C] sm:text-4xl lg:text-5xl">
          Building Kenya’s Roads, Structures &amp;{" "}
          <span className="text-[#1A5FA0]">Water Infrastructure</span>
        </h1>

        <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg lg:text-xl">
          Gragab Agencies is a construction company in Nairobi, Kenya. Since 1997
          we have delivered over KES 10 billion in road, water and building
          projects for KeNHA, KURA, KeRRA, county governments and national
          ministries.
        </p>
      </Reveal>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 3. WHY CHOOSE US                                                    */
/* ------------------------------------------------------------------ */
function WhyChooseUs() {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-br from-[#EEF3FA] via-[#F5F7FB] to-[#E4EDF8] py-12 sm:py-16">
      {/* very soft glows so the glass cards have something to blur */}
      <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-[#27B5E8]/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-28 -right-24 h-80 w-80 rounded-full bg-[#1D6FD0]/10 blur-3xl" />

      <div className="relative mx-auto max-w-[1300px] px-4 sm:px-6">
        <Reveal className="text-center">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#1D6FD0]">
            Our Strengths
          </span>
          <h2 className="mt-2 text-3xl font-extrabold text-[#1B2A5C] sm:text-4xl">
            Why Choose Us
          </h2>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-[#27B5E8]" />
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {reasons.map(({ icon: Icon, title, text }, i) => (
            // Outer wrapper slides in from the right; inner card does the hover pop-up
            <Reveal key={title} from="right" delay={i * 250} duration={1400}>
              <div
                className="group relative h-full cursor-default overflow-hidden rounded-2xl bg-white/70 p-7 shadow-md ring-1 ring-white backdrop-blur-xl transition-all duration-500 ease-out
                  hover:z-20 hover:-translate-y-3 hover:scale-[1.07] hover:bg-white hover:ring-2 hover:ring-[#27B5E8]/60
                  hover:shadow-[0_25px_70px_rgba(29,111,208,0.3),0_0_45px_rgba(39,181,232,0.45)]"
              >
                <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#1D6FD0] to-[#27B5E8]" />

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
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 4. WHAT WE DO: service cards, each linking to its own page          */
/* ------------------------------------------------------------------ */
function WhatWeDo() {
  return (
    <section className="w-full bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-[1300px] px-4 sm:px-6">
        <Reveal className="text-center">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#1A5FA0]">
            Our Services
          </span>
          <h2 className="mt-2 text-3xl font-extrabold text-[#1B2A5C] sm:text-4xl">
            What We Do
          </h2>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-[#27B5E8]" />
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {services.map(({ icon: Icon, title, text, image, to }, i) => (
            <Reveal key={to} delay={i * 200}>
              <div className="group flex h-full flex-col overflow-hidden rounded-2xl bg-[#F5F7FB] shadow-md ring-1 ring-slate-200 transition-all duration-500 hover:-translate-y-2 hover:bg-white hover:shadow-[0_22px_55px_rgba(26,95,160,0.28)] hover:ring-[#27B5E8]/60">
                {/* Small image (falls back to a navy tile with the icon if the file is missing) */}
                <div className="relative flex h-44 items-center justify-center overflow-hidden bg-gradient-to-br from-[#1B2A5C] to-[#1A5FA0]">
                  <Icon className="h-12 w-12 text-white/60" />
                  <Photo
                    src={image}
                    alt={title}
                    loading="lazy"
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <span className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-xl bg-white/85 shadow-md backdrop-blur">
                    <Icon className="h-5 w-5 text-[#1A5FA0]" />
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-bold leading-snug text-[#1B2A5C]">
                    {title}
                  </h3>
                  <p className="mt-3 flex-1 leading-relaxed text-slate-600">{text}</p>

                  <Link
                    to={to}
                    className="mt-6 inline-flex w-fit items-center gap-2 rounded-lg bg-[#1A5FA0] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1B2A5C] hover:shadow-[0_0_22px_rgba(26,95,160,0.5)]"
                  >
                    Explore Our Service
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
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
/* 5. OUR NUMBERS: full width, counts up from zero                     */
/* ------------------------------------------------------------------ */
function Numbers() {
  const [ref, inView] = useInView(0.25);

  return (
    <section className="w-full bg-[#E8EAEE] py-12 sm:py-16">
      <div className="w-full px-6 lg:px-16 xl:px-24">
        <Reveal className="text-center">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#1A5FA0]">
            Track Record
          </span>
          <h2 className="mt-2 text-3xl font-extrabold text-[#1B2A5C] sm:text-4xl">
            Our Numbers
          </h2>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-[#27B5E8]" />
        </Reveal>

        <div
          ref={ref}
          className="mt-10 grid grid-cols-2 gap-y-10 lg:grid-cols-4 lg:gap-y-12"
        >
          {stats.map(({ end, prefix, suffix, label }, i) => (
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
              <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-slate-600 sm:text-sm">
                {label}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-10 text-center text-xs text-slate-600">
          Delivering  Excellence in Road Works, Water Systems and Civil Structures for over 25 years.
        </p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* WHERE WE WORK: counties with Gragab contracts                       */
/* ------------------------------------------------------------------ */
function WhereWeWork() {
  return (
    <section className="w-full bg-gradient-to-br from-[#EEF3FA] via-[#F5F7FB] to-[#E4EDF8] py-12 sm:py-16">
      <div className="mx-auto max-w-[1300px] px-4 sm:px-6">
        <Reveal className="text-center">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#1A5FA0]">
            Where We Work
          </span>
          <h2 className="mt-2 text-3xl font-extrabold text-[#1B2A5C] sm:text-4xl">
            Construction Across Kenya
          </h2>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-[#27B5E8]" />
          <p className="mx-auto mt-5 max-w-3xl text-slate-600">
            We are based in Nairobi, opposite JKIA, and take on contracts
            countrywide. These are some of the counties we have worked in.
          </p>
        </Reveal>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {COUNTIES.map(({ county, work }) => (
            <li key={county} className="rounded-2xl bg-white p-5 ring-1 ring-slate-200">
              <h3 className="flex items-center gap-2 font-bold text-[#1B2A5C]">
                <MapPin className="h-4 w-4 shrink-0 text-[#1A5FA0]" aria-hidden="true" />
                {county} County
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{work}</p>
            </li>
          ))}
        </ul>

        <div className="mt-8 text-center">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 rounded-lg bg-[#1A5FA0] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#1B2A5C]"
          >
            View All Projects <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 6. OUR TRUSTED CLIENTS: full width, tidy grid                       */
/* ------------------------------------------------------------------ */
function TrustedClients() {
  return (
    <section className="w-full bg-white py-12 sm:py-16">
      <div className="w-full px-6 lg:px-16 xl:px-24">
        <Reveal className="text-center">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#1A5FA0]">
            Who Trusts Us
          </span>
          <h2 className="mt-2 text-3xl font-extrabold text-[#1B2A5C] sm:text-4xl">
            Our Trusted Clients
          </h2>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-[#27B5E8]" />
          <p className="mx-auto mt-5 max-w-2xl text-slate-600">
            Road authorities, county governments, ministries and institutions
            that have entrusted us with their projects.
          </p>
        </Reveal>

        {/* 2 per row on phones, 3 on small, 4 on tablets, 7 per row (2 neat rows) on large screens */}
        <div className="mt-10 flex flex-wrap justify-center gap-5">
          {clients.map(({ short, initials, full, logo }, i) => (
            <Reveal
              key={short}
              delay={(i % 7) * 90}
              className="basis-[calc(50%-0.625rem)] sm:basis-[calc(33.333%-0.85rem)] md:basis-[calc(25%-0.95rem)] xl:basis-[calc(14.2857%-1.1rem)]"
            >
              <div className="h-full rounded-2xl bg-[#F5F7FB] p-5 text-center ring-1 ring-slate-200 transition-all duration-300 hover:-translate-y-1.5 hover:bg-white hover:ring-[#27B5E8]/60 hover:shadow-[0_14px_40px_rgba(26,95,160,0.25)]">
                <ClientLogo short={short} initials={initials} logo={logo} />
                <p className="mt-4 text-sm font-bold leading-snug text-[#1B2A5C]">
                  {short}
                </p>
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
/* 7. CALL TO ACTION: full width, one compact line                     */
/* ------------------------------------------------------------------ */
function CallToAction() {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-r from-[#E4EDF8] via-[#F5F7FB] to-[#E4EDF8] py-8 sm:py-10">
      <div className="pointer-events-none absolute -left-20 -top-20 h-60 w-60 rounded-full bg-[#27B5E8]/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-20 h-60 w-60 rounded-full bg-[#1D6FD0]/10 blur-3xl" />

      <Reveal className="relative flex flex-col items-center justify-center gap-5 px-4 text-center sm:px-6 lg:flex-row lg:gap-10">
        <h2 className="text-xl font-extrabold text-[#1B2A5C] sm:text-2xl lg:text-3xl">
          Let’s build something that lasts.
        </h2>

        <div className="flex flex-col items-center gap-3 sm:flex-row">
          <Link
            to="/services"
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#1A5FA0] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#1B2A5C] hover:shadow-[0_0_24px_rgba(26,95,160,0.5)] sm:w-auto"
          >
            Explore Our Services <ArrowRight className="h-4 w-4" />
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
export default function Home() {
  return (
    <div className="overflow-x-hidden bg-white text-slate-800">
      <Hero />
      <HeroMessage />
      <WhyChooseUs />
      <WhatWeDo />
      <Numbers />
      <WhereWeWork />
      <TrustedClients />
      <Faq page="/" />
      <CallToAction />
    </div>
  );
}