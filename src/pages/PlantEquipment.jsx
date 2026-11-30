import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  Truck,
  Wrench,
  ShieldCheck,
  Zap,
  ArrowRight,
  PhoneCall,
  CalendarCheck,
  CheckCircle2,
  Layers,
  Filter,
  Camera,
} from "lucide-react";

/*
  ------------------------------------------------------------------
  COLORS (From Gragab Profile & Brand Guidelines)
  ------------------------------------------------------------------
  Primary Navy   : #1B2A5C (Text headers, dark backgrounds, high contrast)
  Steel Blue     : #1A5FA0 (Brand secondary, primary action buttons, borders)
  Cyan Accent    : #27B5E8 (Glows, active indicators, highlights)
  Bright Blue    : #1D6FD0 (Gradient stops, emphasis icons, values)
  Off-White      : #F5F7FB (Card fills, background section overlays)
  Soft Blue Tint : #EEF3FA / #E4EDF8 (Subtle card backgrounds, badges)
  ------------------------------------------------------------------
*/

// Hero image asset path
const HERO_IMAGE = "/Equipment2.jpeg";

// 5 Machinery at work image paths (Replace with your actual public image filenames)
const machineryImages = [
  {
    src: "/Equipment.jpeg",
    alt: "Asphalt Mixing Plant in Operation",
    title: "Asphalt Production",
    subtitle: "In-House Plant",
  },
  {
    src: "/Equipment2.jpeg",
    alt: "Motor Grader Clearing Road Bed",
    title: "Road Formation",
    subtitle: "Grading & Levelling",
  },
  {
    src: "/Equipment3.jpeg",
    alt: "Hydraulic Excavator Drainage Trenching",
    title: "Deep Excavation",
    subtitle: "Drainage & Trenching",
  },
  {
    src: "/Equipment4.jpeg",
    alt: "Vibratory Roller Pavement Compaction",
    title: "Layer Compaction",
    subtitle: "Pavement Rolling",
  },
  {
    src: "/Truck.jpeg",
    alt: "18-Tonne Tipper Materials Haulage",
    title: "Materials Haulage",
    subtitle: "18-Tonne Tippers",
  },
];

/* ------------------------------------------------------------------ */
/* DATA (Extracted directly from Gragab Profile - Plant & Equipment)   */
/* ------------------------------------------------------------------ */

const equipmentCategories = [
  { id: "all", name: "All Machinery" },
  { id: "asphalt", name: "Asphalt & Paving" },
  { id: "earthworks", name: "Earthworks & Grading" },
  { id: "compaction", name: "Compaction & Concrete" },
  { id: "haulage", name: "Haulage & Support" },
];

const fleetData = [
  {
    category: "asphalt",
    qty: 2,
    name: "Asphalt Mixing Plants (120 t/hr + 60 t/hr)",
    specs: "High-capacity continuous production for bitumen road works",
    relevance: "Bitumen road works in-house asphalt production",
    hireStatus: "In-House & Supply",
    icon: Wrench,
  },
  {
    category: "asphalt",
    qty: 2,
    name: "Bitumen Distributors",
    specs: "Precision spray bar systems for tack coat & surface dressing",
    relevance: "Surface dressing and bitumen spray works",
    hireStatus: "Available for Hire",
    icon: Zap,
  },
  {
    category: "asphalt",
    qty: 1,
    name: "Chipping Spreader",
    specs: "Uniform aggregate spreading for chip sealing",
    relevance: "Surface dressing chip application",
    hireStatus: "Available for Hire",
    icon: Layers,
  },
  {
    category: "asphalt",
    qty: 1,
    name: "Road Marking Machine",
    specs: "Thermoplastic and cold-paint line application",
    relevance: "Road marking and safety furniture installation",
    hireStatus: "Available for Hire",
    icon: CheckCircle2,
  },
  {
    category: "earthworks",
    qty: 1,
    name: "Motor Grader",
    specs: "Precision blade control for road formation & sub-grade grading",
    relevance: "Road formation and maintenance",
    hireStatus: "Available for Hire",
    icon: Truck,
  },
  {
    category: "earthworks",
    qty: 3,
    name: "Heavy Hydraulic Excavators",
    specs: "High-breakout force for bulk earthworks & deep excavation",
    relevance: "Earthworks, drainage, and foundations",
    hireStatus: "Available for Hire",
    icon: Truck,
  },
  {
    category: "earthworks",
    qty: 1,
    name: "Dozer D6",
    specs: "Heavy-duty crawler tractor for site clearing & bulk earthmoving",
    relevance: "Bulk earthworks and road clearing",
    hireStatus: "Available for Hire",
    icon: Truck,
  },
  {
    category: "earthworks",
    qty: 2,
    name: "Backhoes (TLBs)",
    specs: "Dual-purpose loader-backhoe for pipe laying & trenching",
    relevance: "Trenching, sewerage, and water pipe laying",
    hireStatus: "Available for Hire",
    icon: Truck,
  },
  {
    category: "compaction",
    qty: 1,
    name: "Concrete Batching Plant",
    specs: "Controlled automated batching for structural & building concrete",
    relevance: "Building works and concrete structures",
    hireStatus: "In-House Operational",
    icon: Wrench,
  },
  {
    category: "compaction",
    qty: 1,
    name: "Heavy Steel Roller",
    specs: "Vibratory compaction for sub-base & base course layers",
    relevance: "Compaction of road pavement layers",
    hireStatus: "Available for Hire",
    icon: Truck,
  },
  {
    category: "compaction",
    qty: 1,
    name: "Pneumatic Tyre Roller (PTR)",
    specs: "Kneading compaction action for asphalt surface finish",
    relevance: "Asphalt surface compaction",
    hireStatus: "Available for Hire",
    icon: Truck,
  },
  {
    category: "haulage",
    qty: 15,
    name: "18-Tonne Tipper Trucks",
    specs: "Heavy payload tippers for bulk stone, aggregate & muck hauling",
    relevance: "Materials haulage - roads, buildings, and water",
    hireStatus: "Available for Hire",
    icon: Truck,
  },
  {
    category: "haulage",
    qty: 1,
    name: "Water Bowser",
    specs: "High-capacity tank for compaction moisture & dust control",
    relevance: "Dust suppression & compaction moisture control",
    hireStatus: "Available for Hire",
    icon: Truck,
  },
  {
    category: "haulage",
    qty: 14,
    name: "Support & Supervision Fleet",
    specs: "4x4 Landcruisers, double cabs & 3-tonne Canter logistics units",
    relevance: "Site supervision, logistics, and rapid project management",
    hireStatus: "In-House Operational",
    icon: Truck,
  },
];

const valueProps = [
  {
    icon: ShieldCheck,
    title: "100% In-House Fleet",
    text: "Zero reliance on hired plant guarantees no supply chain bottlenecks, rapid mobilization, and strict delivery timelines across all sites.",
  },
  {
    icon: Wrench,
    title: "Dual Asphalt Production",
    text: "Our twin asphalt mixing plants (120 t/hr + 60 t/hr) situated on Old Mombasa Road ensure continuous bitumen supply for high-volume road projects.",
  },
  {
    icon: Zap,
    title: "Commercial Plant Hire",
    text: "We lease out our premium heavy machinery—from tippers to excavators and rollers—with qualified operators for third-party civil contracts.",
  },
  {
    icon: CheckCircle2,
    title: "Centralized Logistics Hub",
    text: "Strategically stationed at our owned yard along Old Mombasa Road, opposite JKIA, allowing fast deployment along major transit corridors.",
  },
];

/* ------------------------------------------------------------------ */
/* HELPERS & ANIMATIONS                                                */
/* ------------------------------------------------------------------ */

function useInView(threshold = 0.15) {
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

function Reveal({
  children,
  from = "up",
  far = false,
  delay = 0,
  duration = 1000,
  className = "",
}) {
  const [ref, inView] = useInView(0.15);
  const hidden =
    from === "right"
      ? far
        ? "translate-x-72 opacity-0"
        : "translate-x-28 opacity-0"
      : "translate-y-8 opacity-0";

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${delay}ms`,
        transitionDuration: `${duration}ms`,
      }}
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
      <h2 className="mt-2 text-3xl font-extrabold text-[#1B2A5C] sm:text-4xl">
        {title}
      </h2>
      <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-[#27B5E8]" />
      {intro && (
        <p className="mx-auto mt-5 max-w-3xl text-slate-600 sm:text-base">
          {intro}
        </p>
      )}
    </Reveal>
  );
}

/* ------------------------------------------------------------------ */
/* 1. HERO SECTION                                                     */
/* ------------------------------------------------------------------ */
function Hero() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => setLoaded(true), []);

  return (
    <section className="relative h-[60vh] max-h-[640px] min-h-[380px] overflow-hidden bg-gradient-to-br from-[#1B2A5C] to-[#1A5FA0]">
      <img
        src={HERO_IMAGE}
        alt="Gragab Agencies Equipment Fleet"
        onError={(e) => (e.currentTarget.style.display = "none")}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0d1636]/90 via-[#0d1636]/45 to-[#0d1636]/25" />

      <div className="relative z-10 flex h-full flex-col justify-between px-6 py-8 lg:px-16 xl:px-24">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="text-sm font-medium text-white/80">
          <Link to="/" className="transition hover:text-white hover:underline">
            Home
          </Link>
          <span className="mx-2 text-white/50">/</span>
          <span className="text-[#27B5E8]">Plant & Equipment Fleet</span>
        </nav>

        {/* Hero Title & Badge */}
        <div
          className={`pb-4 transition-all duration-1000 ${
            loaded ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#27B5E8]/70 bg-[#27B5E8]/15 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#27B5E8] backdrop-blur-md shadow-sm">
            <Truck className="h-4 w-4 text-[#27B5E8]" /> Owned Fleet & Commercial Machinery Hire
          </span>
          <h1 className="mt-4 max-w-4xl text-3xl font-extrabold leading-tight text-white drop-shadow-md sm:text-5xl">
            Plant, Equipment & Machinery Fleet
          </h1>
          <div className="mt-4 h-1 w-16 rounded-full bg-[#27B5E8]" />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 2. VALUE PROPOSITIONS                                               */
/* ------------------------------------------------------------------ */
function ValueProps() {
  return (
    <section className="w-full bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-[1300px] px-4 sm:px-6">
        <SectionHeading
          eyebrow="Fleet Advantage"
          title="In-House Production & Machinery Lease Solutions"
          intro="Gragab Agencies owns and operates a complete fleet of heavy construction machinery stationed along Old Mombasa Road, providing total operational independence and client hire availability."
        />

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {valueProps.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 100} className="h-full">
              <div className="group h-full rounded-2xl bg-[#F5F7FB] p-6 ring-1 ring-slate-200 transition-all duration-300 hover:-translate-y-2 hover:bg-white hover:ring-[#27B5E8]/60 hover:shadow-[0_20px_45px_rgba(26,95,160,0.2)]">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#1D6FD0] to-[#27B5E8] shadow-md transition-shadow duration-300 group-hover:shadow-[0_0_20px_rgba(39,181,232,0.7)]">
                  <Icon className="h-6 w-6 text-white" />
                </span>
                <h3 className="mt-4 text-base font-bold text-[#1B2A5C]">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">
                  {text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 3. FLEET CATALOG & HIRE GRID                                        */
/* ------------------------------------------------------------------ */
function EquipmentCatalog() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredFleet =
    activeCategory === "all"
      ? fleetData
      : fleetData.filter((item) => item.category === activeCategory);

  return (
    <section className="w-full bg-gradient-to-br from-[#EEF3FA] via-[#F5F7FB] to-[#E4EDF8] py-12 sm:py-16">
      <div className="mx-auto max-w-[1300px] px-4 sm:px-6">
        <SectionHeading
          eyebrow="Inventory Directory"
          title="Explore Our Machinery & Plant Inventory"
          intro="Filter by category to view our owned plant specs or to check machinery availability for equipment lease."
        />

        {/* Category Filter Tabs */}
        <div className="mt-8 flex flex-wrap justify-center gap-2 sm:gap-3">
          {equipmentCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold transition-all duration-300 sm:text-sm ${
                activeCategory === cat.id
                  ? "bg-[#1A5FA0] text-white shadow-md shadow-[#1A5FA0]/30 ring-2 ring-[#27B5E8]"
                  : "bg-white text-[#1B2A5C] ring-1 ring-slate-300 hover:bg-[#EEF3FA] hover:text-[#1A5FA0]"
              }`}
            >
              <Filter className="h-3.5 w-3.5" />
              {cat.name}
            </button>
          ))}
        </div>

        {/* Fleet Grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredFleet.map((item, i) => {
            const Icon = item.icon;
            const isHireable = item.hireStatus === "Available for Hire";

            return (
              <Reveal key={item.name} delay={(i % 3) * 100} className="h-full">
                <div className="group flex h-full flex-col justify-between rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 transition-all duration-300 hover:-translate-y-2 hover:ring-[#27B5E8]/60 hover:shadow-[0_22px_55px_rgba(26,95,160,0.22)]">
                  <div>
                    {/* Header Badge & Qty */}
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1A5FA0]/10 px-3 py-1 text-xs font-extrabold text-[#1A5FA0]">
                        Qty: {item.qty} {item.qty > 1 ? "Units" : "Unit"}
                      </span>
                      <span
                        className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${
                          isHireable
                            ? "bg-emerald-100 text-emerald-700 ring-1 ring-emerald-300"
                            : "bg-[#27B5E8]/20 text-[#0a86b3]"
                        }`}
                      >
                        {item.hireStatus}
                      </span>
                    </div>

                    {/* Machine Title */}
                    <div className="mt-4 flex items-start gap-3">
                      <div className="rounded-lg bg-[#EEF3FA] p-2.5 text-[#1D6FD0] transition-colors duration-300 group-hover:bg-[#1A5FA0] group-hover:text-white">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="text-base font-bold leading-snug text-[#1B2A5C]">
                          {item.name}
                        </h3>
                        <p className="mt-1 text-xs font-semibold text-[#1A5FA0]">
                          {item.relevance}
                        </p>
                      </div>
                    </div>

                    {/* Specs Description */}
                    <p className="mt-4 text-sm leading-relaxed text-slate-500">
                      {item.specs}
                    </p>
                  </div>

                  {/* Hire CTA Button */}
                  <div className="mt-6 border-t border-slate-100 pt-4">
                    <Link
                      to="/contact"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#EEF3FA] py-2.5 text-xs font-bold text-[#1B2A5C] transition-all duration-300 hover:bg-[#1A5FA0] hover:text-white"
                    >
                      {isHireable ? "Inquire For Hire" : "Request Capacity Info"}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 4. MACHINERY AT WORK (5-COLUMN IMAGE GALLERY)                      */
/* ------------------------------------------------------------------ */
function MachineryAtWork() {
  return (
    <section className="w-full bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
        <SectionHeading
          eyebrow="On-Site Action"
          title="Our Machinery at Work"
          intro="Take a look at Gragab's plant and equipment in active operation across civil engineering and infrastructure project sites."
        />

        {/* 5-Column Grid */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {machineryImages.map((img, i) => (
            <Reveal key={img.title} delay={i * 100} className="h-full">
              <div className="group relative h-72 w-full overflow-hidden rounded-2xl bg-[#1B2A5C] shadow-md ring-1 ring-slate-200 transition-all duration-500 hover:-translate-y-2 hover:ring-[#27B5E8]/80 hover:shadow-[0_20px_45px_rgba(26,95,160,0.3)]">
                {/* Machinery Photo */}
                <img
                  src={img.src}
                  alt={img.alt}
                  onError={(e) => {
                    // Fallback visual container if image path is temporarily missing
                    e.currentTarget.style.display = "none";
                  }}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />

                {/* Fallback pattern box if local image fails to render */}
                <div className="absolute inset-0 -z-10 flex flex-col items-center justify-center bg-gradient-to-br from-[#1B2A5C] to-[#1A5FA0] p-4 text-center text-white">
                  <Camera className="h-8 w-8 text-[#27B5E8]" />
                  <span className="mt-2 text-xs font-bold">{img.title}</span>
                </div>

                {/* Glassy Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d1636]/90 via-[#0d1636]/30 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95" />

                {/* Text Overlay */}
                <div className="absolute inset-x-0 bottom-0 p-4 transition-transform duration-300 group-hover:-translate-y-1">
                  <span className="inline-block rounded-full bg-[#27B5E8]/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#27B5E8] backdrop-blur-md">
                    {img.subtitle}
                  </span>
                  <h3 className="mt-1 text-sm font-extrabold text-white">
                    {img.title}
                  </h3>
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
/* 5. CALL TO ACTION SECTION                                           */
/* ------------------------------------------------------------------ */
function CallToAction() {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-r from-[#E4EDF8] via-[#F5F7FB] to-[#E4EDF8] py-10 sm:py-14">
      <div className="pointer-events-none absolute -left-20 -top-20 h-60 w-60 rounded-full bg-[#27B5E8]/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-20 h-60 w-60 rounded-full bg-[#1D6FD0]/10 blur-3xl" />

      <Reveal className="relative flex flex-col items-center justify-center gap-6 px-4 text-center sm:px-6 lg:flex-row lg:justify-between lg:px-16 lg:text-left">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-extrabold text-[#1B2A5C] sm:text-3xl">
            Need Heavy Machinery for Your Project?
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Rent tippers, rollers, excavators, and graders directly from our Nairobi hub along Old Mombasa Road with experienced technical operators[cite: 1, 3, 4].
          </p>
        </div>

        <div className="flex flex-col items-center gap-3 sm:flex-row">
          <Link
            to="/contact"
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#1A5FA0] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#1B2A5C] hover:shadow-[0_0_24px_rgba(26,95,160,0.5)] sm:w-auto"
          >
            <PhoneCall className="h-4 w-4" /> Hire Equipment Now
          </Link>
          <Link
            to="/contact"
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#1A5FA0]/50 bg-white/60 px-7 py-3 text-sm font-semibold text-[#1B2A5C] backdrop-blur transition hover:bg-[#1A5FA0] hover:text-white hover:shadow-[0_0_24px_rgba(26,95,160,0.4)] sm:w-auto"
          >
            <CalendarCheck className="h-4 w-4" /> Request Project Quote
          </Link>
        </div>
      </Reveal>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* MAIN PAGE COMPONENT                                                 */
/* ------------------------------------------------------------------ */
export default function PlantEquipment() {
  return (
    <div className="overflow-x-hidden bg-white text-slate-800">
      <Hero />
      <ValueProps />
      <EquipmentCatalog />
      <MachineryAtWork />
      <CallToAction />
    </div>
  );
}