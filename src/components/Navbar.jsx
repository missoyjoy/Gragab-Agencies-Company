import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown, Construction, Droplets, HardHat } from "lucide-react";
import { pillClass } from "./ui";

/*
  Clean white navbar: logo on the left, plain text links, a pill "Contact Us"
  button on the right. The WhatsApp link floats in the bottom-right corner.
*/

const WHATSAPP_NUMBER = "254717592811";
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hello Gragab Agencies, I would like to make an enquiry."
)}`;

/* Each sub-service has its own page */
const serviceLinks = [
  { name: "Road Construction & Maintenance", path: "/services/roads", icon: Construction },
  { name: "Water & Sewerage Works", path: "/services/water", icon: Droplets },
  { name: "Building & Civil Structures", path: "/services/building", icon: HardHat },
];

const linksBeforeServices = [
  { name: "Home", path: "/", end: true },
  { name: "About Us", path: "/about" },
];

const linksAfterServices = [
  { name: "Projects", path: "/projects" },
  { name: "Equipment", path: "/equipment" },
  { name: "Careers", path: "/careers" },
];

const WhatsAppIcon = ({ className = "" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.3-.15-1.263-.465-2.403-1.485-.888-.795-1.484-1.77-1.66-2.07-.174-.3-.019-.465.13-.615.136-.135.301-.345.451-.52.146-.181.194-.301.297-.496.1-.21.049-.375-.025-.524-.075-.15-.672-1.62-.922-2.206-.24-.584-.487-.51-.672-.51-.172-.015-.371-.015-.571-.015-.2 0-.523.074-.797.359-.273.3-1.045 1.02-1.045 2.475s1.07 2.865 1.219 3.075c.149.18 2.095 3.195 5.076 4.483.709.3 1.263.489 1.694.626.712.226 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
  </svg>
);


const mobileLinkClass = ({ isActive }) =>
  `block rounded-lg px-3 py-3 text-base transition-colors hover:bg-mist ${
    isActive ? "text-steel" : "text-ink"
  }`;

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  // Close menus whenever the route changes
  const routeKey = location.pathname + location.hash;
  const [prevRouteKey, setPrevRouteKey] = useState(routeKey);
  if (routeKey !== prevRouteKey) {
    setPrevRouteKey(routeKey);
    setMobileOpen(false);
    setServicesOpen(false);
  }

  // Glass background once the page is scrolled
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // On the home page the bar floats, see-through, over the hero video
  const isHome = location.pathname === "/";
  const overHero = isHome && !scrolled && !mobileOpen;

  const desktopLinkClass = ({ isActive }) =>
    `relative whitespace-nowrap rounded-full px-3 py-2 text-[15px] transition-colors duration-200 ${
      overHero
        ? isActive
          ? "text-white"
          : "text-white/80 hover:text-white"
        : isActive
        ? "text-steel"
        : "text-ink hover:text-steel"
    }`;

  return (
    <>
      <header
        className={`${isHome ? "fixed" : "sticky"} inset-x-0 top-0 z-50 w-full transition-all duration-300 ${
          overHero
            ? "bg-gradient-to-b from-black/40 to-transparent"
            : "bg-white/85 shadow-[0_1px_0_rgba(27,42,92,0.06),0_8px_30px_rgba(27,42,92,0.06)] backdrop-blur-xl"
        }`}
      >
        {/* reading progress */}
        <span aria-hidden="true" className="scroll-progress absolute inset-x-0 bottom-0 h-[2px] bg-cyan" />

        <nav className="mx-auto flex h-[76px] max-w-7xl items-center px-4 sm:px-6 lg:px-8">
          <Link to="/" viewTransition aria-label="Gragab Agencies Company Limited home" className="mr-auto shrink-0">
            <img
              src={overHero ? "/media/logo-on-dark.webp" : "/media/logo.webp"}
              alt="Gragab Agencies Company Limited"
              width="68"
              height="52"
              className="block h-[52px] w-auto object-contain"
            />
          </Link>

          {/* DESKTOP NAV */}
          <ul className="hidden items-center gap-1 lg:flex">
            {linksBeforeServices.map(({ name, path, end }) => (
              <li key={path}>
                <NavLink to={path} end={end} viewTransition className={desktopLinkClass}>
                  {name}
                </NavLink>
              </li>
            ))}

            <li
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
              onFocus={() => setServicesOpen(true)}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) setServicesOpen(false);
              }}
            >
              <NavLink to="/services" end viewTransition className={(s) => `${desktopLinkClass(s)} flex items-center gap-1`}>
                Services
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""}`}
                />
              </NavLink>

              <div
                className={`absolute left-1/2 top-full w-80 -translate-x-1/2 pt-3 transition-all duration-200 ${
                  servicesOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"
                }`}
              >
                <div className="rounded-2xl bg-white p-2 shadow-[0_12px_40px_rgba(27,42,92,0.14)] ring-1 ring-slate-100">
                  {serviceLinks.map(({ name, path, icon: Icon }) => (
                    <NavLink
                      key={path}
                      to={path}
                      className={({ isActive }) =>
                        `flex items-center gap-3 rounded-xl px-4 py-3 text-sm transition-colors hover:bg-mist ${
                          isActive ? "text-steel" : "text-ink"
                        }`
                      }
                    >
                      <Icon className="h-[18px] w-[18px] shrink-0 text-steel" />
                      {name}
                    </NavLink>
                  ))}
                </div>
              </div>
            </li>

            {linksAfterServices.map(({ name, path }) => (
              <li key={path}>
                <NavLink to={path} viewTransition className={desktopLinkClass}>
                  {name}
                </NavLink>
              </li>
            ))}

            <li className="ml-3">
              <Link to="/contact" viewTransition className={pillClass(overHero ? "glass" : "solid", "px-5 py-2")}>
                Contact Us
              </Link>
            </li>
          </ul>

          {/* MOBILE TOGGLE */}
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={mobileOpen}
            className={`rounded-md p-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-steel lg:hidden ${
              overHero ? "text-white" : "text-navy"
            }`}
          >
            {mobileOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
          </button>
        </nav>

        {/* MOBILE DRAWER */}
        <div
          className={`overflow-hidden border-slate-100 bg-white transition-all duration-300 lg:hidden ${
            mobileOpen ? "max-h-[640px] border-t opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <ul className="flex flex-col px-4 py-4 sm:px-6">
            {linksBeforeServices.map(({ name, path, end }) => (
              <li key={path}>
                <NavLink to={path} end={end} className={mobileLinkClass}>
                  {name}
                </NavLink>
              </li>
            ))}

            <li>
              <div className="flex items-center">
                <NavLink to="/services" end className={(s) => `${mobileLinkClass(s)} flex-1`}>
                  Services
                </NavLink>
                <button
                  type="button"
                  onClick={() => setServicesOpen((o) => !o)}
                  aria-expanded={servicesOpen}
                  aria-label="Show service pages"
                  className="rounded-lg p-3 text-ink hover:bg-mist"
                >
                  <ChevronDown
                    className={`h-[18px] w-[18px] transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""}`}
                  />
                </button>
              </div>

              {servicesOpen && (
                <div className="mb-1 ml-4 border-l-2 border-cyan/50 pl-2">
                  {serviceLinks.map(({ name, path, icon: Icon }) => (
                    <NavLink
                      key={path}
                      to={path}
                      className={({ isActive }) =>
                        `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm hover:bg-mist ${
                          isActive ? "text-steel" : "text-slate-600"
                        }`
                      }
                    >
                      <Icon className="h-4 w-4 text-steel" />
                      {name}
                    </NavLink>
                  ))}
                </div>
              )}
            </li>

            {linksAfterServices.map(({ name, path }) => (
              <li key={path}>
                <NavLink to={path} className={mobileLinkClass}>
                  {name}
                </NavLink>
              </li>
            ))}

            <li className="pt-3">
              <Link to="/contact" className={pillClass("solid", "w-full py-3")}>
                Contact Us
              </Link>
            </li>
          </ul>
        </div>
      </header>

      {/* FLOATING WHATSAPP BUTTON */}
      <a
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Gragab Agencies on WhatsApp"
        title="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(0,0,0,0.2)] transition-transform duration-300 hover:scale-110 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/40"
      >
        <WhatsAppIcon className="h-7 w-7" />
      </a>
    </>
  );
}
