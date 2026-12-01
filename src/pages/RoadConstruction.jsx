import {
  Construction,
  CalendarCheck,
  Route,
  Wrench,
  Layers,
  Waves,
  TrafficCone,
  Landmark,
  Mountain,
  Award,
  Factory,
  Truck,
  ShieldCheck,
} from "lucide-react";
import ServicePage from "../components/ServicePage";

/* ROAD CONSTRUCTION & MAINTENANCE: content from the company profile */

const data = {
  key: "roads",
  hero: {
    icon: Construction,
    eyebrow: "NCA 1 Road Works Contractor",
    title: "Road Construction & Maintenance",
    intro:
      "From new bitumen roads and dual carriageways to performance-based maintenance, we build and keep Kenya’s roads in service, backed by our own asphalt plants.",
    image: "/media/Road1.webp",
    imageAlt: "A newly surfaced road built by Gragab Agencies",
    fact: { value: "92%", label: "of our portfolio by value" },
  },
  overview: {
    title: "The roads Kenya drives on, built and kept in service",
    text: "Road works make up over 92% of our project portfolio by value. We deliver the full spectrum of road infrastructure, from construction and upgrading to performance-based maintenance, for KeNHA, KURA, KeRRA, county governments and national ministries, supported by our own asphalt mixing plants and a full fleet of road plant.",
    tags: ["NCA 1 · Reg. No. 3026/R/0314", "92% of our portfolio by value", "KeNHA · KURA · KeRRA"],
  },
  offer: {
    title: "Our road works services",
    intro: "Every service is delivered in-house, with our own plant and equipment, to the specifications our clients set.",
    items: [
      { icon: Route, title: "Bitumen Road Construction", text: "New roads and upgrades to bitumen standard, in surface dressing or asphalt concrete." },
      { icon: Wrench, title: "Performance-Based Maintenance", text: "Maintenance contracts that keep national and county roads in service year after year." },
      { icon: CalendarCheck, title: "Periodic & Routine Maintenance", text: "Planned upkeep of classified and urban roads that extends their working life." },
      { icon: Layers, title: "Pavement Rehabilitation", text: "Overlays and structural repairs that bring worn pavements back to life." },
      { icon: Waves, title: "Drainage & Culverts", text: "Storm water drainage, culverts and roadside structures that protect the road." },
      { icon: TrafficCone, title: "Road Marking & Safety", text: "Road marking, signage and safety furniture for safer journeys." },
      { icon: Landmark, title: "Bridges", text: "Design, construction and rehabilitation of bridges." },
      { icon: Mountain, title: "Earthworks & Gravelling", text: "Earthworks, grading and gravelling that lay a solid foundation." },
    ],
  },
  projects: {
    title: "Selected road projects",
    intro: "Contracts we have delivered, and are delivering, for Kenya’s national road authorities.",
    items: [
      { title: "Reconstruction of Mamboleo–Miwani–Chemelil–Muhoroni–Kipsitet Road to Bitumen Standard (Lot 2)", client: "KeNHA", value: "1,985,886,753", awarded: "Mar 2021", ongoing: true },
      { title: "Dualling of Meru Town Roads (B66/A9) Phase 1", client: "KeNHA", value: "1,898,392,608", awarded: "Jun 2022", ongoing: true },
      { title: "Upgrading to Bitumen Standards: Kapcherop–Makutano–Kapyego–Chesoi Roads, Elgeyo Marakwet County", client: "KeRRA", value: "589,166,030", awarded: "Apr 2022", ongoing: true },
      { title: "Performance Based Contract: Maintenance of Outering Rd/Kangundo–Kamulu (B63)", client: "KeNHA", value: "583,333,952", awarded: "Mar 2022", ongoing: true },
      { title: "Performance Based Contract: Maintenance of Mai Mahiu–Duka Moja (B7) Road", client: "KeNHA", value: "982,688,955", awarded: "Feb 2019", ongoing: false },
      { title: "Upgrading to Bitumen Standards: Othaya Town Roads", client: "KURA", value: "454,137,100", awarded: "Jun 2020", ongoing: false },
    ],
  },
  reasons: {
    title: "Why choose us for roads",
    items: [
      { icon: Award, title: "NCA 1 Road Works", text: "The highest road works category, so we can bid for and deliver road contracts of any value." },
      { icon: Factory, title: "In-house Asphalt", text: "Our two asphalt mixing plants (120 t/hr and 60 t/hr) remove supply chain delays." },
      { icon: Truck, title: "Own Plant & Equipment", text: "Graders, rollers, bitumen distributors, tippers and more, ready to mobilise with no hired plant." },
      { icon: ShieldCheck, title: "Trusted by Road Authorities", text: "Over 25 completed road contracts for KeNHA, KURA and KeRRA." },
    ],
  },
  cta: {
    title: "Planning a road project?",
    text: "Tell us about the road, its length and the standard you need, and our team will get back to you promptly.",
  },
};

export default function RoadConstruction() {
  return <ServicePage data={data} />;
}
