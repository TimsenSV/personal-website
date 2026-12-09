// Builds the downloadable CV PDFs (English and German) from src/content/cv.ts and src/content/cv.de.ts.
// Usage: npm run cv:pdf
// Writes public/documents/<filename> for every entry in cvConfig.downloads.
// Needs Playwright with Chromium (npx playwright install chromium); it is not a project dependency.
// The PDFs are single-column with real text, standard headings and embedded TrueType fonts, so ATS parsers can read them.
import { createRequire } from 'node:module'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { fileURLToPath, pathToFileURL } from 'node:url'
import path from 'node:path'

const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const { cvConfig } = await import(pathToFileURL(path.join(repo, 'src/content/cv.ts')).href)
const { cvConfigDe } = await import(pathToFileURL(path.join(repo, 'src/content/cv.de.ts')).href)
const require = createRequire(import.meta.url)
const { chromium } = require('playwright')

const sources = { en: cvConfig, de: cvConfigDe }
const labels = {
  en: { title: 'CV', experience: 'Experience', earlier: 'Earlier experience', skills: 'Skills', languages: 'Languages', education: 'Education', certifications: 'Certifications', projects: 'Projects & community', idf: 'UX and design courses' },
  de: { title: 'Lebenslauf', experience: 'Berufserfahrung', earlier: 'Frühere Stationen', skills: 'Kenntnisse', languages: 'Sprachen', education: 'Ausbildung', certifications: 'Zertifikate', projects: 'Projekte & Engagement', idf: 'UX- und Designkurse' },
}
const website = { label: 'timsen.me', href: 'https://timsen.me/' }

const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const fontDir = path.join(repo, 'node_modules/@fontsource/dm-sans/files')
const ranges = { latin: 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD', 'latin-ext': 'U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF' }
const fontFaces = [400, 500, 600, 700].flatMap((w) => Object.entries(ranges).map(([set, range]) =>
  `  @font-face { font-family: 'DM Sans'; font-weight: ${w}; src: url('${pathToFileURL(path.join(fontDir, `dm-sans-${set}-${w}-normal.woff2`)).href}'); unicode-range: ${range}; }`)).join('\n')

const role = (r) => `
  <article class="role">
    <div class="role-head">
      <h3>${esc(r.title)}, <span class="org">${esc(r.organization)}</span></h3>
      <p class="meta">${r.location ? `${esc(r.location)} · ` : ''}${esc(r.period)}</p>
    </div>
    ${r.summary ? `<p class="role-summary">${esc(r.summary)}</p>` : ''}
    <ul>${r.highlights.map((h) => `<li>${h.label ? `<strong>${esc(h.label)}:</strong> ` : ''}${esc(h.text)}</li>`).join('')}</ul>
  </article>`

const entry = (e) => `
  <div class="entry">
    <div class="role-head">
      <h3>${esc(e.title)}, <span class="org">${esc(e.organization)}</span></h3>
      <p class="meta">${esc(e.period)}</p>
    </div>
    ${e.description ? `<p class="entry-desc">${esc(e.description)}</p>` : ''}
  </div>`

function render(lang) {
  const cv = sources[lang]
  const L = labels[lang]
  const idf = cv.certifications.filter((c) => c.organization === 'Interaction Design Foundation')
  const mainCerts = cv.certifications.filter((c) => c.organization !== 'Interaction Design Foundation')

  return `<!DOCTYPE html>
<html lang="${lang}"><head><meta charset="utf-8">
<title>${esc(cv.name)} - ${L.title}</title>
<style>
${fontFaces}
  @page { size: A4; margin: 14mm 16mm 13mm; }
  :root { --ink: #15171c; --muted: #5d6472; --blue: #3159f5; --line: #e3e6ec; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font: 9.2pt/1.42 'DM Sans', sans-serif; color: var(--ink); font-variant-numeric: tabular-nums; }
  a { color: inherit; text-decoration: none; }
  header { padding-bottom: 12pt; border-bottom: 1px solid var(--line); }
  h1 { font-size: 25pt; line-height: 1.05; font-weight: 600; letter-spacing: -.02em; }
  h1 .dot { display: inline-block; width: 6pt; height: 6pt; margin-left: 2pt; border-radius: 50%; background: var(--blue); }
  .headline { margin-top: 5pt; font-size: 11pt; font-weight: 500; }
  .contact { margin-top: 5pt; color: var(--muted); font-size: 8.6pt; }
  .contact span + span::before { content: '·'; margin: 0 6pt; color: #a6acb8; }
  .summary { margin-top: 9pt; color: #2b2f38; }
  section { margin-top: 11pt; }
  h2 { font-size: 8.6pt; font-weight: 700; letter-spacing: .02em; text-transform: uppercase; color: var(--blue); padding-bottom: 4pt; border-bottom: 1px solid var(--line); margin-bottom: 6pt; break-after: avoid; }
  h4 { font-size: 7.8pt; font-weight: 700; letter-spacing: .02em; text-transform: uppercase; color: var(--muted); margin: 12pt 0 6pt; break-after: avoid; }
  .role + .role { margin-top: 10pt; }
  .role-head { display: flex; justify-content: space-between; align-items: baseline; gap: 12pt; }
  h3 { font-size: 9.8pt; font-weight: 600; }
  h3 .org { color: var(--blue); font-weight: 600; }
  .meta { flex: none; color: var(--muted); font-size: 8.4pt; white-space: nowrap; }
  .role-summary, .entry-desc { color: var(--muted); margin-top: 1pt; }
  ul { margin-top: 4pt; padding-left: 11pt; }
  li { margin-top: 2.5pt; break-inside: avoid; }
  li::marker { color: var(--blue); }
  .entry { break-inside: avoid; }
  .entry + .entry { margin-top: 5pt; }
  dl { display: grid; grid-template-columns: 108pt 1fr; gap: 2.5pt 10pt; }
  dt { font-weight: 600; }
  dd { color: #2b2f38; }
  .cols { display: grid; grid-template-columns: 1fr 1fr; gap: 0 22pt; }
  .compact .entry + .entry { margin-top: 5pt; }
  .keep { break-inside: avoid; }
</style></head>
<body>
  <header>
    <h1>${esc(cv.name)}<span class="dot" aria-hidden="true"></span></h1>
    <p class="headline">${esc(cv.headline)}</p>
    <p class="contact"><span>${esc(cv.location)}</span><span><a href="mailto:${esc(cv.email)}">${esc(cv.email)}</a></span><span><a href="${website.href}">${website.label}</a></span><span><a href="${esc(cv.linkedin)}">${esc(cv.linkedin.replace(/^https:\/\/(www\.)?|\/$/g, ''))}</a></span></p>
    <p class="summary">${esc(cv.summary)}</p>
  </header>

  <section>
    <h2>${L.experience}</h2>
    ${cv.experience.map(role).join('')}
    <div class="keep">
      <h4>${L.earlier}</h4>
      ${cv.earlier.map(role).join('')}
    </div>
  </section>

  <section>
    <h2>${L.skills}</h2>
    <dl>${cv.skills.map((g) => `<dt>${esc(g.group)}</dt><dd>${g.items.map(esc).join(', ')}</dd>`).join('')}
      <dt>${L.languages}</dt><dd>${cv.languages.map((l) => `${esc(l.name)} (${esc(lang === 'en' ? l.level.toLowerCase() : l.level)})`).join(', ')}</dd>
    </dl>
  </section>

  <section>
    <h2>${L.education}</h2>
    ${cv.education.map(entry).join('')}
  </section>

  <section>
    <h2>${L.certifications}</h2>
    ${mainCerts.map((c) => entry({ title: c.title, organization: c.organization, period: c.period })).join('')}
    ${idf.length ? entry({ title: L.idf, organization: 'Interaction Design Foundation', period: `${Math.min(...idf.map((c) => +c.period))} - ${Math.max(...idf.map((c) => +c.period))}`, description: idf.map((c) => c.title).join(', ') + '.' }) : ''}
  </section>

  <section class="compact">
    <h2>${esc(L.projects)}</h2>
    ${cv.projects.map(entry).join('')}
  </section>
</body></html>`
}

const work = mkdtempSync(path.join(tmpdir(), 'cv-pdf-'))
const browser = await chromium.launch()
try {
  for (const file of cvConfig.downloads) {
    if (!sources[file.language]) throw new Error(`No CV content for language "${file.language}"`)
    const htmlPath = path.join(work, `${file.language}.html`)
    writeFileSync(htmlPath, render(file.language))
    const page = await browser.newPage()
    await page.goto(pathToFileURL(htmlPath).href)
    await page.evaluate(() => globalThis.document.fonts.ready)
    const out = path.join(repo, 'public', file.src)
    await page.pdf({ path: out, format: 'A4', preferCSSPageSize: true, printBackground: true, tagged: true })
    await page.close()
    console.log(`wrote ${path.relative(repo, out)}`)
  }
} finally {
  await browser.close()
  rmSync(work, { recursive: true, force: true })
}
