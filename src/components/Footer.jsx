import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Download } from "lucide-react";
import { pillClass } from "./ui";

/* -------------------------------------------------------
   COMPANY DETAILS
------------------------------------------------------- */

const EMAIL = "gragab2006@yahoo.co.uk";

const PHONE_1 = {
  label: "+254 717 592 811",
  href: "tel:+254717592811",
};

const PHONE_2 = {
  label: "+254 728 999 082",
  href: "tel:+254728999082",
};

const WHATSAPP_LINK = `https://wa.me/254717592811?text=${encodeURIComponent(
  "Hello Gragab Agencies, I would like to make an enquiry."
)}`;

const DIRECTIONS_LINK = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  "Old Mombasa Road, opposite JKIA, Next to AfroDrip Ltd, Nairobi, Kenya"
)}`;

const PROFILE_PDF = "/Gragab-Company-Profile.pdf";

/* -------------------------------------------------------
   OFFICE HOURS
------------------------------------------------------- */

const OFFICE_HOURS = [
  { days: "Monday – Friday", time: "8:00 AM – 5:00 PM", closed: false },
  { days: "Saturday", time: "Closed", closed: true },
  { days: "Sunday", time: "Closed", closed: true },
  { days: "Public Holidays", time: "Closed", closed: true },
];

/* -------------------------------------------------------
   SOCIAL MEDIA LINKS
   Add actual URLs when available.
------------------------------------------------------- */

const SOCIAL_LINKS = {
  facebook: "",
  instagram: "",
  linkedin: "",
  x: "",
  youtube: "",
  tiktok: "",
};

/* -------------------------------------------------------
   SOCIAL MEDIA ICONS
------------------------------------------------------- */

const WhatsAppIcon = ({ className = "" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.3-.15-1.263-.465-2.403-1.485-.888-.795-1.484-1.77-1.66-2.07-.174-.3-.019-.465.13-.615.136-.135.301-.345.451-.52.146-.181.194-.301.297-.496.1-.21.049-.375-.025-.524-.075-.15-.672-1.62-.922-2.206-.24-.584-.487-.51-.672-.51-.172-.015-.371-.015-.571-.015-.2 0-.523.074-.797.359-.273.3-1.045 1.02-1.045 2.475s1.07 2.865 1.219 3.075c.149.18 2.095 3.195 5.076 4.483.709.3 1.263.489 1.694.626.712.226 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
  </svg>
);

const lineIcon = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

const FacebookIcon = ({ className = "" }) => (
  <svg {...lineIcon} className={className}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const InstagramIcon = ({ className = "" }) => (
  <svg {...lineIcon} className={className}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);

const LinkedInIcon = ({ className = "" }) => (
  <svg {...lineIcon} className={className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const XIcon = ({ className = "" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const YouTubeIcon = ({ className = "" }) => (
  <svg {...lineIcon} className={className}>
    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
    <path d="m10 15 5-3-5-3z" />
  </svg>
);

const TikTokIcon = ({ className = "" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48z" />
  </svg>
);

/* -------------------------------------------------------
   SOCIAL CONFIGURATION
------------------------------------------------------- */

const allSocials = [
  { key: "whatsapp", label: "WhatsApp", href: WHATSAPP_LINK, icon: WhatsAppIcon },
  { key: "facebook", label: "Facebook", href: SOCIAL_LINKS.facebook, icon: FacebookIcon },
  { key: "instagram", label: "Instagram", href: SOCIAL_LINKS.instagram, icon: InstagramIcon },
  { key: "linkedin", label: "LinkedIn", href: SOCIAL_LINKS.linkedin, icon: LinkedInIcon },
  { key: "x", label: "X", href: SOCIAL_LINKS.x, icon: XIcon },
  { key: "youtube", label: "YouTube", href: SOCIAL_LINKS.youtube, icon: YouTubeIcon },
  { key: "tiktok", label: "TikTok", href: SOCIAL_LINKS.tiktok, icon: TikTokIcon },
];

const socials = allSocials.filter((social) => social.href?.trim());

/* -------------------------------------------------------
   LINK COLUMNS
------------------------------------------------------- */

const companyLinks = [
  { name: "About Us", to: "/about" },
  { name: "Projects", to: "/projects" },
  { name: "Plant & Equipment", to: "/equipment" },
  { name: "Careers", to: "/careers" },
  { name: "Contact Us", to: "/contact" },
];

const serviceLinks = [
  { name: "All Services", to: "/services" },
  { name: "Road Construction", to: "/services/roads" },
  { name: "Water & Sewerage", to: "/services/water" },
  { name: "Building & Structures", to: "/services/building" },
  { name: "Book an Appointment", to: "/contact?type=appointment#enquiry-form" },
];

function ColumnTitle({ children }) {
  return <h3 className="text-sm font-semibold text-navy">{children}</h3>;
}

function FooterLink({ to, children }) {
  return (
    <Link to={to} className="text-sm text-ink/70 transition-colors hover:text-steel">
      {children}
    </Link>
  );
}

const contactLink = "text-ink/80 transition-colors hover:text-steel";

/* -------------------------------------------------------
   MAIN FOOTER
------------------------------------------------------- */

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full bg-mist">
      <div className="mx-auto grid max-w-6xl gap-x-8 gap-y-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-12 lg:py-16">
        {/* BRAND */}
        <div className="sm:col-span-2 lg:col-span-4">
          <Link to="/" aria-label="Gragab Agencies home" className="inline-block">
            <img
              src="/media/logo.webp"
              alt="Gragab Agencies Company Limited"
              width="68"
              height="52"
              loading="lazy"
              className="h-[52px] w-auto object-contain"
            />
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink/70">
            A leader in road, bridge, building, water and sewerage construction,
            delivering infrastructure excellence across Kenya since 1997.
          </p>
          <a
            href={PROFILE_PDF}
            download="Gragab-Company-Profile.pdf"
            aria-label="Download Gragab Agencies company profile PDF"
            className={pillClass("outline", "mt-6 px-5 py-2 text-xs")}
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Download Company Profile
          </a>

          {socials.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-2">
              {socials.map(({ key, label, href, icon: Icon }) => (
                <a
                  key={key}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit Gragab Agencies on ${label}`}
                  title={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-steel ring-1 ring-slate-200 transition-colors hover:bg-steel hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          )}
        </div>

        {/* COMPANY */}
        <div className="lg:col-span-2">
          <ColumnTitle>Company</ColumnTitle>
          <ul className="mt-4 space-y-2.5">
            {companyLinks.map(({ name, to }) => (
              <li key={to}>
                <FooterLink to={to}>{name}</FooterLink>
              </li>
            ))}
          </ul>
        </div>

        {/* SERVICES */}
        <div className="lg:col-span-3">
          <ColumnTitle>Services</ColumnTitle>
          <ul className="mt-4 space-y-2.5">
            {serviceLinks.map(({ name, to }) => (
              <li key={to}>
                <FooterLink to={to}>{name}</FooterLink>
              </li>
            ))}
          </ul>
        </div>

        {/* CONTACT + HOURS */}
        <div className="lg:col-span-3">
          <ColumnTitle>Get in touch</ColumnTitle>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-steel" aria-hidden="true" />
              <div>
                <a href={DIRECTIONS_LINK} target="_blank" rel="noopener noreferrer" className={contactLink}>
                  Old Mombasa Road, Opp. JKIA, Next to AfroDrip Ltd, Nairobi
                </a>
                <p className="mt-0.5 text-xs text-ink/55">P.O Box 6954-00300, Nairobi, Kenya</p>
              </div>
            </li>
            <li className="flex items-start gap-2.5">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-steel" aria-hidden="true" />
              <div className="space-y-0.5">
                <a href={PHONE_1.href} className={`block ${contactLink}`}>{PHONE_1.label}</a>
                <a href={PHONE_2.href} className={`block ${contactLink}`}>{PHONE_2.label}</a>
              </div>
            </li>
            <li className="flex items-start gap-2.5">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-steel" aria-hidden="true" />
              <a href={`mailto:${EMAIL}`} className={`break-all ${contactLink}`}>{EMAIL}</a>
            </li>
          </ul>

          <h4 className="mt-6 text-xs font-semibold uppercase tracking-wider text-navy">Office hours</h4>
          <ul className="mt-2 space-y-1 text-xs">
            {OFFICE_HOURS.map(({ days, time, closed }) => (
              <li key={days} className="flex justify-between gap-3">
                <span className="text-ink/60">{days}</span>
                <span className={closed ? "text-ink/45" : "font-medium text-ink/80"}>{time}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* COPYRIGHT */}
      <div className="border-t border-slate-200/80">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-ink/55 sm:flex-row sm:px-6">
          <p>© {year} Gragab Agencies Company Limited. All rights reserved.</p>
          <p>NCA 1 Road Works Contractor · Since 1997</p>
        </div>
      </div>
    </footer>
  );
}
