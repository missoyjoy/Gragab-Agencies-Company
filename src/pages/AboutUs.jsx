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
  Download,
} from "lucide-react";
import { PillLink, Reveal, pillClass } from "../components/ui";
import { SplitHero, SectionHeader, OfferGrid, CurvedCards, CtaBand } from "../components/sections";

/* ABOUT US: all facts from the company profile */

const facts = [
  { icon: CalendarDays, label: "Incorporated 2 Dec 1997" },
  { icon: FileText, label: "Certificate No. C.79001" },
  { icon: MapPin, label: "Own HQ, Old Mombasa Road, Opp. JKIA" },
];

const keyNumbers = [
  { value: "1997", label: "Year incorporated" },
  { value: "KES 10B+", label: "Cumulative project portfolio" },
  { value: "3", label: "NCA registrations" },
  { value: "100+", label: "Permanent staff" },
];

const coreValues = [
  { icon: ShieldCheck, title: "Professionalism & Integrity", text: "The highest standards of conduct in every contract we undertake." },
  { icon: BadgeCheck, title: "Quality & Attention to Detail", text: "Care and precision across every phase, from start to handover." },
  { icon: Leaf, title: "Environmental Consciousness", text: "Construction methods that respect the environment and the climate." },
  { icon: ClipboardCheck, title: "Accountability & Transparency", text: "Clear, honest project management our clients can rely on." },
  { icon: Lightbulb, title: "Efficiency & Innovation", text: "Smart use of plant and resources to deliver on time." },
  { icon: Users, title: "Collaboration", text: "Working hand in hand with clients, communities and regulators." },
];

const reasons = [
  { icon: Award, title: "NCA 1 Road Works", text: "The highest road works NCA category, eligible for any road contract value." },
  { icon: Factory, title: "In-house Asphalt", text: "Our own 120 t/hr and 60 t/hr asphalt mixing plants eliminate supply chain delays." },
  { icon: Trophy, title: "Proven with KeNHA, KURA & KeRRA", text: "Over 25 completed road contracts with Kenya’s national road authorities." },
  { icon: Clock, title: "25+ Years of Operation", text: "Incorporated in 1997, with deep institutional knowledge and lasting client relationships." },
  { icon: Truck, title: "Own Plant & Equipment", text: "Full road, water and building equipment for rapid mobilisation, with no hired plant." },
  { icon: Layers, title: "Multi-Sector Capacity", text: "Road, water and building works under one contractor, ideal for integrated projects." },
];

const ncaCards = [
  {
    icon: Construction,
    title: "Road Works",
    classLabel: "NCA 1",
    regNo: "3026/R/0314",
    description: "Unlimited road works contracts",
    covers: [
      "Construction and upgrading of roads to bitumen standard",
      "Performance-based maintenance of national and county roads",
      "Periodic and routine maintenance of classified and urban roads",
      "Pavement rehabilitation, overlays and structural repairs",
      "Bridge design, construction and rehabilitation",
      "Earthworks, grading and gravelling",
    ],
    to: "/services/roads",
  },
  {
    icon: Droplets,
    title: "Water Works",
    classLabel: "NCA 2",
    regNo: "3026/W/1014",
    description: "Water supply, sewerage & drainage works",
    covers: [
      "Gravity and pumped water supply systems",
      "Sewerage construction, rehabilitation and upgrading",
      "Storm water drainage facilities and culverts",
      "Water storage tanks, reservoirs and elevated towers",
      "Water and waste water treatment works",
      "Borehole siting, drilling supervision and pump installation",
    ],
    to: "/services/water",
  },
  {
    icon: HardHat,
    title: "Building Works",
    classLabel: "NCA 2",
    regNo: "3026/B/1014",
    description: "Institutional, residential & civil structures",
    covers: [
      "Institutional buildings: hospitals, schools, offices, training centres",
      "Residential buildings: staff housing, police flats, hostels",
      "Industrial and commercial structures",
      "Reinforced concrete structures: bridges, culverts, retaining walls",
      "Rehabilitation and refurbishment of existing facilities",
    ],
    to: "/services/building",
  },
];

/* ------------------------------------------------------------------ */
/* SECTIONS                                                            */
/* ------------------------------------------------------------------ */
function Story() {
  return (
    <section className="bg-white py-24 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <Reveal className="lg:col-span-5">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-steel">Our story</p>
          <h2 className="mt-3 text-3xl font-normal leading-tight tracking-tight sm:text-[2.6rem]">
            More than two decades of building Kenya
          </h2>

          <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-slate-200/70 ring-1 ring-slate-200/70">
            {keyNumbers.map(({ value, label }) => (
              <div key={label} className="bg-mist p-6">
                <dt className="sr-only">{label}</dt>
                <dd className="font-heading text-3xl font-medium text-navy">{value}</dd>
                <p className="mt-1 text-sm text-ink/60">{label}</p>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={120} className="space-y-5 text-lg leading-relaxed text-ink/75 lg:col-span-6 lg:col-start-7">
          <p>
            Gragab Agencies Company Limited was incorporated under the Companies Act of Kenya on
            2nd December 1997 (Certificate No. C.79001). Over more than two decades of continuous
            operation, the firm has grown into a well-established civil works contractor
            specialising in road construction and maintenance, building works, and water and
            sewerage infrastructure across Kenya.
          </p>
          <p>
            We are registered with the National Construction Authority under three categories: NCA 1
            for Road Works, NCA 2 for Water Works and NCA 2 for Building Works. With a cumulative
            project portfolio exceeding KES 10 billion and contracts awarded by KeNHA, KURA, KeRRA,
            county governments and key government ministries, we have shown a consistent capacity to
            deliver large-scale infrastructure on time and to specification.
          </p>
          <p>
            Headquartered on our own land along Old Mombasa Road, opposite Jomo Kenyatta
            International Airport (JKIA), Nairobi, we operate with a permanent professional workforce
            supported by specialist consultants, and the plant, equipment and financial capacity to
            handle simultaneous multi-site projects.
          </p>

          <div className="!mt-8 flex items-center gap-4 rounded-2xl border border-slate-200 bg-mist p-5">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-navy font-heading text-sm font-medium text-white">
              GM
            </span>
            <div>
              <p className="text-base font-medium text-navy">Gabriel Gitau Muchuku</p>
              <p className="text-sm text-ink/60">Founder & Managing Director</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function VisionMission() {
  const panels = [
    {
      icon: Eye,
      title: "Our vision",
      text: "To be the leading civil works contractor in East and Central Africa, recognised for quality, reliability and innovation in road, water and building construction.",
    },
    {
      icon: Target,
      title: "Our mission",
      text: "To deliver infrastructure projects of the highest quality, on time, within budget and in full compliance with client specifications and regulatory standards, while building lasting relationships with clients through consistent service excellence.",
    },
  ];

  return (
    <section className="bg-grid relative overflow-hidden bg-deep py-24 text-white sm:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 -top-40 h-[480px] w-[480px] rounded-full bg-steel/30 blur-[120px]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader dark eyebrow="What drives us" title="Vision & mission" />
        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {panels.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 150} className="h-full">
              <div className="h-full rounded-3xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur-sm sm:p-10">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan/15 text-cyan">
                  <Icon className="h-6 w-6" strokeWidth={1.6} />
                </span>
                <h3 className="mt-6 text-sm font-medium uppercase tracking-[0.18em] text-white/60">{title}</h3>
                <p className="mt-3 font-heading text-xl font-light leading-relaxed text-white/90 sm:text-2xl">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function NcaCompliance() {
  return (
    <section className="bg-mist py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Licensed & registered"
          title="NCA registration & compliance"
          intro="We hold active NCA Contractor Registration Certificates and Annual Practising Licences in all three categories relevant to civil works contracts."
          action={
            <a
              href="/Gragab-Company-Profile.pdf"
              download="Gragab-Company-Profile.pdf"
              className={pillClass("outline", "w-fit shrink-0")}
            >
              <Download className="h-4 w-4" /> Company profile (PDF)
            </a>
          }
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {ncaCards.map(({ icon: Icon, title, classLabel, regNo, description, covers, to }, i) => (
            <Reveal key={regNo} delay={i * 120} className="h-full">
              <article className="flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-[0_14px_40px_rgba(27,42,92,0.1)] ring-1 ring-slate-100">
                <div className="relative overflow-hidden bg-navy p-7 text-white">
                  <div aria-hidden="true" className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-cyan/20 blur-2xl" />
                  <div className="relative flex items-start justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-[0.18em] text-white/60">{title}</p>
                      <p className="mt-2 font-heading text-4xl font-medium">{classLabel}</p>
                    </div>
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10">
                      <Icon className="h-6 w-6 text-cyan" strokeWidth={1.6} />
                    </span>
                  </div>
                  <div className="relative mt-6 flex items-center justify-between border-t border-white/15 pt-4 text-sm">
                    <span className="text-white/60">Reg. No.</span>
                    <span className="font-mono text-base tracking-wide">{regNo}</span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-7">
                  <p className="font-medium text-navy">{description}</p>
                  <ul className="mt-4 flex-1 space-y-2.5">
                    {covers.map((c) => (
                      <li key={c} className="flex items-start gap-2 text-sm text-ink/75">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
                        {c}
                      </li>
                    ))}
                  </ul>
                  <PillLink to={to} variant="outline" className="mt-7 w-fit px-5 py-2">
                    View this service <ArrowRight className="h-4 w-4" />
                  </PillLink>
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
/* PAGE                                                                */
/* ------------------------------------------------------------------ */
export default function AboutUs() {
  return (
    <div className="overflow-x-hidden bg-white">
      <SplitHero
        breadcrumb={[{ label: "Home", to: "/" }, { label: "About Us" }]}
        eyebrow="Who we are"
        title={
          <>
            Kenya’s civil works contractor <span className="text-steel">since 1997</span>
          </>
        }
        intro="Roads, water and sewerage systems and public buildings, delivered for national authorities, counties and ministries by a permanent team with its own plant."
        image="/media/Road2.webp"
        imageAlt="A road built by Gragab Agencies"
        fact={{ value: "25+ years", label: "of continuous operation" }}
      >
        <ul className="mt-8 flex flex-wrap gap-2.5">
          {facts.map(({ icon: Icon, label }) => (
            <li key={label} className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm text-navy shadow-sm ring-1 ring-slate-200">
              <Icon className="h-4 w-4 text-steel" />
              {label}
            </li>
          ))}
        </ul>
      </SplitHero>

      <Story />
      <VisionMission />

      <section className="bg-white py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="What we stand for" title="Our core values" />
          <OfferGrid items={coreValues} />
        </div>
      </section>

      <section className="bg-gradient-to-b from-white to-mist pb-24 sm:pb-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader center eyebrow="Our strengths" title="Why Gragab Agencies" />
          <CurvedCards items={reasons} />
        </div>
      </section>

      <NcaCompliance />
      <CtaBand title="Let’s build something that lasts" />
    </div>
  );
}
