import { ChevronDown, Download, MapPin } from 'lucide-react'
import type { CvConfig, CvEntry, CvRole } from '../content/cv'
import { assetUrl } from '../lib/links'
import { ExternalLink } from './ExternalLink'

function Role({ role }: { role: CvRole }) {
  return <article className="cv-role">
    <header className="cv-role-head">
      <h5>{role.title}<span className="cv-role-org">, {role.organization}</span></h5>
      <p className="cv-role-meta">{role.location && <>{role.location} · </>}<time>{role.period}</time></p>
    </header>
    {role.summary && <p className="cv-role-summary">{role.summary}</p>}
    <ul className="cv-highlights">
      {role.highlights.map(item => <li key={item.text}>{item.label && <strong>{item.label}: </strong>}{item.text}</li>)}
    </ul>
  </article>
}

function Entries({ entries }: { entries: CvEntry[] }) {
  return <ol className="cv-entries">
    {entries.map(entry => <li key={`${entry.organization}-${entry.title}`}>
      <span className="cv-entry-period">{entry.period}</span>
      <div><h5>{entry.title}</h5><p className="cv-organization">{entry.organization}</p>{entry.description && <p className="cv-description">{entry.description}</p>}</div>
    </li>)}
  </ol>
}

function Collection({ title, entries }: { title: string; entries: CvEntry[] }) {
  return <details className="cv-collection"><summary><span>{title}</span><span className="cv-count">{entries.length}</span><ChevronDown size={17} aria-hidden="true"/></summary><Entries entries={entries}/></details>
}

export function CvDetail({ config }: { config: CvConfig }) {
  return <article className="cv-detail">
    <header className="cv-header">
      <div className="cv-heading-row"><span className="cv-label">Curriculum vitae</span><div className="cv-actions">
        <ExternalLink href={config.linkedin}>LinkedIn</ExternalLink>
        {config.downloads.length > 0 && <div className="cv-downloads">{config.downloads.map((file, index) =>
          <a key={file.src} className={`button ${index === 0 ? 'primary' : 'secondary'} cv-download`} href={assetUrl(file.src)} download={file.filename} type="application/pdf" hrefLang={file.language} aria-label={`Download ${file.label}, PDF`}><Download size={16} aria-hidden="true"/><span lang={file.language}>{file.label}</span></a>)}
        </div>}
      </div></div>
      <h3>{config.name}<span>.</span></h3>
      <p className="cv-headline">{config.headline}</p>
      <p className="cv-location"><MapPin size={14} aria-hidden="true"/>{config.location}</p>
      <p className="cv-summary">{config.summary}</p>
    </header>
    <section className="cv-section" aria-labelledby="cv-experience"><h4 id="cv-experience"><span>01</span> Experience</h4>
      {config.experience.map(role => <Role role={role} key={role.organization}/>)}
      {config.earlier.length > 0 && <div className="cv-earlier">
        <h5 className="cv-earlier-title">Earlier experience</h5>
        {config.earlier.map(role => <Role role={role} key={role.organization}/>)}
      </div>}
    </section>
    <section className="cv-section" aria-labelledby="cv-education"><h4 id="cv-education"><span>02</span> Education</h4>
      <Entries entries={config.education}/>
      <Collection title="Projects & community" entries={config.projects}/>
      <Collection title="Certifications" entries={config.certifications}/>
    </section>
    <section className="cv-section" aria-labelledby="cv-skills"><h4 id="cv-skills"><span>03</span> Skills & languages</h4>
      <dl className="cv-skill-groups">{config.skills.map(group => <div key={group.group}><dt>{group.group}</dt><dd><ul className="cv-skills">{group.items.map(skill => <li key={skill}>{skill}</li>)}</ul></dd></div>)}</dl>
      <dl className="cv-languages">{config.languages.map(language => <div key={language.name}><dt>{language.name}</dt><dd>{language.level}</dd></div>)}</dl>
    </section>
    <p className="cv-source">Updated <time dateTime={config.updatedAt}>{new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'UTC' }).format(new Date(config.updatedAt))}</time></p>
  </article>
}
