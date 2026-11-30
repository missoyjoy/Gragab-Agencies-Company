import { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  Phone,
  Mail,
  MapPin,
  Send,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Navigation,
} from "lucide-react";

/*
  COLORS (from the company profile + logo)
  Deep navy #1B2A5C   Steel blue #1A5FA0   Cyan accent #27B5E8
  Bright blue #1D6FD0   Soft off-white #F5F7FB   Faded blue #EEF3FA / #E4EDF8
*/

/* ------------------------------------------------------------------ */
/* SETTINGS: change these in one place                                 */
/* ------------------------------------------------------------------ */

// To receive form messages straight in the inbox, create a free form at
// formspree.io, paste its URL here, e.g. "https://formspree.io/f/xxxxxxxx".
// While this is empty, the form opens the visitor's email app instead.
const FORM_ENDPOINT = "";

const EMAIL = "gragab2006@yahoo.co.uk";
const PHONE_1 = { label: "+254 717 592 811", href: "tel:+254717592811" };
const PHONE_2 = { label: "+254 728 999 082", href: "tel:+254728999082" };
const WHATSAPP_NUMBER = "254717592811";
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hello Gragab Agencies, I would like to make an enquiry."
)}`;

const ADDRESS_QUERY = "Old Mombasa Road, opposite JKIA, Nairobi, Kenya";
const MAP_EMBED = `https://www.google.com/maps?q=${encodeURIComponent(ADDRESS_QUERY)}&output=embed`;
const DIRECTIONS_LINK = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(ADDRESS_QUERY)}`;

// Placeholder hero image: public/Truck.jpeg
const HERO_IMAGE = "/Truck.jpeg";

/* ------------------------------------------------------------------ */
/* DATA (from the company profile)                                     */
/* ------------------------------------------------------------------ */

const WhatsAppIcon = ({ className = "" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.3-.15-1.263-.465-2.403-1.485-.888-.795-1.484-1.77-1.66-2.07-.174-.3-.019-.465.13-.615.136-.135.301-.345.451-.52.146-.181.194-.301.297-.496.1-.21.049-.375-.025-.524-.075-.15-.672-1.62-.922-2.206-.24-.584-.487-.51-.672-.51-.172-.015-.371-.015-.571-.015-.2 0-.523.074-.797.359-.273.3-1.045 1.02-1.045 2.475s1.07 2.865 1.219 3.075c.149.18 2.095 3.195 5.076 4.483.709.3 1.263.489 1.694.626.712.226 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
  </svg>
);

const quickCards = [
  {
    key: "call",
    icon: Phone,
    title: "Call Us",
    lines: [PHONE_1, PHONE_2],
    cta: { label: "Call Now", href: PHONE_1.href },
  },
  {
    key: "email",
    icon: Mail,
    title: "Email Us",
    lines: [{ label: EMAIL, href: `mailto:${EMAIL}` }],
    cta: { label: "Send an Email", href: `mailto:${EMAIL}` },
  },
  {
    key: "visit",
    icon: MapPin,
    title: "Visit Us",
    lines: [{ label: "Old Mombasa Road, Opp. JKIA, Next to AfroDrip Ltd, Nairobi" }],
    cta: { label: "Get Directions", href: DIRECTIONS_LINK, external: true },
  },
  {
    key: "whatsapp",
    icon: WhatsAppIcon,
    title: "WhatsApp",
    lines: [{ label: "Chat with our team on WhatsApp" }],
    cta: { label: "Open WhatsApp", href: WHATSAPP_LINK, external: true },
  },
];

const typeOptions = [
  { id: "general", label: "General Enquiry" },
  { id: "quote", label: "Request a Quote" },
  { id: "appointment", label: "Book an Appointment" },
  { id: "careers", label: "Careers" },
];

const serviceOptions = [
  "Road Construction & Maintenance",
  "Water & Sewerage Works",
  "Building & Civil Structures",
  "Plant, Equipment & Machinery",
  "Not sure yet",
];

/* ------------------------------------------------------------------ */
/* HELPERS                                                             */
/* ------------------------------------------------------------------ */

function useInView(threshold = 0.2) {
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

/* Slides / fades its children in when they scroll into view */
function Reveal({ children, from = "up", delay = 0, duration = 1100, className = "" }) {
  const [ref, inView] = useInView(0.15);
  const hidden = from === "right" ? "translate-x-28 opacity-0" : "translate-y-8 opacity-0";

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms`, transitionDuration: `${duration}ms` }}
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
      <h2 className="mt-2 text-3xl font-extrabold text-[#1B2A5C] sm:text-4xl">{title}</h2>
      <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-[#27B5E8]" />
      {intro && <p className="mx-auto mt-5 max-w-3xl text-slate-600">{intro}</p>}
    </Reveal>
  );
}

const fieldClass =
  "w-full rounded-lg border border-slate-300 bg-white/80 px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#1A5FA0] focus:ring-2 focus:ring-[#27B5E8]/40";

/* ------------------------------------------------------------------ */
/* 1. HERO                                                             */
/* ------------------------------------------------------------------ */
function Hero() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => setLoaded(true), []);

  return (
    <section className="relative h-[60vh] max-h-[640px] min-h-[380px] overflow-hidden bg-gradient-to-br from-[#1B2A5C] to-[#1A5FA0]">
      <img
        src={HERO_IMAGE}
        alt="Gragab Agencies plant and equipment"
        onError={(e) => (e.currentTarget.style.display = "none")}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0d1636]/85 via-[#0d1636]/35 to-[#0d1636]/20" />

      <div className="relative z-10 flex h-full flex-col justify-between px-6 py-8 lg:px-16 xl:px-24">
        <nav aria-label="Breadcrumb" className="text-sm text-white/75">
          <Link to="/" className="hover:text-white">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-white">Contact Us</span>
        </nav>

        <div
          className={`pb-4 transition-all duration-1000 ${
            loaded ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#27B5E8]/70 bg-[#27B5E8]/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#27B5E8] backdrop-blur">
            We’d love to hear from you
          </span>
          <h1 className="mt-4 max-w-4xl text-3xl font-extrabold leading-tight text-white drop-shadow-lg sm:text-5xl">
            Contact Us
          </h1>
          <p className="mt-3 max-w-2xl text-base text-white/85 sm:text-lg">
            Tenders, quotations, appointments or careers, our team is ready to help.
          </p>
          <div className="mt-4 h-1 w-16 rounded-full bg-[#27B5E8]" />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 2. QUICK CONTACT CARDS                                              */
/* ------------------------------------------------------------------ */
function QuickContact() {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-br from-[#EEF3FA] via-[#F5F7FB] to-[#E4EDF8] py-12 sm:py-16">
      <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-[#27B5E8]/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-28 -right-24 h-80 w-80 rounded-full bg-[#1D6FD0]/15 blur-3xl" />

      <div className="relative mx-auto max-w-[1300px] px-4 sm:px-6">
        <SectionHeading
          eyebrow="Get in Touch"
          title="Reach Us Directly"
          intro="Choose the way that suits you best."
        />

        <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {quickCards.map(({ key, icon: Icon, title, lines, cta }, i) => (
            <Reveal key={key} delay={i * 150} className="h-full">
              <div
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-white/60 p-7 text-center shadow-md ring-1 ring-white backdrop-blur-xl transition-all duration-500 ease-out
                  hover:z-20 hover:-translate-y-3 hover:scale-[1.05] hover:bg-white/85 hover:ring-2 hover:ring-[#27B5E8]/60
                  hover:shadow-[0_25px_70px_rgba(29,111,208,0.3),0_0_45px_rgba(39,181,232,0.45)]"
              >
                <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#1D6FD0] to-[#27B5E8]" />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                <div className="relative flex flex-1 flex-col items-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#1D6FD0] to-[#27B5E8] shadow-md transition-shadow duration-500 group-hover:shadow-[0_0_22px_rgba(39,181,232,0.8)]">
                    <Icon className="h-7 w-7 text-white" />
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-[#1D6FD0]">{title}</h3>

                  <div className="mt-3 flex-1 space-y-1 text-sm text-slate-600">
                    {lines.map((line) =>
                      line.href ? (
                        <a
                          key={line.label}
                          href={line.href}
                          className="block break-words font-semibold text-[#1B2A5C] hover:text-[#1A5FA0] hover:underline"
                        >
                          {line.label}
                        </a>
                      ) : (
                        <p key={line.label}>{line.label}</p>
                      )
                    )}
                  </div>

                  <a
                    href={cta.href}
                    {...(cta.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="mt-6 block w-full rounded-lg bg-[#1A5FA0] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:bg-[#1B2A5C] hover:shadow-[0_0_22px_rgba(26,95,160,0.55)]"
                  >
                    {cta.label}
                  </a>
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
/* 3. ENQUIRY / APPOINTMENT FORM + COMPANY DETAILS                     */
/* ------------------------------------------------------------------ */
const emptyForm = {
  name: "",
  email: "",
  phone: "",
  service: "",
  date: "",
  time: "",
  message: "",
  _gotcha: "", // spam trap, must stay empty
};

function EnquiryForm() {
  const [searchParams] = useSearchParams();
  const urlType = searchParams.get("type");
  const [type, setType] = useState(
    typeOptions.some((t) => t.id === urlType) ? urlType : "general"
  );
  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | mailto | error

  // keep the selector in sync if the link is /contact?type=appointment
  useEffect(() => {
    if (typeOptions.some((t) => t.id === urlType)) setType(urlType);
  }, [urlType]);

  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const typeLabel = typeOptions.find((t) => t.id === type).label;
  const showService = type === "quote" || type === "appointment";
  const today = new Date().toISOString().split("T")[0];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form._gotcha) return; // a bot filled the hidden field

    const subject = `${typeLabel} from ${form.name}`;
    const lines = [
      `Enquiry type: ${typeLabel}`,
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone || "-"}`,
      ...(showService ? [`Service: ${form.service || "-"}`] : []),
      ...(type === "appointment"
        ? [`Preferred date: ${form.date || "-"}`, `Preferred time: ${form.time || "-"}`]
        : []),
      "",
      form.message,
    ];

    // No form service set up yet: open the visitor's email app
    if (!FORM_ENDPOINT) {
      window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(lines.join("\n"))}`;
      setStatus("mailto");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: subject,
          type: typeLabel,
          name: form.name,
          email: form.email,
          phone: form.phone,
          service: form.service,
          date: form.date,
          time: form.time,
          message: form.message,
        }),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("sent");
      setForm(emptyForm);
    } catch {
      setStatus("error");
    }
  };

  const done = status === "sent" || status === "mailto";

  return (
    <section
      id="enquiry-form"
      className="w-full scroll-mt-32 bg-white py-12 sm:py-16"
    >
      <div className="w-full px-6 lg:px-16 xl:px-24">
        <SectionHeading
          eyebrow="Send Us a Message"
          title="Enquiries & Appointments"
          intro="Tell us what you need and we will respond promptly."
        />

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.5fr_1fr]">
          {/* FORM */}
          <Reveal>
            <div className="rounded-3xl bg-[#F5F7FB] p-6 shadow-md ring-1 ring-slate-200 sm:p-8">
              {done ? (
                <div className="flex min-h-[360px] flex-col items-center justify-center text-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#27B5E8]/20">
                    <CheckCircle2 className="h-9 w-9 text-[#1A5FA0]" />
                  </span>
                  <h3 className="mt-5 text-2xl font-bold text-[#1B2A5C]">
                    {status === "sent" ? "Message sent" : "Almost there"}
                  </h3>
                  <p className="mt-3 max-w-md text-slate-600">
                    {status === "sent"
                      ? "Thank you for contacting Gragab Agencies. Our team will get back to you promptly."
                      : `Your email app should have opened with your message ready to send. If nothing opened, please write to us at ${EMAIL}.`}
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-6 rounded-lg bg-[#1A5FA0] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1B2A5C] hover:shadow-[0_0_22px_rgba(26,95,160,0.5)]"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  {/* what do you need? */}
                  <p className="text-sm font-bold text-[#1B2A5C]">What do you need?</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {typeOptions.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setType(t.id)}
                        aria-pressed={type === t.id}
                        className={`rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300 ${
                          type === t.id
                            ? "bg-[#1A5FA0] text-white shadow-[0_0_18px_rgba(26,95,160,0.45)]"
                            : "bg-white text-[#1B2A5C] ring-1 ring-slate-300 hover:bg-[#E4EDF8]"
                        }`}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>

                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="mb-1.5 block text-sm font-semibold text-[#1B2A5C]">
                        Full name
                      </label>
                      <input id="name" name="name" required value={form.name} onChange={update} placeholder="Your name" className={fieldClass} />
                    </div>
                    <div>
                      <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-[#1B2A5C]">
                        Email
                      </label>
                      <input id="email" name="email" type="email" required value={form.email} onChange={update} placeholder="you@example.com" className={fieldClass} />
                    </div>
                    <div>
                      <label htmlFor="phone" className="mb-1.5 block text-sm font-semibold text-[#1B2A5C]">
                        Phone
                      </label>
                      <input id="phone" name="phone" type="tel" value={form.phone} onChange={update} placeholder="+254 ..." className={fieldClass} />
                    </div>

                    {showService && (
                      <div>
                        <label htmlFor="service" className="mb-1.5 block text-sm font-semibold text-[#1B2A5C]">
                          Service
                        </label>
                        <select id="service" name="service" value={form.service} onChange={update} className={fieldClass}>
                          <option value="">Select a service</option>
                          {serviceOptions.map((s) => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </select>
                      </div>
                    )}

                    {type === "appointment" && (
                      <>
                        <div>
                          <label htmlFor="date" className="mb-1.5 block text-sm font-semibold text-[#1B2A5C]">
                            Preferred date
                          </label>
                          <input id="date" name="date" type="date" min={today} required value={form.date} onChange={update} className={fieldClass} />
                        </div>
                        <div>
                          <label htmlFor="time" className="mb-1.5 block text-sm font-semibold text-[#1B2A5C]">
                            Preferred time
                          </label>
                          <input id="time" name="time" type="time" required value={form.time} onChange={update} className={fieldClass} />
                        </div>
                      </>
                    )}
                  </div>

                  <div className="mt-4">
                    <label htmlFor="message" className="mb-1.5 block text-sm font-semibold text-[#1B2A5C]">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      value={form.message}
                      onChange={update}
                      placeholder={
                        type === "appointment"
                          ? "Tell us what you would like to discuss"
                          : type === "careers"
                          ? "Tell us about yourself and the role you are interested in"
                          : "How can we help?"
                      }
                      className={fieldClass}
                    />
                  </div>

                  {/* hidden spam trap */}
                  <input
                    type="text"
                    name="_gotcha"
                    value={form._gotcha}
                    onChange={update}
                    tabIndex={-1}
                    autoComplete="off"
                    className="hidden"
                    aria-hidden="true"
                  />

                  {status === "error" && (
                    <p className="mt-4 flex items-start gap-2 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700 ring-1 ring-red-200">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                      Something went wrong and your message was not sent. Please try again, or
                      email us at {EMAIL}.
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#1A5FA0] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#1B2A5C] hover:shadow-[0_0_24px_rgba(26,95,160,0.5)] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
                  >
                    {status === "sending" ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" /> Sending...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        {type === "appointment" ? "Book Appointment" : type === "quote" ? "Request Quote" : "Send Message"}
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </Reveal>

          {/* COMPANY DETAILS */}
          <Reveal from="right" delay={200} duration={1400}>
            <div className="h-full rounded-3xl bg-gradient-to-br from-[#E4EDF8] to-[#EEF3FA] p-6 shadow-md ring-1 ring-white sm:p-8">
              <h3 className="text-xl font-bold text-[#1B2A5C]">Company Details</h3>
              <div className="mt-3 h-1 w-12 rounded-full bg-[#27B5E8]" />

              <dl className="mt-6 space-y-5 text-sm">
                <div>
                  <dt className="text-[11px] font-bold uppercase tracking-wider text-[#1A5FA0]">
                    Physical Address
                  </dt>
                  <dd className="mt-1 font-semibold text-[#1B2A5C]">
                    Old Mombasa Road, Opposite JKIA, Next to AfroDrip Ltd, Nairobi
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-bold uppercase tracking-wider text-[#1A5FA0]">
                    Postal Address
                  </dt>
                  <dd className="mt-1 font-semibold text-[#1B2A5C]">
                    P.O Box 6954-00300, Nairobi, Kenya
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-bold uppercase tracking-wider text-[#1A5FA0]">
                    PIN No.
                  </dt>
                  <dd className="mt-1 font-mono font-semibold text-[#1B2A5C]">P051362918W</dd>
                </div>
                <div>
                  <dt className="text-[11px] font-bold uppercase tracking-wider text-[#1A5FA0]">
                    NCA Registrations
                  </dt>
                  <dd className="mt-2 space-y-2">
                    {[
                      ["Roads", "3026/R/0314", "NCA 1"],
                      ["Water", "3026/W/1014", "NCA 2"],
                      ["Building", "3026/B/1014", "NCA 2"],
                    ].map(([name, reg, cls]) => (
                      <div
                        key={reg}
                        className="flex items-center justify-between gap-3 rounded-lg bg-white/70 px-3 py-2 ring-1 ring-white"
                      >
                        <span className="font-semibold text-[#1B2A5C]">{name}</span>
                        <span className="font-mono text-xs font-bold text-slate-600">{reg}</span>
                        <span className="rounded-full bg-[#1A5FA0] px-2.5 py-0.5 text-[11px] font-bold text-white">
                          {cls}
                        </span>
                      </div>
                    ))}
                  </dd>
                </div>
              </dl>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 4. MAP                                                              */
/* ------------------------------------------------------------------ */
function MapSection() {
  return (
    <section className="relative w-full bg-[#E8EAEE]">
      <iframe
        title="Gragab Agencies location, Old Mombasa Road opposite JKIA"
        src={MAP_EMBED}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="block h-[420px] w-full border-0 sm:h-[460px]"
      />

      {/* glass card over the map */}
      <div className="pointer-events-none absolute inset-x-0 top-0 p-4 sm:p-8 lg:px-16 xl:px-24">
        <div className="pointer-events-auto max-w-sm rounded-2xl bg-white/75 p-5 shadow-xl ring-1 ring-white backdrop-blur-xl">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#1A5FA0]">
            Find Us
          </p>
          <p className="mt-1 font-bold text-[#1B2A5C]">Gragab Agencies Company Limited</p>
          <p className="mt-1 text-sm text-slate-600">
            Old Mombasa Road, Opposite JKIA, Next to AfroDrip Ltd, Nairobi
          </p>
          <a
            href={DIRECTIONS_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#1A5FA0] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1B2A5C] hover:shadow-[0_0_22px_rgba(26,95,160,0.5)]"
          >
            <Navigation className="h-4 w-4" /> Get Directions
          </a>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 5. CALL TO ACTION                                                   */
/* ------------------------------------------------------------------ */
function CallToAction() {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-r from-[#E4EDF8] via-[#F5F7FB] to-[#E4EDF8] py-8 sm:py-10">
      <div className="pointer-events-none absolute -left-20 -top-20 h-60 w-60 rounded-full bg-[#27B5E8]/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-20 h-60 w-60 rounded-full bg-[#1D6FD0]/10 blur-3xl" />

      <Reveal className="relative flex flex-col items-center justify-center gap-5 px-4 text-center sm:px-6 lg:flex-row lg:gap-10">
        <h2 className="text-xl font-extrabold text-[#1B2A5C] sm:text-2xl lg:whitespace-nowrap lg:text-3xl">
          Prefer to talk now? Call us.
        </h2>
        <div className="flex flex-col items-center gap-3 sm:flex-row">
          <a
            href={PHONE_1.href}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#1A5FA0] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#1B2A5C] hover:shadow-[0_0_24px_rgba(26,95,160,0.5)] sm:w-auto"
          >
            <Phone className="h-4 w-4" /> {PHONE_1.label}
          </a>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#1A5FA0]/50 bg-white/60 px-7 py-3 text-sm font-semibold text-[#1B2A5C] backdrop-blur transition hover:bg-[#1A5FA0] hover:text-white hover:shadow-[0_0_24px_rgba(26,95,160,0.4)] sm:w-auto"
          >
            <WhatsAppIcon className="h-4 w-4" /> WhatsApp Us
          </a>
        </div>
      </Reveal>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* PAGE                                                                */
/* ------------------------------------------------------------------ */
export default function Contact() {
  return (
    <div className="overflow-x-hidden bg-white text-slate-800">
      <Hero />
      <QuickContact />
      <EnquiryForm />
      <MapSection />
      <CallToAction />
    </div>
  );
}