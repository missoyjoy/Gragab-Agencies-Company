import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  Menu,
  X,
  ChevronDown,
  House,
  Building2,
  FolderKanban,
  Truck,
  Briefcase,
  Mail,
  Construction,
  Droplets,
  HardHat,
} from "lucide-react";

/*
  COLORS (from the company profile)
  Navbar background : profile grey  #E8EAEE
  Mini top bar      : deep navy     #1B2A5C
  Accent / links    : steel blue    #1A5FA0
  Dropdown / drawer : soft off-white #F5F7FB
*/

const WHATSAPP_NUMBER = "254722742911";
const WHATSAPP_MESSAGE = "Hello Gragab Agencies, I would like to make an enquiry.";
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_MESSAGE
)}`;

const TAGLINE = "Delivering Infrastructure Excellence Since 1997";

/* Each sub-service has its own page */
const serviceLinks = [
  { name: "Road Construction & Maintenance", path: "/services/roads", icon: Construction },
  { name: "Water & Sewerage Works", path: "/services/water", icon: Droplets },
  { name: "Building & Civil Structures", path: "/services/building", icon: HardHat },
];

const linksBeforeServices = [
  { name: "Home", path: "/", icon: House, end: true },
  { name: "About Us", path: "/about", icon: Building2 },
];

const linksAfterServices = [
  { name: "Projects", path: "/projects", icon: FolderKanban },
  { name: "Equipment", path: "/equipment", icon: Truck },
  { name: "Careers", path: "/careers", icon: Briefcase },
];

const iconColor = "text-[#1A5FA0]";

/* Glassy glow on hover */
const glassHover =
  "hover:bg-gradient-to-b hover:from-white/80 hover:to-white/30 hover:backdrop-blur-md " +
  "hover:shadow-[0_0_16px_rgba(26,95,160,0.35),inset_0_1px_0_rgba(255,255,255,0.9)] " +
  "hover:ring-1 hover:ring-white/80 hover:text-[#1A5FA0]";

/* Underline that slides in on hover (sits inside the glass pill) */
const underline =
  "pointer-events-none absolute bottom-1 left-3 h-[2px] w-0 rounded-full bg-[#1A5FA0] " +
  "transition-all duration-300 group-hover:w-[calc(100%-1.5rem)]";

const WhatsAppIcon = ({ className = "" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.3-.15-1.263-.465-2.403-1.485-.888-.795-1.484-1.77-1.66-2.07-.174-.3-.019-.465.13-.615.136-.135.301-.345.451-.52.146-.181.194-.301.297-.496.1-.21.049-.375-.025-.524-.075-.15-.672-1.62-.922-2.206-.24-.584-.487-.51-.672-.51-.172-.015-.371-.015-.571-.015-.2 0-.523.074-.797.359-.273.3-1.045 1.02-1.045 2.475s1.07 2.865 1.219 3.075c.149.18 2.095 3.195 5.076 4.483.709.3 1.263.489 1.694.626.712.226 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
  </svg>
);

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [location.pathname, location.hash]);

  const desktopLinkClass = ({ isActive }) =>
    `group relative flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-semibold transition-all duration-300 ${glassHover} ${
      isActive ? "text-[#1A5FA0]" : "text-[#1B2A5C]"
    }`;

  const mobileLinkClass = ({ isActive }) =>
    `flex items-center gap-3 rounded-lg px-3 py-2 text-base font-semibold transition-all duration-300 ${glassHover} ${
      isActive ? "text-[#1A5FA0]" : "text-[#1B2A5C]"
    }`;

  const ctaClass =
    "inline-flex items-center justify-center gap-1.5 rounded-lg px-4 py-2 text-sm font-semibold transition-all duration-300 " +
    "bg-[#1A5FA0] text-white hover:bg-[#1B2A5C] hover:shadow-[0_0_18px_rgba(26,95,160,0.55)]";

  return (
    <header className="sticky top-0 z-50 w-full">
      <style>{`
        /* WhatsApp pop in / out */
        @keyframes waPop {
          0%, 100% { transform: scale(0.85); opacity: 0.85; }
          50%      { transform: scale(1.2);  opacity: 1; }
        }
        @keyframes waRing {
          0%   { transform: scale(1);   opacity: 0.6; }
          100% { transform: scale(2.2); opacity: 0; }
        }
        .wa-pop  { animation: waPop 2s ease-in-out infinite; }
        .wa-ring { animation: waRing 2s ease-out infinite; }

        /* Single tagline: comes in from the left edge, crosses the bar, goes out on the right,
           then starts again. Slower = bigger number (24s). */
        @keyframes taglineCross {
          from { left: 0;    transform: translateX(-100%); }
          to   { left: 100%; transform: translateX(0); }
        }
        .tagline-move { animation: taglineCross 24s linear infinite; will-change: left, transform; }
        .ticker:hover .tagline-move { animation-play-state: paused; }
        .ticker-fade {
          -webkit-mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
                  mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
        }

        @media (prefers-reduced-motion: reduce) {
          .wa-pop, .wa-ring { animation: none; }
          .tagline-move { animation: none; left: 50%; transform: translateX(-50%); }
        }
      `}</style>

      {/* MINI TOP BAR: one slowly moving tagline + fixed WhatsApp icon */}
      <div className="bg-[#1B2A5C] text-white">
        <div className="mx-auto flex h-9 max-w-[1600px] items-center">
          <div className="ticker ticker-fade relative h-9 flex-1 overflow-hidden">
            <p className="tagline-move absolute top-1/2 -translate-y-1/2 whitespace-nowrap text-[11px] font-medium italic uppercase tracking-[0.14em] sm:text-xs">
              {TAGLINE}
            </p>
          </div>

          <div className="flex shrink-0 items-center px-4 sm:px-6 lg:px-12">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with Gragab Agencies on WhatsApp"
              title="Chat on WhatsApp"
              className="relative flex h-6 w-6 items-center justify-center"
            >
              <span className="wa-ring absolute inset-0 rounded-full bg-[#25D366]" />
              <span className="wa-pop relative flex h-6 w-6 items-center justify-center rounded-full bg-[#25D366] text-white shadow-md">
                <WhatsAppIcon className="h-3.5 w-3.5" />
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* MAIN NAVBAR */}
      <nav className="border-b border-slate-300 bg-[#E8EAEE] text-[#1B2A5C] shadow-md">
        <div className="mx-auto flex h-20 max-w-[1600px] items-center px-4 sm:px-6 lg:px-12">
          {/* LOGO: glassy glow + pop up on hover */}
          <Link
            to="/"
            aria-label="Gragab Agencies Company Limited home"
            className="group relative mr-auto flex shrink-0 items-center overflow-hidden rounded-2xl px-2 py-1 transition-all duration-300 ease-out
              hover:-translate-y-1 hover:scale-110
              hover:bg-gradient-to-br hover:from-white/90 hover:via-white/50 hover:to-white/20
              hover:backdrop-blur-md hover:ring-1 hover:ring-white/90
              hover:shadow-[0_10px_28px_rgba(26,95,160,0.35),0_0_22px_rgba(39,181,232,0.45),inset_0_1px_0_rgba(255,255,255,1)]"
          >
            <img
              src="/gragab-logo-nav.webp"
              alt="Gragab Agencies Company Limited"
              width="250"
              height="195"
              className="relative z-10 block h-14 w-auto object-contain transition-all duration-300 group-hover:drop-shadow-[0_0_8px_rgba(39,181,232,0.55)] lg:h-16"
            />
            {/* glass shine that sweeps across on hover */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-20 w-1/2 -translate-x-full -skew-x-12 bg-gradient-to-r from-transparent via-white/70 to-transparent opacity-0 transition-all duration-700 ease-out group-hover:translate-x-[220%] group-hover:opacity-100"
            />
          </Link>

          {/* DESKTOP NAV */}
          <ul className="ml-auto hidden items-center gap-2 xl:flex">
            {linksBeforeServices.map(({ name, path, icon: Icon, end }) => (
              <li key={path}>
                <NavLink to={path} end={end} className={desktopLinkClass}>
                  <Icon className={`h-4 w-4 ${iconColor}`} />
                  <span>{name}</span>
                  <span className={underline} />
                </NavLink>
              </li>
            ))}

            {/* SERVICES: click goes to the general Services page, dropdown items go to their own pages */}
            <li
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
              onFocus={() => setServicesOpen(true)}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) setServicesOpen(false);
              }}
            >
              <NavLink to="/services" end className={desktopLinkClass}>
                <Construction className={`h-4 w-4 ${iconColor}`} />
                <span>Services</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-300 ${
                    servicesOpen ? "rotate-180" : ""
                  }`}
                />
                <span className={underline} />
              </NavLink>

              <div
                className={`absolute left-0 top-full w-80 rounded-xl border border-white/70 bg-[#F5F7FB]/95 p-2 shadow-xl backdrop-blur-md transition-all duration-200 ${
                  servicesOpen
                    ? "visible translate-y-0 opacity-100"
                    : "invisible -translate-y-2 opacity-0"
                }`}
              >
                {serviceLinks.map(({ name, path, icon: Icon }) => (
                  <NavLink
                    key={path}
                    to={path}
                    className={({ isActive }) =>
                      `flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-semibold transition-all duration-300 ${glassHover} ${
                        isActive ? "text-[#1A5FA0]" : "text-[#1B2A5C]"
                      }`
                    }
                  >
                    <Icon className={`h-[18px] w-[18px] shrink-0 ${iconColor}`} />
                    <span>{name}</span>
                  </NavLink>
                ))}
              </div>
            </li>

            {linksAfterServices.map(({ name, path, icon: Icon }) => (
              <li key={path}>
                <NavLink to={path} className={desktopLinkClass}>
                  <Icon className={`h-4 w-4 ${iconColor}`} />
                  <span>{name}</span>
                  <span className={underline} />
                </NavLink>
              </li>
            ))}

            {/* CONTACT AS CTA BUTTON */}
            <li className="ml-2">
              <Link to="/contact" className={ctaClass}>
                <Mail className="h-4 w-4" />
                <span>Contact</span>
              </Link>
            </li>
          </ul>

          {/* MOBILE CONTROLS */}
          <div className="ml-auto flex items-center gap-2 xl:hidden">
            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={mobileOpen}
              className="rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-[#1A5FA0]"
            >
              {mobileOpen ? (
                <X className={`h-7 w-7 ${iconColor}`} />
              ) : (
                <Menu className={`h-7 w-7 ${iconColor}`} />
              )}
            </button>
          </div>
        </div>

        {/* MOBILE DRAWER */}
        <div
          className={`overflow-hidden border-slate-300 bg-[#F5F7FB] transition-all duration-300 xl:hidden ${
            mobileOpen ? "max-h-[700px] border-t opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <ul className="flex flex-col space-y-2 px-6 py-5">
            {linksBeforeServices.map(({ name, path, icon: Icon, end }) => (
              <li key={path}>
                <NavLink to={path} end={end} className={mobileLinkClass}>
                  <Icon className={`h-5 w-5 ${iconColor}`} />
                  {name}
                </NavLink>
              </li>
            ))}

            {/* Services: the label opens the Services page, the arrow opens the sub-menu */}
            <li>
              <div className="flex items-center gap-1">
                <NavLink to="/services" end className={(s) => `${mobileLinkClass(s)} flex-1`}>
                  <Construction className={`h-5 w-5 ${iconColor}`} />
                  Services
                </NavLink>
                <button
                  type="button"
                  onClick={() => setServicesOpen((o) => !o)}
                  aria-expanded={servicesOpen}
                  aria-label="Show service pages"
                  className={`rounded-lg p-2 text-[#1B2A5C] transition-all duration-300 ${glassHover}`}
                >
                  <ChevronDown
                    className={`h-[18px] w-[18px] transition-transform duration-300 ${
                      servicesOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
              </div>

              {servicesOpen && (
                <div className="ml-5 mt-1 border-l-2 border-[#1A5FA0]/40 pl-3">
                  {serviceLinks.map(({ name, path, icon: Icon }) => (
                    <NavLink
                      key={path}
                      to={path}
                      onClick={() => setMobileOpen(false)}
                      className={({ isActive }) =>
                        `flex items-center gap-3 rounded-lg px-2 py-2.5 text-sm font-semibold transition-all duration-300 ${glassHover} ${
                          isActive ? "text-[#1A5FA0]" : "text-slate-700"
                        }`
                      }
                    >
                      <Icon className="h-4 w-4" />
                      {name}
                    </NavLink>
                  ))}
                </div>
              )}
            </li>

            {linksAfterServices.map(({ name, path, icon: Icon }) => (
              <li key={path}>
                <NavLink to={path} className={mobileLinkClass}>
                  <Icon className={`h-5 w-5 ${iconColor}`} />
                  {name}
                </NavLink>
              </li>
            ))}

            <li className="pt-2">
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className={`${ctaClass} w-full py-2.5`}
              >
                <Mail className="h-5 w-5" />
                <span>Contact</span>
              </Link>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}

