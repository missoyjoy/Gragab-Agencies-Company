import {
  Droplets,
  Pipette,
  Waves,
  CloudRain,
  Container,
  FlaskConical,
  Wrench,
  Compass,
  Award,
  Truck,
  Users,
  ShieldCheck,
} from "lucide-react";
import ServicePage from "../components/ServicePage";

/*
  WATER & SEWERAGE WORKS: content from the company profile.
  The hero photo is a free Pexels stock image (see public/media/CREDITS.md).
  Replace it with a photo from a Gragab water project when one is available.
*/

const data = {
  key: "water",
  hero: {
    icon: Droplets,
    eyebrow: "NCA 2 Water Works Contractor",
    title: "Water Supply & Sewerage Works",
    intro:
      "Water supply pipelines, sewer lines, storm water drainage, tanks and treatment works for counties, hospitals and national institutions.",
    image: "/media/water-trench.webp",
    imageAlt: "A water pipeline being laid in a trench",
    fact: { value: "NCA 2", label: "Water Works · Reg. No. 3026/W/1014" },
  },
  overview: {
    title: "Water infrastructure and sanitation that communities rely on",
    text: "Our water and sanitation team has broad experience in the construction and rehabilitation of supply pipelines, storm water systems, treatment facilities and internal sanitation works across Kenya, for county governments and public institutions.",
    tags: ["NCA 2 · Reg. No. 3026/W/1014", "Water & sanitation projects", "Own excavation fleet"],
  },
  offer: {
    title: "Our water & sanitation services",
    intro: "Delivered in-house to regulatory standards and the specifications our clients set.",
    items: [
      { icon: Pipette, title: "Water Supply Systems", text: "Gravity and pumped water supply systems, including pipeline laying and jointing in urban and rural areas." },
      { icon: Waves, title: "Sewerage Infrastructure", text: "Construction, rehabilitation and upgrading of municipal and institutional sewer lines." },
      { icon: CloudRain, title: "Storm Water Drainage", text: "Storm water drainage facilities, culverts and roadside run-off management." },
      { icon: Container, title: "Tanks, Reservoirs & Towers", text: "Water storage tanks, ground reservoirs and elevated steel or concrete towers." },
      { icon: FlaskConical, title: "Water & Wastewater Treatment", text: "Water treatment works and wastewater treatment plants for communities and institutions." },
      { icon: Wrench, title: "Plumbing & Sanitary Works", text: "Plumbing, sanitary installations and utility system repairs for institutional buildings." },
      { icon: Compass, title: "Boreholes", text: "Borehole siting, drilling supervision, casing and pump installation." },
    ],
  },
  projects: {
    title: "Selected water & sewerage projects",
    intro: "Projects completed for county governments and public institutions.",
    items: [
      { title: "Construction of Storm Water Drainage Facilities (Kapsuser, Kapsoit, Nyangacho & Majengo)", client: "Kericho County", value: "97,700,768", awarded: "May 2021", ongoing: false },
      { title: "Rehabilitation & Upgrading of Sewer Line (NHU / NYS HQ Ruaka)", client: "National Youth Service", value: "41,308,509", awarded: "Feb 2020", ongoing: false },
      { title: "Internal Upgrading of Sewer Lines & Sanitary Facilities", client: "Moi Teaching & Referral Hospital", value: "48,000,000", awarded: "Aug 2009", ongoing: false },
    ],
  },
  reasons: {
    title: "Why choose us for water works",
    items: [
      { icon: Award, title: "NCA 2 Water Works", text: "Registered under NCA 2 for Water Works (Reg. No. 3026/W/1014) for utility infrastructure across Kenya." },
      { icon: Truck, title: "Own Excavation Plant", text: "Backhoes (TLBs) and excavators of our own for pipeline trenching and deep sewer work." },
      { icon: Users, title: "Multi-Disciplinary Team", text: "Hydrologists, materials engineers and civil technicians ready to mobilise on contract award." },
      { icon: ShieldCheck, title: "Proven Institutional Partner", text: "Water and sanitation works delivered for NYS, a national referral hospital and county governments." },
    ],
  },
  cta: {
    title: "Need a water or sewerage partner?",
    text: "Tell us about your water supply, sewer or drainage project and our team will get back to you promptly.",
  },
};

export default function WaterSewerage() {
  return <ServicePage data={data} />;
}
