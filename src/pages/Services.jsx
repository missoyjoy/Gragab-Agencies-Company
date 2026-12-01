import {
  ArrowRight,
  CheckCircle2,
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
import { PillLink, Reveal } from "../components/ui";
import { SplitHero, SectionHeader, ProjectList, CurvedCards, CtaBand } from "../components/sections";

/*
  SERVICES OVERVIEW: content from the company profile.
  The water photo is a free Pexels stock image (see public/media/CREDITS.md).
*/

const services = [
  {
    icon: Construction,
    title: "Road Construction & Maintenance",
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
    image: "/media/Road3.webp",
    to: "/services/roads",
  },
  {
    icon: Droplets,
    title: "Water & Sewerage Works",
    detail:
      "Our water and sanitation capability covers the construction of water supply, sewerage and drainage infrastructure for government and institutional clients.",
    highlights: [
      "NCA 2 Water Works contractor",
      "Pipeline laying and jointing",
      "Sewerage construction, rehabilitation and upgrading",
      "Tanks, reservoirs and elevated towers",
      "Water and waste water treatment works",
      "Borehole siting, drilling supervision and pump installation",
    ],
    image: "/media/water-trench.webp",
    to: "/services/water",
  },
  {
    icon: HardHat,
    title: "Building & Civil Structures",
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
    image: "/media/kttc2.webp",
    to: "/services/building",
  },
  {
    icon: Truck,
    title: "Plant, Equipment & Machinery",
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
    image: "/media/Equipment2.webp",
    to: "/equipment",
  },
];

const featuredProjects = [
  { category: "Roads", title: "Reconstruction of Mamboleo–Miwani–Chemelil–Muhoroni–Kipsitet Road to Bitumen Standard (Lot 2)", client: "KeNHA", value: "1,985,886,753", awarded: "Mar 2021", ongoing: true },
  { category: "Roads", title: "Dualling of Meru Town Roads (B66/A9) Phase 1", client: "KeNHA", value: "1,898,392,608", awarded: "Jun 2022", ongoing: true },
  { category: "Building", title: "Institutional Management Training Centre, Kenya Technical Teachers College", client: "KTTC", value: "231,760,100", awarded: "Dec 2012", ongoing: false },
  { category: "Building", title: "Boys Hostel, Kenya Institute of Mass Communication", client: "Ministry of Information & Communications", value: "119,945,800", awarded: "Jan 2011", ongoing: false },
  { category: "Water & Sewerage", title: "Storm Water Drainage Facilities: Kapsuser, Kapsoit, Nyangacho & Majengo", client: "Kericho County", value: "97,700,768", awarded: "May 2021", ongoing: false },
  { category: "Water & Sewerage", title: "Internal Upgrading of Sewer Lines & Sanitary Facilities, Moi Teaching & Referral Hospital", client: "Moi Teaching & Referral Hospital", value: "48,000,000", awarded: "Aug 2009", ongoing: false },
];

const strengths = [
  { icon: TrendingUp, stat: "KES 10B+", title: "Built for Big Projects", text: "More than KES 10 billion in projects delivered, including contracts approaching KES 2 billion." },
  { icon: Clock, stat: "25+ Years", title: "Experience That Shows", text: "Since 1997 we have built, maintained and refined our methods on projects across Kenya." },
  { icon: Truck, stat: "In-house", title: "Our Own Machinery", text: "Asphalt plants, a batching plant, excavators, graders, rollers and 15 tippers, all ours." },
  { icon: Award, stat: "NCA 1", title: "Highest Road Category", text: "Eligible for road works of any value, with active NCA registrations in water and building too." },
  { icon: ShieldCheck, stat: "KeNHA · KURA · KeRRA", title: "Trusted by Big Names", text: "Contracts from national road authorities, county governments and ministries." },
  { icon: Zap, stat: "Within days", title: "Fast Mobilisation", text: "Engineers, surveyors and specialists mobilise within days of contract award." },
];

export default function Services() {
  return (
    <div className="overflow-x-hidden bg-white">
      <SplitHero
        breadcrumb={[{ label: "Home", to: "/" }, { label: "Services" }]}
        eyebrow="Our services"
        title={
          <>
            One contractor. Three disciplines. <span className="text-steel">Our own machinery.</span>
          </>
        }
        intro="From bitumen roads and bridges to water and sewerage systems and institutional buildings, we deliver it all under one roof, with our own plant, so projects never wait on hired equipment."
        image="/media/sprayer.webp"
        imageAlt="A Gragab Agencies bitumen distributor spraying a road"
        fact={{ value: "KES 10B+", label: "in projects delivered" }}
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

      {/* SERVICE ROWS */}
      <section className="bg-white py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader center eyebrow="What we do" title="Everything a public works contract needs" />

          <div className="mt-16 space-y-20 lg:space-y-28">
            {services.map(({ icon: Icon, title, detail, highlights, image, to }, i) => (
              <Reveal key={to} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <div className={`relative ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                  <img
                    src={image}
                    alt=""
                    loading="lazy"
                    className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-[0_24px_60px_rgba(27,42,92,0.18)]"
                  />
                  <span className="absolute -top-4 left-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-steel shadow-lg ring-1 ring-slate-100">
                    <Icon className="h-6 w-6" strokeWidth={1.6} />
                  </span>
                </div>
                <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                  <span className="font-heading text-sm tabular-nums text-ink/35">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-2 text-3xl font-normal leading-tight tracking-tight">{title}</h3>
                  <p className="mt-4 leading-relaxed text-ink/70">{detail}</p>
                  <ul className="mt-6 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                    {highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2 text-sm text-ink/80">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
                        {h}
                      </li>
                    ))}
                  </ul>
                  <PillLink to={to} variant="outline" className="mt-8">
                    {to === "/equipment" ? "Explore our fleet" : "Explore this service"}
                    <ArrowRight className="h-4 w-4" />
                  </PillLink>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ProjectList
        eyebrow="Our work"
        title="Projects that prove it"
        intro="A selection of contracts we have delivered, and are delivering, for national and county clients."
        projects={featuredProjects}
      />

      <section className="bg-gradient-to-b from-white to-mist py-24 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader center eyebrow="Our strengths" title="Why clients trust us with their biggest projects" />
          <CurvedCards items={strengths} />
        </div>
      </section>

      <CtaBand title="Have a project in mind?" />
    </div>
  );
}
