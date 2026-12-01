import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, CalendarCheck, ChevronRight } from "lucide-react";
import { Mark, PillLink, Reveal } from "./ui";

/*
  Shared page sections used across the inner pages, so every page has the
  same look: split hero, section headers, offer grid, dark project list,
  curved strength cards, "other services" tiles and the call-to-action band.
*/

/* ------------------------------------------------------------------ */
/* Split hero: text on the left, tall rounded photo on the right       */
/* ------------------------------------------------------------------ */
export function SplitHero({
  breadcrumb = [],
  eyebrow,
  eyebrowIcon: EyebrowIcon,
  title,
  intro,
  image,
  imageAlt,
  imagePosition = "center",
  fact,
  actions,
  children,
}) {
  return (
    <section className="relative overflow-hidden bg-mist">
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-0 h-[420px] w-[420px] rounded-full bg-cyan/15 blur-[110px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 pb-16 pt-8 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:pb-20 lg:pt-10">
        <div className="lg:col-span-6">
          {breadcrumb.length > 0 && (
            <nav aria-label="Breadcrumb" className="mb-10 flex flex-wrap items-center gap-1 text-sm text-ink/55">
              {breadcrumb.map(({ label, to }, i) => (
                <span key={label} className="flex items-center gap-1">
                  {to ? (
                    <Link to={to} viewTransition className="transition-colors hover:text-steel">
                      {label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-ink/80">
                      {label}
                    </span>
                  )}
                  {i < breadcrumb.length - 1 && <ChevronRight className="h-3.5 w-3.5" />}
                </span>
              ))}
            </nav>
          )}

          <Reveal>
            {eyebrow && (
              <span className="inline-flex items-center gap-2 rounded-full border border-steel/20 bg-white px-4 py-1.5 text-xs font-medium text-steel shadow-sm">
                {EyebrowIcon ? <EyebrowIcon className="h-3.5 w-3.5" /> : <span className="h-1.5 w-1.5 rounded-full bg-cyan" />}
                {eyebrow}
              </span>
            )}
            <h1 className="mt-6 text-4xl font-medium leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-6xl">
              {title}
            </h1>
            {intro && <p className="mt-6 max-w-xl text-base leading-relaxed text-ink/70 sm:text-lg">{intro}</p>}
            {actions && <div className="mt-8 flex flex-wrap gap-3">{actions}</div>}
            {children}
          </Reveal>
        </div>

        <Reveal delay={150} className="relative lg:col-span-6">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-[0_30px_80px_rgba(27,42,92,0.25)] sm:aspect-[16/11] lg:aspect-[4/5]">
            <img
              src={image}
              alt={imageAlt}
              fetchPriority="high"
              style={{ objectPosition: imagePosition }}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-deep/50 via-transparent to-transparent" />
          </div>

          {fact && (
            <div className="absolute -bottom-6 left-4 rounded-2xl border border-white/60 bg-white/80 px-5 py-4 shadow-[0_18px_50px_rgba(27,42,92,0.2)] backdrop-blur-xl sm:left-8">
              <p className="font-heading text-2xl font-medium text-navy sm:text-3xl">{fact.value}</p>
              <p className="mt-0.5 text-xs text-ink/60 sm:text-sm">{fact.label}</p>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Section header: eyebrow + title (+ intro, + optional button)        */
/* ------------------------------------------------------------------ */
export function SectionHeader({ eyebrow, title, intro, action, dark = false, center = false }) {
  return (
    <div
      className={`flex flex-col gap-6 ${
        center ? "items-center text-center" : "justify-between md:flex-row md:items-end"
      }`}
    >
      <div className={center ? "max-w-2xl" : "max-w-2xl"}>
        {eyebrow && (
          <p className={`text-xs font-medium uppercase tracking-[0.22em] ${dark ? "text-cyan" : "text-steel"}`}>
            {eyebrow}
          </p>
        )}
        <h2 className={`mt-3 text-3xl font-normal leading-tight tracking-tight sm:text-[2.6rem] ${dark ? "text-white" : "text-ink"}`}>
          {title}
        </h2>
        {intro && <p className={`mt-4 leading-relaxed ${dark ? "text-white/65" : "text-ink/65"}`}>{intro}</p>}
      </div>
      {action}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Offer grid: numbered cards with an icon                             */
/* ------------------------------------------------------------------ */
export function OfferGrid({ items }) {
  return (
    <div className="mt-12 grid gap-px overflow-hidden rounded-3xl bg-slate-200/70 ring-1 ring-slate-200/70 sm:grid-cols-2 lg:grid-cols-4">
      {items.map(({ icon: Icon, title, text }, i) => (
        <Reveal key={title} delay={(i % 4) * 80} className="h-full">
          <div className="group flex h-full flex-col bg-white p-7 transition-colors duration-300 hover:bg-mist">
            <div className="flex items-center justify-between">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-mist text-steel transition-colors duration-300 group-hover:bg-steel group-hover:text-white">
                <Icon className="h-5 w-5" strokeWidth={1.7} />
              </span>
              <span className="font-heading text-sm tabular-nums text-ink/30">{String(i + 1).padStart(2, "0")}</span>
            </div>
            <h3 className="mt-6 text-lg font-medium leading-snug text-navy">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink/65">{text}</p>
          </div>
        </Reveal>
      ))}
      {/* white fillers so an incomplete last row has no grey gaps */}
      {Array.from({ length: Math.max((4 - (items.length % 4)) % 4, items.length % 2) }, (_, i) => {
        const sm = i < items.length % 2;
        const lg = i < (4 - (items.length % 4)) % 4;
        return (
          <div
            key={`filler-${i}`}
            aria-hidden="true"
            className={`bg-white ${sm ? "hidden sm:block" : "hidden"} ${lg ? "lg:block" : "lg:hidden"}`}
          />
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Dark editorial project list                                        */
/* ------------------------------------------------------------------ */

// "1,985,886,753" → "KES 1.99B"; "97,700,768" → "KES 97.7M"
function compactKes(value) {
  const n = Number(String(value).replace(/[^0-9.]/g, ""));
  if (!n) return "";
  if (n >= 1e9) return `KES ${(n / 1e9).toFixed(2).replace(/\.?0+$/, "")}B`;
  if (n >= 1e6) return `KES ${(n / 1e6).toFixed(1).replace(/\.0$/, "")}M`;
  return `KES ${n.toLocaleString()}`;
}

export function ProjectList({ eyebrow = "Selected work", title, intro, projects, allLink = true }) {
  return (
    <section className="bg-grid relative overflow-hidden bg-deep py-24 text-white sm:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-steel/30 blur-[120px]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          dark
          eyebrow={eyebrow}
          title={title}
          intro={intro}
          action={
            allLink && (
              <PillLink to="/projects" variant="light" className="w-fit shrink-0">
                View all projects <ArrowRight className="h-4 w-4" />
              </PillLink>
            )
          }
        />

        <ul className="mt-14 border-t border-white/10">
          {projects.map(({ title: t, client, value, awarded, ongoing, category }) => (
            <li
              key={t}
              className="grid grid-cols-1 gap-3 border-b border-white/10 py-6 sm:grid-cols-[7rem_1fr_auto] sm:items-center sm:gap-8 sm:px-4"
            >
              <span className="font-heading text-sm tabular-nums text-white/45">{awarded}</span>
              <div className="min-w-0">
                <h3 className="text-base font-normal leading-snug text-white/90 sm:text-lg">{t}</h3>
                <p className="mt-1.5 text-xs text-white/50 sm:text-sm">
                  {client}
                  {category ? ` · ${category}` : ""}
                </p>
              </div>
              <div className="flex items-center gap-3 sm:flex-col sm:items-end sm:gap-1.5">
                {value && <span className="font-heading text-lg font-medium text-white">{compactKes(value)}</span>}
                {ongoing !== undefined && (
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                      ongoing ? "bg-cyan/15 text-cyan" : "bg-white/10 text-white/60"
                    }`}
                  >
                    {ongoing ? "Ongoing" : "Completed"}
                  </span>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Curved strength cards (text on top, coloured curved base)           */
/* ------------------------------------------------------------------ */
const curveColors = ["bg-steel", "bg-cyan", "bg-navy", "bg-[#1D6FD0]"];

export function CurvedCards({ items }) {
  const cols = items.length === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-3";
  return (
    <div className={`mt-14 grid gap-6 ${cols}`}>
      {items.map(({ icon: Icon, title, text, stat }, i) => (
        <Reveal key={title} delay={i * 120} className="h-full">
          <article className="flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-[0_14px_40px_rgba(27,42,92,0.12)] transition-transform duration-300 hover:-translate-y-1.5">
            <div className="flex-1 px-6 pb-10 pt-7 text-center">
              {stat && <p className="font-heading text-2xl font-medium text-navy">{stat}</p>}
              <p className={`text-[15px] leading-relaxed text-ink/75 ${stat ? "mt-3" : ""}`}>{text}</p>
            </div>
            <div className={`relative ${curveColors[i % curveColors.length]} px-5 pb-6 pt-11 text-center text-white`}>
              <svg viewBox="0 0 400 40" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-x-0 -top-px h-8 w-full">
                <path d="M0 0 H400 V12 C300 44 120 -4 0 26 Z" fill="white" />
              </svg>
              <span className="absolute left-1/2 top-0 flex h-14 w-14 -translate-x-1/2 -translate-y-1/3 items-center justify-center rounded-full bg-white shadow-md">
                <Icon className="h-6 w-6 text-steel" strokeWidth={1.6} />
              </span>
              <h3 className="text-base font-semibold leading-snug">{title}</h3>
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Photo tiles linking to other pages                                  */
/* ------------------------------------------------------------------ */
export function PhotoTiles({ items }) {
  return (
    <div className={`mt-12 grid gap-5 ${items.length >= 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
      {items.map(({ title, text, image, to }, i) => (
        <Reveal key={to} delay={i * 100}>
          <Link
            to={to}
            viewTransition
            className="group relative flex min-h-[300px] flex-col justify-end overflow-hidden rounded-3xl bg-navy p-7 text-white"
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
            <div className="relative">
              <h3 className="text-2xl font-medium leading-tight">{title}</h3>
              {text && <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/75">{text}</p>}
            </div>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Call-to-action band                                                 */
/* ------------------------------------------------------------------ */
export function CtaBand({
  title = "Have a road, water or building project?",
  text = "Tell us what you need and our team will get back to you promptly.",
  image = "/media/RoughRoad.webp",
}) {
  return (
    <section className="bg-mist px-4 pb-16 pt-4 sm:px-6 lg:px-8">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-navy">
        <img src={image} alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-deep/95 via-navy/80 to-navy/40" />
        <Reveal className="relative px-6 py-20 sm:px-12 sm:py-24 lg:px-16">
          <Mark />
          <h2 className="mt-5 max-w-2xl text-4xl font-normal leading-tight tracking-tight text-white sm:text-5xl">{title}</h2>
          <p className="mt-5 max-w-xl font-light leading-relaxed text-white/80 sm:text-lg">{text}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <PillLink to="/contact?type=appointment#enquiry-form" variant="cyan" className="px-7 py-3">
              <CalendarCheck className="h-4 w-4" /> Book an appointment
            </PillLink>
            <PillLink to="/contact" variant="glass" className="px-7 py-3">
              Request a quote <ArrowRight className="h-4 w-4" />
            </PillLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
