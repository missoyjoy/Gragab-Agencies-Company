import { BUSINESS, COUNTIES, FAQS, NOT_FOUND, PAGES, SITE_URL } from "./site.js";

/* "/about/" and "/about" are the same page */
export const normalise = (path) => path.replace(/\/+$/, "") || "/";

/* Hosts serve /about from about/index.html, so the final address ends with a slash */
export const pageUrl = (path, base = SITE_URL) => base + (path === "/" ? "/" : `${path}/`);

export const getPage = (path) => PAGES[normalise(path)] ?? NOT_FOUND;

const esc = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function schemaFor(path) {
  const page = PAGES[path];
  const businessId = `${SITE_URL}/#business`;
  const abs = (p) => (SITE_URL ? { url: pageUrl(p) } : {});

  const graph = [
    {
      "@type": "GeneralContractor",
      "@id": businessId,
      name: BUSINESS.name,
      alternateName: BUSINESS.shortName,
      description: BUSINESS.description,
      ...abs("/"),
      ...(SITE_URL && {
        logo: `${SITE_URL}/logo-square-512.png`,
        image: `${SITE_URL}/og-image.jpg`,
      }),
      telephone: BUSINESS.phones,
      email: BUSINESS.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: BUSINESS.street,
        addressLocality: BUSINESS.city,
        postOfficeBoxNumber: BUSINESS.postalBox,
        postalCode: BUSINESS.postalCode,
        addressCountry: "KE",
      },
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "17:00",
      },
      foundingDate: BUSINESS.founded,
      founder: { "@type": "Person", name: BUSINESS.founder },
      areaServed: [
        { "@type": "Country", name: "Kenya" },
        ...COUNTIES.map(({ county }) => ({
          "@type": "AdministrativeArea",
          name: `${county} County, Kenya`,
        })),
      ],
      hasCredential: BUSINESS.nca.map(({ name, id }) => ({
        "@type": "EducationalOccupationalCredential",
        name,
        identifier: id,
        recognizedBy: { "@type": "Organization", name: "National Construction Authority, Kenya" },
      })),
      ...(BUSINESS.profiles.length && { sameAs: BUSINESS.profiles }),
    },
  ];

  if (path === "/") {
    graph.push({
      "@type": "WebSite",
      name: BUSINESS.shortName,
      ...abs("/"),
      publisher: { "@id": businessId },
    });
  }

  if (page.service) {
    graph.push({
      "@type": "Service",
      name: page.service,
      serviceType: page.service,
      description: page.description,
      ...abs(path),
      provider: { "@id": businessId },
      areaServed: { "@type": "Country", name: "Kenya" },
    });
  }

  if (path !== "/" && SITE_URL) {
    const trail = ["/", page.parent, path].filter(Boolean);
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: trail.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: PAGES[p].name,
        item: pageUrl(p),
      })),
    });
  }

  if (FAQS[path]) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: FAQS[path].map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
}

/* Used at build time: the <head> tags for one page */
export function renderHead(path) {
  const page = getPage(path);
  const found = Boolean(PAGES[path]);
  const tags = [
    `<title>${esc(page.title)}</title>`,
    `<meta name="description" content="${esc(page.description)}" />`,
  ];

  if (!found) {
    tags.push(`<meta name="robots" content="noindex" />`);
    return tags.join("\n    ");
  }

  tags.push(
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${esc(BUSINESS.shortName)}" />`,
    `<meta property="og:locale" content="en_KE" />`,
    `<meta property="og:title" content="${esc(page.title)}" />`,
    `<meta property="og:description" content="${esc(page.description)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`
  );

  if (SITE_URL) {
    tags.push(
      `<link rel="canonical" href="${pageUrl(path)}" />`,
      `<meta property="og:url" content="${pageUrl(path)}" />`,
      `<meta property="og:image" content="${SITE_URL}/og-image.jpg" />`,
      `<meta property="og:image:width" content="1200" />`,
      `<meta property="og:image:height" content="630" />`
    );
  }

  const json = JSON.stringify(schemaFor(path)).replace(/</g, "\\u003c");
  tags.push(`<script type="application/ld+json">${json}</script>`);
  return tags.join("\n    ");
}
