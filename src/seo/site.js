/*
  SEO SETTINGS: everything search engines and AI assistants are told about the
  company lives here. Facts come from the company profile. Keep the name, address and
  phone identical to the Google Business Profile and any directory listings.
*/

// The live website address, no slash at the end, e.g. "https://www.example.co.ke".
// While this is empty, the build leaves out sitemap.xml, canonical links and share
// images, because they all need the full address.
export const SITE_URL = "https://gragabagencies.co.ke";

export const BUSINESS = {
  name: "Gragab Agencies Company Limited",
  shortName: "Gragab Agencies",
  description:
    "Gragab Agencies Company Limited is a construction company in Nairobi, Kenya, incorporated in 1997. It is registered with the National Construction Authority as NCA 1 for road works, NCA 2 for water works and NCA 2 for building works.",
  phones: ["+254722742911", "+254714444205"],
  email: "gragab2006@yahoo.co.uk",
  street: "Old Mombasa Road, opposite JKIA, next to AfroDrip Ltd",
  city: "Nairobi",
  postalBox: "6954",
  postalCode: "00300",
  founded: "1997-12-02",
  founder: "Gabriel Gitau Muchuku",
  nca: [
    { name: "NCA 1 Road Works", id: "3026/R/0314" },
    { name: "NCA 2 Water Works", id: "3026/W/1014" },
    { name: "NCA 2 Building Works", id: "3026/B/1014" },
  ],
  // Paste the full links of real profiles here (Google Business Profile, Facebook,
  // LinkedIn...). They help search engines confirm who the company is.
  profiles: [],
};

/* One entry per page. `service` marks the pages that sell a service. */
export const PAGES = {
  "/": {
    name: "Home",
    title: "Construction Company in Kenya | Gragab Agencies, Nairobi",
    description:
      "Gragab Agencies is an NCA 1 road contractor and construction company in Nairobi, Kenya. Roads, water, sewerage and buildings since 1997. Call +254 722 742 911.",
  },
  "/about": {
    name: "About Us",
    title: "About Gragab Agencies | Civil Works Contractor in Kenya",
    description:
      "Kenyan civil works contractor incorporated in 1997, with NCA 1 road works registration, over 100 permanent staff and more than KES 10 billion in projects.",
  },
  "/services": {
    name: "Services",
    title: "Construction Services in Kenya | Gragab Agencies",
    description:
      "Road construction, water and sewerage works, building construction and equipment hire in Kenya, delivered by one NCA-registered contractor with its own plant.",
  },
  "/services/roads": {
    name: "Road Construction & Maintenance",
    parent: "/services",
    service: "Road construction and maintenance",
    title: "Road Construction Company in Kenya (NCA 1) | Gragab",
    description:
      "NCA 1 road contractor in Kenya: bitumen roads, maintenance, drainage and bridges for KeNHA, KURA and KeRRA, with two asphalt plants of our own.",
  },
  "/services/water": {
    name: "Water & Sewerage Works",
    parent: "/services",
    service: "Water supply and sewerage works",
    title: "Water & Sewerage Contractors in Kenya | Gragab Agencies",
    description:
      "NCA 2 water works contractor in Kenya: water supply pipelines, sewer lines, storm water drainage, storage tanks, treatment works and borehole supervision.",
  },
  "/services/building": {
    name: "Building & Civil Structures",
    parent: "/services",
    service: "Building construction and civil structures",
    title: "Building Contractors in Nairobi, Kenya | Gragab Agencies",
    description:
      "NCA 2 building contractor in Nairobi building hospitals, schools, offices, hostels, staff housing and reinforced concrete structures across Kenya.",
  },
  "/projects": {
    name: "Projects",
    title: "Road, Water & Building Projects in Kenya | Gragab Agencies",
    description:
      "See 27 road, water and building contracts by Gragab Agencies for KeNHA, KURA, KeRRA, county governments and ministries across Kenya.",
  },
  "/equipment": {
    name: "Equipment",
    service: "Construction equipment hire",
    title: "Construction Equipment Hire in Nairobi | Gragab Agencies",
    description:
      "Hire tippers, excavators, rollers, graders and backhoes in Nairobi from a contractor that owns its fleet, with experienced operators. Based opposite JKIA.",
  },
  "/careers": {
    name: "Careers",
    title: "Careers in Construction in Kenya | Gragab Agencies",
    description:
      "Build your career with Gragab Agencies, a Nairobi road, water and building contractor with over 100 permanent staff. See how to send your application.",
  },
  "/contact": {
    name: "Contact Us",
    title: "Contact Gragab Agencies | Construction Company in Nairobi",
    description:
      "Request a construction quote in Nairobi. Call +254 722 742 911, WhatsApp us, or visit Old Mombasa Road opposite JKIA, Monday to Friday, 8 AM to 5 PM.",
  },
};

export const NOT_FOUND = {
  name: "Page Not Found",
  title: "Page Not Found | Gragab Agencies",
  description: "This page does not exist on the Gragab Agencies website.",
};

/* Questions shown on the page AND given to search engines, so the two always match. */
export const FAQS = {
  "/": [
    {
      q: "What does Gragab Agencies do?",
      a: "Gragab Agencies is a construction company in Nairobi, Kenya. We build and maintain roads, install water and sewerage systems, and construct buildings and civil structures. We have operated since 1997.",
    },
    {
      q: "Is Gragab Agencies registered with the NCA?",
      a: "Yes. We hold three National Construction Authority registrations: NCA 1 for road works (3026/R/0314), NCA 2 for water works (3026/W/1014) and NCA 2 for building works (3026/B/1014).",
    },
    {
      q: "Where is Gragab Agencies located?",
      a: "Our head office is on Old Mombasa Road, opposite Jomo Kenyatta International Airport (JKIA) and next to AfroDrip Ltd, in Nairobi. We are open Monday to Friday, 8:00 AM to 5:00 PM.",
    },
    {
      q: "Do you work outside Nairobi?",
      a: "Yes. We work across Kenya. Our contracts include projects in Meru, Nyeri, Nakuru, Kericho, Kisumu, Machakos, Uasin Gishu and Elgeyo Marakwet counties.",
    },
    {
      q: "How do I get a construction quote?",
      a: "Call +254 722 742 911 or +254 714 444 205, send us a WhatsApp message, or fill in the form on our Contact page. Tell us the type of work, the location and your timeline.",
    },
  ],
  "/services/roads": [
    {
      q: "What does NCA 1 mean for a road contractor?",
      a: "NCA 1 is the highest category of contractor registration with Kenya’s National Construction Authority. For road works, it means we can take on contracts of any value.",
    },
    {
      q: "Which road authorities has Gragab Agencies worked for?",
      a: "We have worked for the Kenya National Highways Authority (KeNHA), the Kenya Urban Roads Authority (KURA) and the Kenya Rural Roads Authority (KeRRA), as well as Nakuru and Machakos county governments.",
    },
    {
      q: "Do you produce your own asphalt?",
      a: "Yes. We own two asphalt mixing plants with capacities of 120 and 60 tonnes per hour, so our road projects do not depend on outside asphalt suppliers.",
    },
    {
      q: "Do you maintain roads as well as build them?",
      a: "Yes. We carry out performance-based, periodic and routine maintenance. Completed contracts include the Mai Mahiu–Duka Moja, Gilgil–Olkalou and Kamwosor–Eldama Ravine roads for KeNHA.",
    },
  ],
  "/services/water": [
    {
      q: "What water and sewerage works do you do?",
      a: "We build water supply pipelines, sewer lines, storm water drainage, storage tanks, reservoirs, and water and wastewater treatment works. We also handle plumbing and sanitary installations.",
    },
    {
      q: "Do you help with boreholes?",
      a: "Yes. We offer borehole siting, drilling supervision and pump installation.",
    },
    {
      q: "Are you registered for water works in Kenya?",
      a: "Yes. We are registered with the National Construction Authority as NCA 2 for water works, registration number 3026/W/1014.",
    },
    {
      q: "Which water and sewerage projects have you completed?",
      a: "They include storm water drainage for Kericho County, the sewer line upgrade at the National Youth Service headquarters in Ruaka, and sewer and sanitary works at Moi Teaching and Referral Hospital.",
    },
  ],
  "/services/building": [
    {
      q: "What types of buildings do you construct?",
      a: "We construct hospitals, schools, offices, training centres, staff housing, police flats, hostels, and industrial and commercial buildings. We also renovate existing buildings.",
    },
    {
      q: "Are you a registered building contractor?",
      a: "Yes. We are registered with the National Construction Authority as NCA 2 for building works, registration number 3026/B/1014.",
    },
    {
      q: "Which buildings has Gragab Agencies completed?",
      a: "They include the Institutional Management Training Centre at Kenya Technical Teachers College, 112 flats at Karatina Police Station, and a boys’ hostel at the Kenya Institute of Mass Communication.",
    },
    {
      q: "Do you supply your own concrete?",
      a: "Yes. We own a concrete batching plant, which lets us control the quality and timing of the concrete on our projects.",
    },
  ],
  "/equipment": [
    {
      q: "What construction equipment can I hire in Nairobi?",
      a: "Our fleet includes 18-tonne tippers, excavators, backhoes, a motor grader, rollers, a D6 dozer and a water bowser. Contact us to check what is available on your dates.",
    },
    {
      q: "Does the equipment come with an operator?",
      a: "Yes. Our machines are hired out with experienced technical operators.",
    },
    {
      q: "How do I hire equipment from Gragab Agencies?",
      a: "Call +254 722 742 911 or send a WhatsApp message with the machine you need, the site location and the dates.",
    },
  ],
};

/* Counties where the company has had contracts, taken from the project list. */
export const COUNTIES = [
  { county: "Nairobi", work: "Outering Road maintenance, Bomas–Karen Road, KTTC training centre" },
  { county: "Meru", work: "Dualling of Meru Town roads" },
  { county: "Nyeri", work: "Othaya Town roads, Othaya–Karima–Kiandu Road, Karatina police flats" },
  { county: "Nakuru", work: "Kipchoge Keino Road, Matundu Road and Crater Climb" },
  { county: "Kisumu", work: "Mamboleo–Miwani–Chemelil–Muhoroni–Kipsitet Road" },
  { county: "Kericho", work: "Storm water drainage in Kapsuser, Kapsoit, Nyangacho and Majengo" },
  { county: "Machakos", work: "Makutano–Kithimani Road" },
  { county: "Uasin Gishu", work: "Eldoret–Nyaru–Kamwosor Road, Moi Teaching and Referral Hospital" },
  { county: "Elgeyo Marakwet", work: "Kapcherop–Makutano–Kapyego–Chesoi roads" },
];
