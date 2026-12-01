import { useState } from "react";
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
  ChevronRight,
  ArrowUpRight,
  Clock,
} from "lucide-react";
import { Reveal, pillClass } from "../components/ui";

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

/* ------------------------------------------------------------------ */
/* DATA                                                                */
/* ------------------------------------------------------------------ */

const WhatsAppIcon = ({ className = "" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.3-.15-1.263-.465-2.403-1.485-.888-.795-1.484-1.77-1.66-2.07-.174-.3-.019-.465.13-.615.136-.135.301-.345.451-.52.146-.181.194-.301.297-.496.1-.21.049-.375-.025-.524-.075-.15-.672-1.62-.922-2.206-.24-.584-.487-.51-.672-.51-.172-.015-.371-.015-.571-.015-.2 0-.523.074-.797.359-.273.3-1.045 1.02-1.045 2.475s1.07 2.865 1.219 3.075c.149.18 2.095 3.195 5.076 4.483.709.3 1.263.489 1.694.626.712.226 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
  </svg>
);

const quickCards = [
  { key: "call", icon: Phone, title: "Call us", detail: PHONE_1.label, sub: PHONE_2.label, href: PHONE_1.href },
  { key: "email", icon: Mail, title: "Email us", detail: EMAIL, href: `mailto:${EMAIL}`, small: true },
  { key: "whatsapp", icon: WhatsAppIcon, title: "WhatsApp", detail: "Chat with our team", href: WHATSAPP_LINK, external: true },
  { key: "visit", icon: MapPin, title: "Visit us", detail: "Old Mombasa Road, Opp. JKIA", href: DIRECTIONS_LINK, external: true },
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

const OFFICE_HOURS = [
  ["Monday – Friday", "8:00 AM – 5:00 PM"],
  ["Saturday, Sunday & public holidays", "Closed"],
];

const fieldClass =
  "w-full rounded-xl border-0 bg-white px-4 py-3 text-sm text-ink outline-none ring-1 ring-slate-200 transition placeholder:text-ink/35 focus:ring-2 focus:ring-cyan";
const labelClass = "mb-1.5 block text-sm font-medium text-navy";

/* ------------------------------------------------------------------ */
/* HERO + QUICK CONTACT                                                */
/* ------------------------------------------------------------------ */
function Hero() {
  return (
    <section className="relative overflow-hidden bg-mist">
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-0 h-[420px] w-[420px] rounded-full bg-cyan/15 blur-[110px]" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 pb-20 pt-8 sm:px-6 lg:grid-cols-12 lg:items-end lg:px-8 lg:pt-10">
        <div className="lg:col-span-6">
          <nav aria-label="Breadcrumb" className="mb-10 flex items-center gap-1 text-sm text-ink/55">
            <Link to="/" viewTransition className="hover:text-steel">Home</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span aria-current="page" className="text-ink/80">Contact Us</span>
          </nav>
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-steel/20 bg-white px-4 py-1.5 text-xs font-medium text-steel shadow-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan" /> We’d love to hear from you
            </span>
            <h1 className="mt-6 text-4xl font-medium leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              Let’s talk about <span className="text-steel">your project</span>
            </h1>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-ink/70 sm:text-lg">
              Tenders, quotations, plant hire, appointments or careers: our team is ready to help.
            </p>
          </Reveal>
        </div>

        <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-6">
          {quickCards.map(({ key, icon: Icon, title, detail, sub, href, external, small }, i) => (
            <Reveal as="li" key={key} delay={i * 80}>
              <a
                href={href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group flex h-full items-start gap-4 rounded-3xl bg-white p-5 shadow-[0_10px_30px_rgba(27,42,92,0.07)] ring-1 ring-slate-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(27,42,92,0.14)]"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-mist text-steel transition-colors group-hover:bg-steel group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs uppercase tracking-wider text-ink/50">{title}</span>
                  <span className={`mt-1 block break-words font-medium text-navy ${small ? "text-[13px]" : "text-[15px]"}`}>{detail}</span>
                  {sub && <span className="block text-[15px] font-medium text-navy">{sub}</span>}
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-ink/30 transition-all group-hover:rotate-45 group-hover:text-steel" />
              </a>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* ENQUIRY / APPOINTMENT FORM + COMPANY DETAILS                        */
/* (form logic unchanged)                                              */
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
  const [prevUrlType, setPrevUrlType] = useState(urlType);
  if (urlType !== prevUrlType) {
    setPrevUrlType(urlType);
    if (typeOptions.some((t) => t.id === urlType)) setType(urlType);
  }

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
    <section id="enquiry-form" className="scroll-mt-24 bg-white py-24 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* FORM */}
        <Reveal className="lg:col-span-7">
          <div className="h-full rounded-[2rem] bg-mist p-6 ring-1 ring-slate-200/70 sm:p-10">
            {done ? (
              <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-steel shadow-sm">
                  <CheckCircle2 className="h-8 w-8" />
                </span>
                <h2 className="mt-6 text-2xl font-medium text-navy">{status === "sent" ? "Message sent" : "Almost there"}</h2>
                <p className="mt-3 max-w-md text-ink/65">
                  {status === "sent"
                    ? "Thank you for contacting Gragab Agencies. Our team will get back to you promptly."
                    : `Your email app should have opened with your message ready to send. If nothing opened, please write to us at ${EMAIL}.`}
                </p>
                <button type="button" onClick={() => setStatus("idle")} className={pillClass("solid", "mt-7")}>
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <p className="text-xs font-medium uppercase tracking-[0.22em] text-steel">Send us a message</p>
                <h2 className="mt-3 text-3xl font-normal tracking-tight">Enquiries & appointments</h2>

                <fieldset className="mt-8">
                  <legend className={labelClass}>What do you need?</legend>
                  <div className="mt-1 flex flex-wrap gap-2">
                    {typeOptions.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setType(t.id)}
                        aria-pressed={type === t.id}
                        className={`rounded-full px-4 py-2 text-sm transition-all duration-200 ${
                          type === t.id ? "bg-navy text-white shadow-sm" : "bg-white text-ink/75 ring-1 ring-slate-200 hover:ring-steel"
                        }`}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>
                </fieldset>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className={labelClass}>Full name</label>
                    <input id="name" name="name" required autoComplete="name" value={form.name} onChange={update} placeholder="Your name" className={fieldClass} />
                  </div>
                  <div>
                    <label htmlFor="email" className={labelClass}>Email</label>
                    <input id="email" name="email" type="email" required autoComplete="email" value={form.email} onChange={update} placeholder="you@example.com" className={fieldClass} />
                  </div>
                  <div>
                    <label htmlFor="phone" className={labelClass}>Phone</label>
                    <input id="phone" name="phone" type="tel" autoComplete="tel" value={form.phone} onChange={update} placeholder="+254 ..." className={fieldClass} />
                  </div>

                  {showService && (
                    <div>
                      <label htmlFor="service" className={labelClass}>Service</label>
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
                        <label htmlFor="date" className={labelClass}>Preferred date</label>
                        <input id="date" name="date" type="date" min={today} required value={form.date} onChange={update} className={fieldClass} />
                      </div>
                      <div>
                        <label htmlFor="time" className={labelClass}>Preferred time</label>
                        <input id="time" name="time" type="time" required value={form.time} onChange={update} className={fieldClass} />
                      </div>
                    </>
                  )}
                </div>

                <div className="mt-4">
                  <label htmlFor="message" className={labelClass}>Message</label>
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
                <input type="text" name="_gotcha" value={form._gotcha} onChange={update} tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

                {status === "error" && (
                  <p className="mt-4 flex items-start gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700 ring-1 ring-red-200">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    Something went wrong and your message was not sent. Please try again, or email us at {EMAIL}.
                  </p>
                )}

                <button type="submit" disabled={status === "sending"} className={pillClass("solid", "mt-7 w-full px-8 py-3.5 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto")}>
                  {status === "sending" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" /> Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      {type === "appointment" ? "Book appointment" : type === "quote" ? "Request quote" : "Send message"}
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </Reveal>

        {/* COMPANY DETAILS */}
        <Reveal delay={150} className="lg:col-span-5">
          <aside className="bg-grid relative h-full overflow-hidden rounded-[2rem] bg-deep p-7 text-white sm:p-10">
            <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-steel/40 blur-3xl" />
            <div className="relative">
              <h2 className="text-2xl font-medium">Company details</h2>
              <dl className="mt-8 space-y-6 text-sm">
                <div>
                  <dt className="text-xs uppercase tracking-wider text-white/50">Physical address</dt>
                  <dd className="mt-1.5 text-base text-white/90">Old Mombasa Road, Opposite JKIA, Next to AfroDrip Ltd, Nairobi</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-white/50">Postal address</dt>
                  <dd className="mt-1.5 text-base text-white/90">P.O Box 6954-00300, Nairobi, Kenya</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-white/50">PIN No.</dt>
                  <dd className="mt-1.5 font-mono text-base text-white/90">P051362918W</dd>
                </div>
                <div>
                  <dt className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-white/50">
                    <Clock className="h-3.5 w-3.5" /> Office hours
                  </dt>
                  <dd className="mt-2 space-y-1.5">
                    {OFFICE_HOURS.map(([d, t]) => (
                      <div key={d} className="flex justify-between gap-4">
                        <span className="text-white/70">{d}</span>
                        <span className="text-white/90">{t}</span>
                      </div>
                    ))}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-white/50">NCA registrations</dt>
                  <dd className="mt-2 space-y-2">
                    {[
                      ["Roads", "3026/R/0314", "NCA 1"],
                      ["Water", "3026/W/1014", "NCA 2"],
                      ["Building", "3026/B/1014", "NCA 2"],
                    ].map(([name, reg, cls]) => (
                      <div key={reg} className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.05] px-4 py-2.5">
                        <span className="text-white/90">{name}</span>
                        <span className="font-mono text-xs text-white/60">{reg}</span>
                        <span className="rounded-full bg-cyan/20 px-2.5 py-0.5 text-[11px] font-medium text-cyan">{cls}</span>
                      </div>
                    ))}
                  </dd>
                </div>
              </dl>
            </div>
          </aside>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* MAP                                                                 */
/* ------------------------------------------------------------------ */
function MapSection() {
  return (
    <section className="bg-white px-4 pb-16 sm:px-6 lg:px-8">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-mist ring-1 ring-slate-200/70">
        <iframe
          title="Gragab Agencies location, Old Mombasa Road opposite JKIA"
          src={MAP_EMBED}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="block h-[440px] w-full border-0 sm:h-[500px]"
        />
        <div className="pointer-events-none absolute inset-x-0 top-0 p-4 sm:p-8">
          <div className="pointer-events-auto max-w-sm rounded-3xl border border-white/70 bg-white/85 p-6 shadow-[0_18px_50px_rgba(27,42,92,0.2)] backdrop-blur-xl">
            <p className="text-xs uppercase tracking-wider text-steel">Find us</p>
            <p className="mt-1.5 font-medium text-navy">Gragab Agencies Company Limited</p>
            <p className="mt-1 text-sm text-ink/65">Old Mombasa Road, Opposite JKIA, Next to AfroDrip Ltd, Nairobi</p>
            <a href={DIRECTIONS_LINK} target="_blank" rel="noopener noreferrer" className={pillClass("solid", "mt-5 px-5 py-2")}>
              <Navigation className="h-4 w-4" /> Get directions
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* PAGE                                                                */
/* ------------------------------------------------------------------ */
export default function Contact() {
  return (
    <div className="overflow-x-hidden bg-white">
      <Hero />
      <EnquiryForm />
      <MapSection />
    </div>
  );
}
