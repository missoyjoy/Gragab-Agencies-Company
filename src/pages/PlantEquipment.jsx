import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Truck,
  Wrench,
  ShieldCheck,
  Zap,
  ArrowRight,
  PhoneCall,
  CheckCircle2,
  Layers,
  MapPin,
  Factory,
  Shovel,
  Container,
  Droplet,
  Car,
  PaintRoller,
} from "lucide-react";
import { PillLink, PillAnchor, Reveal } from "../components/ui";
import { SplitHero, SectionHeader, OfferGrid, CtaBand } from "../components/sections";

/* PLANT, EQUIPMENT & MACHINERY: fleet list from the company profile */

const HIRE_LINK = "/contact?type=quote#enquiry-form";

const categories = [
  { id: "all", name: "All" },
  { id: "asphalt", name: "Asphalt & paving" },
  { id: "earthworks", name: "Earthworks" },
  { id: "compaction", name: "Compaction & concrete" },
  { id: "haulage", name: "Haulage & support" },
];

const fleet = [
  { category: "asphalt", qty: 2, name: "Asphalt Mixing Plants (120 t/hr + 60 t/hr)", specs: "High-capacity production for bitumen road works", use: "In-house asphalt production", hire: false, icon: Factory },
  { category: "asphalt", qty: 2, name: "Bitumen Distributors", specs: "Spray bar systems for tack coat and surface dressing", use: "Surface dressing and bitumen spray works", hire: true, icon: Droplet },
  { category: "asphalt", qty: 1, name: "Chipping Spreader", specs: "Even aggregate spreading for chip sealing", use: "Surface dressing chip application", hire: true, icon: Layers },
  { category: "asphalt", qty: 1, name: "Road Marking Machine", specs: "Thermoplastic and cold-paint line application", use: "Road marking and safety works", hire: true, icon: PaintRoller },
  { category: "earthworks", qty: 1, name: "Motor Grader", specs: "Blade control for road formation and sub-grade grading", use: "Road formation and maintenance", hire: true, icon: Truck },
  { category: "earthworks", qty: 3, name: "Hydraulic Excavators", specs: "Bulk earthworks and deep excavation", use: "Earthworks, drainage and foundations", hire: true, icon: Shovel },
  { category: "earthworks", qty: 1, name: "D6 Dozer", specs: "Crawler tractor for site clearing and bulk earthmoving", use: "Bulk earthworks and road clearing", hire: true, icon: Truck },
  { category: "earthworks", qty: 2, name: "Backhoes (TLBs)", specs: "Loader-backhoe for pipe laying and trenching", use: "Trenching, sewerage and water pipe laying", hire: true, icon: Shovel },
  { category: "compaction", qty: 1, name: "Concrete Batching Plant", specs: "Controlled batching for structural and building concrete", use: "Building works and concrete structures", hire: false, icon: Factory },
  { category: "compaction", qty: 1, name: "Steel Roller", specs: "Vibratory compaction for sub-base and base layers", use: "Compaction of road pavement layers", hire: true, icon: Truck },
  { category: "compaction", qty: 1, name: "Pneumatic Tyre Roller (PTR)", specs: "Kneading compaction for asphalt surface finish", use: "Asphalt surface compaction", hire: true, icon: Truck },
  { category: "haulage", qty: 15, name: "18-Tonne Tipper Trucks", specs: "Tippers for stone, aggregate and muck hauling", use: "Materials haulage for roads, buildings and water", hire: true, icon: Container },
  { category: "haulage", qty: 1, name: "Water Bowser", specs: "Tanker for compaction moisture and dust control", use: "Dust suppression and compaction moisture", hire: true, icon: Droplet },
  { category: "haulage", qty: 14, name: "Support & Supervision Vehicles", specs: "4x4 Land Cruisers, double cabs and 3-tonne Canters", use: "Site supervision and logistics", hire: false, icon: Car },
];

const totalUnits = fleet.reduce((sum, f) => sum + f.qty, 0);

const valueProps = [
  { icon: ShieldCheck, title: "Our Own Fleet", text: "No reliance on hired plant, so there are no supply bottlenecks and crews mobilise quickly." },
  { icon: Wrench, title: "Two Asphalt Plants", text: "120 t/hr and 60 t/hr mixing plants keep bitumen supply steady on high-volume road projects." },
  { icon: Zap, title: "Plant Hire", text: "Tippers, excavators, rollers and more are available for hire, with qualified operators." },
  { icon: MapPin, title: "Central Yard", text: "Stationed at our own yard on Old Mombasa Road, opposite JKIA, close to major transport corridors." },
];

// Photos of Gragab's own machinery (captions describe what each photo shows)
const gallery = [
  { src: "/media/Equipment2.webp", alt: "Gragab Agencies Hitachi excavator on site", title: "Bulk earthworks", tag: "Excavator", span: "md:col-span-2 md:row-span-2" },
  { src: "/media/Equipment4.webp", alt: "Motor grader at the Gragab Agencies yard", title: "Road formation", tag: "Motor grader", span: "" },
  { src: "/media/sprayer.webp", alt: "Bitumen distributor spraying a road surface", title: "Surface dressing", tag: "Bitumen distributor", span: "md:row-span-2" },
  { src: "/media/Equipment3.webp", alt: "Excavator working beside a trench", title: "Excavation & trenching", tag: "Excavator", span: "" },
  { src: "/media/Equipment.webp", alt: "Wheel loader on a murram site", title: "Loading & earthmoving", tag: "Wheel loader", span: "md:col-span-2" },
];

/* ------------------------------------------------------------------ */
/* FLEET INVENTORY                                                     */
/* ------------------------------------------------------------------ */
const segBtn = (on) =>
  `whitespace-nowrap rounded-full px-4 py-2 text-sm transition-all duration-200 ${
    on ? "bg-navy text-white shadow-sm" : "text-ink/70 hover:bg-white hover:text-navy"
  }`;

function FleetInventory() {
  const [active, setActive] = useState("all");
  const list = active === "all" ? fleet : fleet.filter((f) => f.category === active);
  const count = (id) => (id === "all" ? fleet.length : fleet.filter((f) => f.category === id).length);

  return (
    <section className="bg-mist py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Fleet inventory"
          title="What’s in our yard"
          intro="Filter by category to see our owned plant, and which machines are available for hire."
        />

        <div className="mt-10 flex gap-1 overflow-x-auto rounded-full bg-white/70 p-1.5 ring-1 ring-slate-200/70 sm:w-fit" role="group" aria-label="Equipment category">
          {categories.map(({ id, name }) => (
            <button key={id} type="button" onClick={() => setActive(id)} aria-pressed={active === id} className={segBtn(active === id)}>
              {name} <span className="opacity-60">{count(id)}</span>
            </button>
          ))}
        </div>

        <ul className="mt-6 overflow-hidden rounded-3xl bg-white shadow-[0_14px_40px_rgba(27,42,92,0.08)] ring-1 ring-slate-100">
          {list.map(({ qty, name, specs, use, hire, icon: Icon }) => (
            <li
              key={name}
              className="grid grid-cols-[3.5rem_1fr] items-center gap-x-4 gap-y-3 border-b border-slate-100 px-5 py-5 last:border-b-0 sm:grid-cols-[4.5rem_auto_1fr_auto] sm:gap-x-6 sm:px-7"
            >
              <span className="font-heading text-3xl font-medium tabular-nums text-navy sm:text-4xl">
                {qty}
                <span className="ml-0.5 text-base text-ink/40">×</span>
              </span>
              <span className="hidden h-11 w-11 items-center justify-center rounded-2xl bg-mist text-steel sm:flex">
                <Icon className="h-5 w-5" strokeWidth={1.7} />
              </span>
              <div className="min-w-0">
                <h3 className="text-base font-medium leading-snug text-ink">{name}</h3>
                <p className="mt-1 text-sm text-ink/60">{specs}</p>
                <p className="mt-1 text-xs text-steel">{use}</p>
              </div>
              <div className="col-span-2 flex items-center gap-3 sm:col-span-1 sm:flex-col sm:items-end sm:gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${
                    hire ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200" : "bg-mist text-ink/60"
                  }`}
                >
                  {hire && <CheckCircle2 className="h-3.5 w-3.5" />}
                  {hire ? "Available for hire" : "In-house use"}
                </span>
                {hire && (
                  <Link to={HIRE_LINK} viewTransition className="inline-flex items-center gap-1 text-sm text-steel hover:text-navy">
                    Enquire <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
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
/* MACHINERY AT WORK (bento gallery)                                   */
/* ------------------------------------------------------------------ */
function Gallery() {
  return (
    <section className="bg-white py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="On site" title="Our machinery at work" />
        <div className="mt-12 grid auto-rows-[240px] gap-4 md:grid-cols-4">
          {gallery.map(({ src, alt, title, tag, span }, i) => (
            <Reveal key={src} delay={i * 80} className={span}>
              <figure className="group relative h-full overflow-hidden rounded-3xl bg-navy">
                <img src={src} alt={alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-deep/85 via-transparent to-transparent" />
                <figcaption className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <span className="rounded-full border border-white/25 bg-white/10 px-2.5 py-0.5 text-[11px] backdrop-blur-md">{tag}</span>
                  <p className="mt-2 text-lg font-medium">{title}</p>
                </figcaption>
              </figure>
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
export default function PlantEquipment() {
  return (
    <div className="overflow-x-hidden bg-white">
      <SplitHero
        breadcrumb={[{ label: "Home", to: "/" }, { label: "Plant & Equipment" }]}
        eyebrow="Owned fleet & machinery hire"
        eyebrowIcon={Truck}
        title="Plant, equipment & machinery fleet"
        intro="We own and operate a full fleet of construction plant from our yard on Old Mombasa Road, for our own projects and for hire."
        image="/media/Equipment2.webp"
        imageAlt="A Gragab Agencies excavator on site"
        fact={{ value: `${totalUnits} units`, label: "owned and operated" }}
        actions={
          <>
            <PillLink to={HIRE_LINK} className="px-7 py-3">
              Enquire for hire <ArrowRight className="h-4 w-4" />
            </PillLink>
            <PillAnchor href="tel:+254717592811" variant="outline" className="px-7 py-3">
              <PhoneCall className="h-4 w-4" /> +254 717 592 811
            </PillAnchor>
          </>
        }
      />

      <section className="bg-white py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="Fleet advantage" title="Production and plant hire under one roof" />
          <OfferGrid items={valueProps} />
        </div>
      </section>

      <FleetInventory />
      <Gallery />

      <CtaBand
        title="Need heavy machinery for your project?"
        text="Hire tippers, rollers, excavators and graders from our yard on Old Mombasa Road, with experienced operators."
        image="/media/Equipment3.webp"
      />
    </div>
  );
}
