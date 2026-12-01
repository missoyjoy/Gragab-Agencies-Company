import {
  Briefcase,
  Users,
  Award,
  GraduationCap,
  ShieldCheck,
  Heart,
  Scale,
  ShieldAlert,
  Mail,
  ArrowRight,
  Quote,
} from "lucide-react";
import { PillLink, PillAnchor, Reveal } from "../components/ui";
import { SplitHero, SectionHeader, OfferGrid, CurvedCards } from "../components/sections";

/* CAREERS */

const HR_EMAIL = "gragab2006@yahoo.co.uk";
const CAREER_MAILTO = `mailto:${HR_EMAIL}?subject=${encodeURIComponent("Career and Talent Inquiry")}`;

// Set to true and fill `vacancies` when there are openings to advertise
const HAS_VACANCIES = false;

const culturePoints = [
  { icon: Users, title: "Experienced Professionals", text: "Work alongside engineers, surveyors, hydrologists and skilled technicians with practical industry experience." },
  { icon: Award, title: "Infrastructure That Matters", text: "Contribute to roads, water systems and public buildings used by communities across Kenya." },
  { icon: GraduationCap, title: "Professional Development", text: "Gain practical exposure and develop technical expertise by learning from experienced colleagues." },
  { icon: ShieldCheck, title: "Safety & Integrity", text: "A workplace that values safety, accountability, transparency and ethical conduct." },
];

const pillars = [
  { icon: Scale, title: "Equal Opportunity Employer", text: "Fair recruitment, merit-based selection and equal opportunities across our site and corporate teams." },
  { icon: Heart, title: "Employee Welfare", text: "A supportive workplace that respects staff welfare and applicable employment rights." },
  { icon: ShieldAlert, title: "Ethics & Accountability", text: "Transparency, professional conduct and compliance with the law and ethical business practice." },
];

const departments = [
  {
    name: "Construction & Engineering",
    head: "Chief Construction Officer",
    roles: ["Civil Engineers", "Materials Engineers", "Surveyors", "Quality Controllers"],
    description: "Field engineering, survey, project execution and quality control across road, water and building projects.",
  },
  {
    name: "Operations & Business Development",
    head: "Chief Operating Officer",
    roles: ["Tendering Specialists", "Procurement Officers", "Contract Administrators"],
    description: "Tendering, procurement, plant logistics and client contract administration.",
  },
  {
    name: "Finance & IT",
    head: "Chief Financial Officer",
    roles: ["Financial Accountants", "System Administrators", "IT Technicians"],
    description: "Financial planning, project accounting, corporate reporting and business systems.",
  },
  {
    name: "Human Resources",
    head: "Chief HR Officer",
    roles: ["HR Officers", "Compliance Specialists", "Safety & Welfare Officers"],
    description: "Recruitment, staff development, statutory compliance and staff welfare.",
  },
];

/* ------------------------------------------------------------------ */
/* SECTIONS                                                            */
/* ------------------------------------------------------------------ */
function Departments() {
  return (
    <section className="bg-grid relative overflow-hidden bg-deep py-24 text-white sm:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-steel/30 blur-[120px]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          dark
          eyebrow="Our structure"
          title="Four teams, one delivery machine"
          intro="Specialised teams working together to deliver quality projects and run the business well."
        />
        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {departments.map(({ name, head, roles, description }, i) => (
            <Reveal key={name} delay={i * 100} className="h-full">
              <article className="flex h-full flex-col rounded-3xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur-sm transition-colors hover:bg-white/[0.07] sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <span className="font-heading text-sm tabular-nums text-white/40">{String(i + 1).padStart(2, "0")}</span>
                  <span className="rounded-full bg-cyan/15 px-3 py-1 text-xs text-cyan">{head}</span>
                </div>
                <h3 className="mt-6 text-2xl font-medium leading-tight">{name}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-white/65">{description}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {roles.map((r) => (
                    <li key={r} className="rounded-full border border-white/15 px-3 py-1 text-xs text-white/80">{r}</li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function MdMessage() {
  return (
    <section className="bg-white py-24 sm:py-28">
      <Reveal as="figure" className="mx-auto max-w-4xl px-4 text-center sm:px-6">
        <Quote className="mx-auto h-10 w-10 text-cyan" strokeWidth={1.5} />
        <blockquote className="mt-8 font-heading text-2xl font-light leading-relaxed text-ink sm:text-3xl">
          Our strength as a civil works contractor is anchored in our people. From our engineering
          professionals to our field teams, we are committed to building infrastructure that connects
          communities, stands the test of time and upholds the highest standards of integrity. We don’t
          just construct roads and buildings; <span className="text-steel">we build lasting trust.</span>
        </blockquote>
        <figcaption className="mt-10 flex items-center justify-center gap-4">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-navy font-heading text-base font-medium text-white">
            GM
          </span>
          <span className="text-left">
            <span className="block font-medium text-navy">Gabriel Gitau Muchuku</span>
            <span className="block text-sm text-ink/60">Founder & Managing Director</span>
          </span>
        </figcaption>
      </Reveal>
    </section>
  );
}

function Vacancies() {
  return (
    <section id="vacancies" className="scroll-mt-24 bg-mist px-4 py-24 sm:px-6 sm:py-28 lg:px-8">
      <Reveal className="relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] bg-white p-8 shadow-[0_24px_70px_rgba(27,42,92,0.12)] sm:p-12 lg:p-16">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-cyan/15 blur-3xl" />
        <div className="relative grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-center">
          <div>
            <span
              className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium ring-1 ${
                HAS_VACANCIES ? "bg-emerald-50 text-emerald-700 ring-emerald-200" : "bg-amber-50 text-amber-700 ring-amber-200"
              }`}
            >
              <span className={`h-2 w-2 rounded-full ${HAS_VACANCIES ? "bg-emerald-500" : "bg-amber-500"}`} />
              {HAS_VACANCIES ? "We’re hiring" : "No active vacancies"}
            </span>
            <h2 className="mt-6 text-3xl font-normal leading-tight tracking-tight sm:text-4xl">
              Take the next step in your career
            </h2>
            <p className="mt-4 leading-relaxed text-ink/70">
              We have no advertised openings right now. New roles in engineering, construction,
              surveying, plant operations, project management and administration will be posted on
              this page as they become available.
            </p>
          </div>

          <div className="rounded-3xl bg-mist p-7">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-steel shadow-sm">
              <Mail className="h-5 w-5" />
            </span>
            <h3 className="mt-5 text-lg font-medium text-navy">Have a career enquiry?</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink/65">
              Send us your enquiry and we will keep you in mind for future openings.
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <PillLink to="/contact?type=careers#enquiry-form">
                Send an enquiry <ArrowRight className="h-4 w-4" />
              </PillLink>
              <PillAnchor href={CAREER_MAILTO} variant="outline" className="break-all">
                {HR_EMAIL}
              </PillAnchor>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* PAGE                                                                */
/* ------------------------------------------------------------------ */
export default function Careers() {
  return (
    <div className="w-full overflow-x-hidden bg-white">
      <SplitHero
        breadcrumb={[{ label: "Home", to: "/" }, { label: "Careers" }]}
        eyebrow="Join our team"
        eyebrowIcon={Briefcase}
        title={
          <>
            Build your career in <span className="text-steel">infrastructure</span>
          </>
        }
        intro="Join a team of engineers, surveyors, operators and specialists building the roads, water systems and public buildings Kenya depends on."
        image="/media/Equipment4.webp"
        imageAlt="A motor grader in the Gragab Agencies fleet"
        fact={{ value: "100+", label: "permanent staff" }}
        actions={
          <>
            <PillAnchor href="#vacancies" className="px-7 py-3">
              Current vacancies <ArrowRight className="h-4 w-4" />
            </PillAnchor>
            <PillLink to="/contact?type=careers#enquiry-form" variant="outline" className="px-7 py-3">
              Career enquiry
            </PillLink>
          </>
        }
      />

      <section className="bg-white py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Life at Gragab"
            title="Why build your career with us"
            intro="Professional growth comes from meaningful work, practical experience and a commitment to quality."
          />
          <OfferGrid items={culturePoints} />
        </div>
      </section>

      <section className="bg-gradient-to-b from-white to-mist pb-24 sm:pb-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader center eyebrow="Our standards" title="Equality, welfare & ethics" />
          <CurvedCards items={pillars} />
        </div>
      </section>

      <Departments />
      <MdMessage />
      <Vacancies />
    </div>
  );
}
