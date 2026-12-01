import {
  HardHat,
  School,
  Home,
  Factory,
  Layers,
  Wrench,
  Award,
  Truck,
  ShieldCheck,
} from "lucide-react";
import ServicePage from "../components/ServicePage";

/* BUILDING & CIVIL STRUCTURES: content from the company profile */

const data = {
  key: "building",
  hero: {
    icon: HardHat,
    eyebrow: "NCA 2 Building Works Contractor",
    title: "Building & Civil Structures",
    intro:
      "Training centres, hostels, classrooms, police housing and reinforced concrete structures for government ministries and public institutions.",
    image: "/media/kttc1.webp",
    imageAlt: "Institutional building constructed by Gragab Agencies",
    fact: { value: "NCA 2", label: "Building Works · Reg. No. 3026/B/1014" },
  },
  overview: {
    title: "Institutional and residential buildings, built to last",
    text: "We construct and rehabilitate a broad range of building types for government ministries, public institutions and corporate clients. Our own concrete batching plant and in-house plant let us control quality and programme from foundations to finishes.",
    tags: ["NCA 2 · Reg. No. 3026/B/1014", "Institutional & residential", "Own concrete batching plant"],
  },
  offer: {
    title: "Our building & civil works services",
    intro: "Construction for institutional developments, staff housing and structural engineering works.",
    items: [
      { icon: School, title: "Institutional Buildings", text: "Hospitals, schools, training centres and administrative blocks." },
      { icon: Home, title: "Housing & Hostels", text: "Staff housing, police flats, residential blocks and student hostels." },
      { icon: Factory, title: "Industrial & Commercial", text: "Industrial facilities, warehouses and commercial structures built to specification." },
      { icon: Layers, title: "Reinforced Concrete Structures", text: "Bridges, culverts, retaining walls and ground water reservoirs." },
      { icon: Wrench, title: "Refurbishment & Rehabilitation", text: "Structural upgrades, remodelling and refurbishment of existing facilities." },
    ],
  },
  projects: {
    title: "Selected building projects",
    intro: "Institutional and government projects delivered across Kenya.",
    items: [
      { title: "Construction of Institutional Management Training Centre, Kenya Technical Teachers College (KTTC)", client: "KTTC", value: "231,760,100", awarded: "Dec 2012", ongoing: false },
      { title: "Erection & Completion of Boys Hostel, Kenya Institute of Mass Communication", client: "Ministry of Information & Communications", value: "119,945,800", awarded: "Jan 2011", ongoing: false },
      { title: "Construction of Classrooms & Workshop, NYS Engineering Institute", client: "Ministry of Youth Affairs", value: "88,794,355", awarded: "May 2011", ongoing: false },
      { title: "Construction of 112 No. Type E Flats, Karatina Police Station", client: "Office of the President", value: "79,726,519", awarded: "Apr 2012", ongoing: false },
      { title: "Construction of Four-Storey Twin Block, 16 No. Type E Flats, GSU Chepchoina", client: "Office of the President", value: "72,120,555", awarded: "May 2012", ongoing: false },
      { title: "Construction of Highland Type E District HQ, Starehe", client: "Ministry of Public Works", value: "29,983,891", awarded: "Feb 2011", ongoing: false },
    ],
  },
  reasons: {
    title: "Why choose us for building works",
    items: [
      { icon: Award, title: "NCA 2 Building Works", text: "Registered under NCA 2 for Building Works (Reg. No. 3026/B/1014) for institutional and civil structures." },
      { icon: Factory, title: "Own Batching Plant", text: "An in-house concrete batching plant for consistent quality and no supply dependency." },
      { icon: Truck, title: "Haulage & Equipment Fleet", text: "18-tonne tippers, excavators and support plant for reliable material delivery." },
      { icon: ShieldCheck, title: "Public Sector Partner", text: "Police housing, training institutions and public works delivered for government clients." },
    ],
  },
  cta: {
    title: "Planning a building project?",
    text: "Tell us about your institutional, housing or civil structure project and our team will get back to you promptly.",
  },
};

export default function BuildingStructures() {
  return <ServicePage data={data} />;
}
