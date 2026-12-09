import type { CvContent } from './cv'

/** German CV content for the downloadable PDF (`npm run cv:pdf`). Mirrors cvConfig in cv.ts; keep both in sync. */
export const cvConfigDe: CvContent = {
  name: 'Tim Hoffmann',
  email: 'tim.hoffmann96@gmx.de',
  headline: 'Co-Founder & CPO @ shopvibes | KI nützlich machen, Feature für Feature',
  location: 'München, Deutschland',
  summary: 'Mitgründer und Chief Product Officer, der KI-native B2B-Produkte baut. Bei shopvibes verantworte ich eine Familie aus drei KI-Produkten: shopvibes, showcase und backlane. Ich setze die Produktstrategie und führe das Team, und baue dabei selbst mit bis in die Produktion. Davor war ich Interim-CEO, -CPO und -CTO für Software-Ausgründungen bei REHAU New Ventures und habe ein Machine-Learning-Ausgründungsprojekt am Fraunhofer mitgegründet. Branchen bisher: Handel und E-Commerce, industrielle Fertigung und Corporate Venture Building.',
  linkedin: 'https://www.linkedin.com/in/timsenhoffmann/',
  updatedAt: '2026-12-09',
  experience: [
    {
      title: 'Co-Founder & Chief Product Officer', organization: 'shopvibes', period: '03/2023 - heute', location: 'München',
      summary: 'B2B-SaaS-Unternehmen mit einer KI-Produktfamilie für Marken, Händler und Marktplätze: shopvibes, showcase und backlane. 80+ Kunden, darunter Forte, Kettler, Zafferano und Hanse Home Collection.',
      highlights: [
        { text: 'Produktverantwortung für die gesamte Familie: Vision, Ziele und Strategie setzen, Discovery und Roadmap verantworten; Führung eines funktionsübergreifenden Teams aus Produkt, Design und Engineering.' },
        { label: 'shopvibes', text: 'LLM-Pipelines entwickelt und ausgeliefert, die Produktdaten (PIM) strukturieren, anreichern, übersetzen und validieren, für 110+ angebundene Händler und Marktplätze: 500.000+ angebundene SKUs, 50.000+ KI-generierte Produktbeschreibungen. Kunde Möbel-Style verkürzte seine Listing-Zyklen um 85 % und erschloss 6 neue Länder in 12 Monaten.' },
        { label: 'showcase', text: 'Generatives KI-Studio für Produktbilder und -videos in 2 Wochen von der Idee zum Launch gebracht, mit zahlenden Kunden am Launch-Tag. Nutzer generieren inzwischen mehrere tausend Bilder und Videos pro Woche, ganz ohne Fotoshooting.' },
        { label: 'backlane', text: 'Model-Context-Protocol-Server (MCP) und KI-Agent gelauncht, der Verkäuferkonten auf OTTO, Kaufland und Mirakl-Marktplätzen wie home24 mit Claude, ChatGPT und Cursor verbindet. Gelistet im Claude-Connector-Verzeichnis; ein NASDAQ-notiertes Unternehmen registrierte sich in der ersten Woche.' },
        { text: 'Hands-on: Prototypen bauen und Features selbst in Produktion bringen, mit KI-Coding-Agents (Claude Code, Codex, Cursor).' },
      ],
    },
    {
      title: 'Venture Architect, Product & Engineering', organization: 'REHAU New Ventures', period: '04/2022 - 04/2023', location: 'München',
      summary: 'Startup- und Venture-Building-Einheit von REHAU.',
      highlights: [
        { text: '5 interne Software-Ausgründungen für Bau und Handwerk begleitet: als Produkt-Sparringspartner und als Interim-CEO, -CPO oder -CTO, während die Teams aufgebaut wurden.' },
        { text: 'Venture-Teams gecoacht und am Venture-Reporting für das REHAU-Management mitgewirkt.' },
      ],
    },
    {
      title: 'Co-Founder & Product Lead', organization: 'lunary.ai', period: '09/2020 - 03/2022', location: 'Augsburg',
      summary: 'Machine-Learning-Ausgründungsprojekt am Fraunhofer IGCV, gefördert durch EXIST-Forschungstransfer: eine All-in-one-Plattform zur Datenaufbereitung für industrielles Modelltraining, vor allem für die Inline-Qualitätsüberwachung.',
      highlights: [
        { text: 'Produkt aufgebaut, das den Kreislauf schloss: von der Bildaufnahme über das Labeln von Defekten und Golden Samples bis zu trainingsfertigen Datensätzen.' },
        { text: 'Team von bis zu 9 Personen aufgebaut und geführt; verantwortlich für Backlog, Roadmap und nutzer- und datengetriebenes Produktdesign.' },
        { text: 'Geschäftsmodell, Vertriebsunterlagen sowie Investoren- und Kundengespräche vorangetrieben; Teilnahme am Fraunhofer-AHEAD-Programm und am XPRENEURS-Accelerator der UnternehmerTUM (Technische Universität München).' },
        { text: 'Vor der Gründung (2018 - 2020): UX/UI- und HMI-Design (Mensch-Maschine-Schnittstellen) für die Carbonfaser-Produktion; Design und Business Development im Team Prozessüberwachung.' },
      ],
    },
  ],
  earlier: [
    {
      title: 'Studentischer Berater & Vorstand Marketing', organization: 'ponte consult e.V.', period: '06/2016 - 03/2019', location: 'Ulm',
      highlights: [
        { text: 'IT-Beratungsprojekte für deutsche Unternehmen, u. a. Softwaretests, Datenmigration und Geschäftsprozessanalyse für ein Finanzinstitut.' },
        { text: 'Leitung des Marketings der studentischen Unternehmensberatung als Vorstand (2017 - 2018).' },
      ],
    },
    {
      title: 'Praktikant Competitive Intelligence', organization: 'HENSOLDT', period: '09/2017 - 03/2018', location: 'Ulm',
      highlights: [
        { text: 'Marktanalysen, M&A-Unterstützung und Opportunity-Reports zur Positionierung von Produkten auf internationalen Märkten.' },
      ],
    },
  ],
  education: [
    { title: 'Leadership Talent Academy', organization: 'UnternehmerTUM', period: '2022', description: 'Stipendium der Karl Schlecht Stiftung.' },
    { title: 'Master Business Development', organization: 'Hochschule Aalen', period: '2020', description: 'Masterarbeit mit dem Fraunhofer IGCV: Roadmap-Entwicklung für B2B-SaaS-Startups.' },
    { title: 'B.A. Informationsmanagement und Unternehmenskommunikation · BBA Business Information Technology', organization: 'Hochschule Neu-Ulm und Oulu University of Applied Sciences', period: '2019', description: 'Doppelabschluss.' },
  ],
  projects: [
    { title: 'Mitgründer & Organisator', organization: 'InnoWeekend', period: '2018 - 2020', description: 'Jährliches dreitägiges Startup-Event für Studierende, Mentoren und lokale Unternehmen.' },
    { title: 'Teamleiter & Co-Organisator', organization: 'Polar Bear Pitching, Finnland', period: '2017', description: 'Halbfinale des Pitch-Wettbewerbs, verantwortlich für mehr als 44 Freiwillige.' },
    { title: 'Erster Platz mit BricKIT', organization: 'Startup Weekend Oulu', period: '2017', description: 'Aus Fotos werden 3D-Modelle und Bauanleitungen. Der Preis war eine Startup-Reise ins Silicon Valley; nach dem Avanto-Accelerator verbrachte das Team zwei Monate in Palo Alto.' },
    { title: 'Projektleitung Pivo 2.0', organization: 'Demola mit OP Financial Group, Finnland', period: '2016 - 2017', description: 'Konzept für eine Finanz-App; bestes Demola-Projekt, von OP für eine teilweise Umsetzung lizenziert.' },
  ],
  certifications: [
    { title: 'IBM AI Product Manager', organization: 'IBM', period: '2025' },
    { title: 'Career Essentials in Generative AI by Microsoft and LinkedIn', organization: 'Microsoft', period: '2023' },
    { title: 'Product-led Certification', organization: 'Mind the Product', period: '2023' },
    { title: 'Information Visualization: Getting Dashboards Right', organization: 'Interaction Design Foundation', period: '2019' },
    { title: 'Conducting Usability Testing', organization: 'Interaction Design Foundation', period: '2019' },
    { title: 'Web Design for Usability', organization: 'Interaction Design Foundation', period: '2018' },
    { title: 'Design Thinking: The Beginner’s Guide', organization: 'Interaction Design Foundation', period: '2018' },
    { title: 'User Experience: The Beginner’s Guide', organization: 'Interaction Design Foundation', period: '2018' },
  ],
  skills: [
    { group: 'KI & Automatisierung', items: ['Generative KI (GenAI)', 'Large Language Models (LLMs)', 'KI-Agenten', 'Model Context Protocol (MCP)', 'Workflow-Automatisierung', 'Bildgenerierung', 'Machine Learning'] },
    { group: 'Produkt', items: ['Produktstrategie', 'Roadmap', 'Product Discovery', 'User Research', 'Rapid Prototyping', 'UX/UI-Design', 'Datenbasierte Entscheidungen'] },
    { group: 'Führung', items: ['Produktführung', 'Funktionsübergreifende Teams', 'Interim-C-Level-Rollen', 'Venture Building', 'Gründung'] },
    { group: 'Branchen', items: ['B2B SaaS', 'E-Commerce & Marktplätze', 'Industrielle Fertigung', 'Corporate Venture Building', 'Produktinformationsmanagement (PIM)'] },
    { group: 'Tools', items: ['Claude Code', 'Codex', 'Cursor', 'OpenRouter', 'fal.ai', 'GitHub', 'Linear', 'Figma', 'HubSpot', 'Retool'] },
  ],
  languages: [
    { name: 'Deutsch', level: 'Muttersprache' },
    { name: 'Englisch', level: 'verhandlungssicher' },
  ],
}
