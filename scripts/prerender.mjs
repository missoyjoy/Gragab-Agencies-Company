/*
  Runs after `vite build`. Writes a finished HTML file for every page, plus
  robots.txt, sitemap.xml and llms.txt, so search engines and AI crawlers that do not
  run JavaScript can read the whole site.
*/
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const ssr = join(root, 'dist-ssr')

const { render, renderHead, pageUrl, BUSINESS, FAQS, PAGES, SITE_URL } = await import(
  pathToFileURL(join(ssr, 'entry-server.js')).href
)

if (SITE_URL && !/^https:\/\/[^/]+$/.test(SITE_URL)) {
  throw new Error(`SITE_URL must look like "https://www.example.co.ke", got "${SITE_URL}"`)
}

const HEAD = /<!--seo-->[\s\S]*?<!--\/seo-->/
const APP = '<div id="root"></div>'
const template = await readFile(join(dist, 'index.html'), 'utf8')
if (!HEAD.test(template) || !template.includes(APP)) {
  throw new Error('index.html must keep the <!--seo--> block and an empty <div id="root">')
}

async function writePage(path, file) {
  const html = template
    .replace(HEAD, () => renderHead(path))
    .replace(APP, () => `<div id="root">${render(path)}</div>`)
  await mkdir(dirname(join(dist, file)), { recursive: true })
  await writeFile(join(dist, file), html)
}

for (const path of Object.keys(PAGES)) {
  await writePage(path, join(path.slice(1), 'index.html'))
}
await writePage('/404', '404.html')

const link = (path) => (SITE_URL ? `[${PAGES[path].name}](${pageUrl(path)})` : PAGES[path].name)
await writeFile(
  join(dist, 'llms.txt'),
  [
    `# ${BUSINESS.name}`,
    `> ${BUSINESS.description}`,
    `- Address: ${BUSINESS.street}, ${BUSINESS.city}, Kenya\n- Phone: ${BUSINESS.phones.join(', ')}\n- Email: ${BUSINESS.email}`,
    `## Pages\n\n${Object.keys(PAGES).map((p) => `- ${link(p)}: ${PAGES[p].description}`).join('\n')}`,
    `## Questions and answers\n\n${Object.values(FAQS).flat().map(({ q, a }) => `### ${q}\n\n${a}`).join('\n\n')}`,
  ].join('\n\n') + '\n'
)

await writeFile(
  join(dist, 'robots.txt'),
  `User-agent: *\nAllow: /\n${SITE_URL ? `\nSitemap: ${SITE_URL}/sitemap.xml\n` : ''}`
)

if (SITE_URL) {
  const urls = Object.keys(PAGES).map((p) => `  <url><loc>${pageUrl(p)}</loc></url>`)
  await writeFile(
    join(dist, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`
  )
} else {
  console.warn('\n⚠ SITE_URL is empty in src/seo/site.js: no sitemap, canonical links or share images were made.\n')
}

await rm(ssr, { recursive: true, force: true })
console.log(`Prerendered ${Object.keys(PAGES).length} pages + 404.html`)
