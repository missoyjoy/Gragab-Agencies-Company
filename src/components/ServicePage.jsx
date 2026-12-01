import { ArrowRight } from "lucide-react";
import { PillLink, Reveal } from "./ui";
import {
  SplitHero,
  SectionHeader,
  OfferGrid,
  ProjectList,
  CurvedCards,
  PhotoTiles,
  CtaBand,
} from "./sections";

/*
  One template for the three service pages (roads, water, building).
  Each page passes its own content in a `data` object; see RoadConstruction.jsx.
*/

const allServices = [
  {
    key: "roads",
    title: "Road Construction & Maintenance",
    text: "Bitumen roads, maintenance, drainage and bridges.",
    image: "/media/Road1.webp",
    to: "/services/roads",
  },
  {
    key: "water",
    title: "Water & Sewerage Works",
    text: "Water supply, sewer lines, drainage and treatment works.",
    image: "/media/water-trench.webp",
    to: "/services/water",
  },
  {
    key: "building",
    title: "Building & Civil Structures",
    text: "Institutional buildings, housing and concrete structures.",
    image: "/media/kttc2.webp",
    to: "/services/building",
  },
  {
    key: "equipment",
    title: "Plant & Equipment",
    text: "Our own fleet, for our projects and for hire.",
    image: "/media/Equipment2.webp",
    to: "/equipment",
  },
];

export default function ServicePage({ data }) {
  const { key, hero, overview, offer, projects, reasons, cta } = data;
  const others = allServices.filter((s) => s.key !== key);

  return (
    <div className="overflow-x-hidden bg-white">
      <SplitHero
        breadcrumb={[{ label: "Home", to: "/" }, { label: "Services", to: "/services" }, { label: hero.title }]}
        eyebrow={hero.eyebrow}
        eyebrowIcon={hero.icon}
        title={hero.title}
        intro={hero.intro}
        image={hero.image}
        imageAlt={hero.imageAlt}
        imagePosition={hero.imagePosition}
        fact={hero.fact}
        actions={
          <>
            <PillLink to="/contact" className="px-7 py-3">
              Request a quote <ArrowRight className="h-4 w-4" />
            </PillLink>
            <PillLink to="/projects" variant="outline" className="px-7 py-3">
              See our projects
            </PillLink>
          </>
        }
      />

      {/* OVERVIEW */}
      <section className="bg-white py-24 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <Reveal className="lg:col-span-5">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-steel">Overview</p>
            <h2 className="mt-3 text-3xl font-normal leading-tight tracking-tight sm:text-[2.6rem]">{overview.title}</h2>
          </Reveal>
          <Reveal delay={120} className="lg:col-span-6 lg:col-start-7">
            <p className="text-lg leading-relaxed text-ink/75">{overview.text}</p>
            <ul className="mt-8 flex flex-wrap gap-2.5">
              {overview.tags.map((t) => (
                <li key={t} className="rounded-full border border-slate-200 bg-mist px-4 py-2 text-sm text-navy">
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* WHAT WE OFFER */}
      <section className="bg-white pb-24 sm:pb-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="What we offer" title={offer.title} intro={offer.intro} />
          <OfferGrid items={offer.items} />
        </div>
      </section>

      <ProjectList title={projects.title} intro={projects.intro} projects={projects.items} />

      {/* WHY CHOOSE US */}
      <section className="bg-gradient-to-b from-white to-mist py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader center eyebrow="Why Gragab" title={reasons.title} />
          <CurvedCards items={reasons.items} />
        </div>
      </section>

      {/* OTHER SERVICES */}
      <section className="bg-mist pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="Explore more" title="Our other services" />
          <PhotoTiles items={others} />
        </div>
      </section>

      <CtaBand title={cta.title} text={cta.text} />
    </div>
  );
}
