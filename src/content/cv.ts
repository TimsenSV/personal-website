export interface CvHighlight {
  /** Optional product or theme the line belongs to, shown in bold. */
  label?: string
  text: string
}

export interface CvRole {
  title: string
  organization: string
  period: string
  location?: string
  summary?: string
  highlights: CvHighlight[]
}

export interface CvEntry {
  title: string
  organization: string
  period: string
  description?: string
}

export interface CvDownload {
  /** Visible button text. */
  label: string
  /** BCP 47 language of the document. */
  language: string
  src: string
  filename: string
}

export interface CvConfig {
  name: string
  headline: string
  location: string
  summary: string
  /** Downloadable PDFs, generated from this content with `npm run cv:pdf`. The first one is the primary button. */
  downloads: CvDownload[]
  /** Contact address, printed in the PDFs only. */
  email: string
  linkedin: string
  updatedAt: string
  experience: CvRole[]
  /** Student-era roles, shown compactly below the main experience. */
  earlier: CvRole[]
  education: CvEntry[]
  projects: CvEntry[]
  certifications: CvEntry[]
  skills: { group: string; items: string[] }[]
  languages: { name: string; level: string }[]
}

/** CV content for another language: the same structure, but the downloads live with the English config. */
export type CvContent = Omit<CvConfig, 'downloads'>

/** Curated CV in a recruiter-brief layout. Figures that are still open stay out of the text rather than being estimated.
 * The German PDF version lives in cv.de.ts; keep both in sync.
 */
export const cvConfig: CvConfig = {
  name: 'Tim Hoffmann',
  downloads: [
    { label: 'CV (EN)', language: 'en', src: 'documents/Tim-Hoffmann-CV.pdf', filename: 'Tim-Hoffmann-CV.pdf' },
    { label: 'Lebenslauf (DE)', language: 'de', src: 'documents/Tim-Hoffmann-Lebenslauf.pdf', filename: 'Tim-Hoffmann-Lebenslauf.pdf' },
  ],
  email: 'tim.hoffmann96@gmx.de',
  headline: 'Co-Founder & CPO @ shopvibes | Making AI useful, one feature at a time',
  location: 'Munich, Germany',
  summary: 'Co-founder and Chief Product Officer building AI-native B2B products. At shopvibes I lead a family of three AI products: shopvibes, showcase and backlane. I set product strategy and lead the team, while building and shipping hands-on. Before that, I stepped in as interim CEO, CPO and CTO for software spin-offs at REHAU New Ventures and co-founded a machine-learning spin-off project at Fraunhofer. Industries so far: retail and e-commerce, industrial manufacturing and corporate venture building.',
  linkedin: 'https://www.linkedin.com/in/timsenhoffmann/',
  updatedAt: '2026-12-09',
  experience: [
    {
      title: 'Co-Founder & Chief Product Officer', organization: 'shopvibes', period: '03/2023 - present', location: 'Munich',
      summary: 'B2B SaaS company with an AI product family for brands, retailers and marketplaces: shopvibes, showcase and backlane. 80+ customers, including Forte, Kettler, Zafferano and Hanse Home Collection.',
      highlights: [
        { text: 'Product leadership across the family: set vision, goals and strategy, own discovery and roadmap; lead a cross-functional team across product, design and engineering.' },
        { label: 'shopvibes', text: 'Shipped LLM pipelines that structure, enrich, translate and validate product data (PIM) for 110+ connected retailers and marketplaces: 500,000+ SKUs connected, 50,000+ AI product descriptions generated. Customer Möbel-Style cut listing cycles by 85% and entered 6 new countries in 12 months.' },
        { label: 'showcase', text: 'Took a generative AI studio for product images and videos from idea to launch in 2 weeks, with paying customers on launch day. Users now generate several thousand images and videos per week, without a photoshoot.' },
        { label: 'backlane', text: 'Launched a Model Context Protocol (MCP) server and AI agent that connects seller accounts on OTTO, Kaufland and Mirakl marketplaces such as home24 to Claude, ChatGPT and Cursor. Listed in the Claude connector directory; a NASDAQ-listed company signed up in the first week.' },
        { text: 'Lead by doing: build prototypes and ship features to production myself with AI coding agents (Claude Code, Codex, Cursor).' },
      ],
    },
    {
      title: 'Venture Architect, Product & Engineering', organization: 'REHAU New Ventures', period: '04/2022 - 04/2023', location: 'Munich',
      summary: 'Startup and venture-building unit of REHAU.',
      highlights: [
        { text: 'Guided 5 internal software spin-offs for construction and the trades as product sparring partner, stepping in as interim CEO, CPO or CTO while their teams were hired.' },
        { text: 'Coached venture teams and contributed to venture reporting for REHAU management.' },
      ],
    },
    {
      title: 'Co-Founder & Product Lead', organization: 'lunary.ai', period: '09/2020 - 03/2022', location: 'Augsburg',
      summary: 'Machine-learning spin-off project at Fraunhofer IGCV, funded by EXIST Research Transfer: an all-in-one data preparation platform for industrial model training, mainly for inline quality monitoring.',
      highlights: [
        { text: 'Built a product that closed the loop from capturing images and labelling defects and golden samples to data sets ready for model training.' },
        { text: 'Built and led a team of up to 9; owned backlog, roadmap and user- and data-informed product design.' },
        { text: 'Drove business model, sales materials, investor and customer conversations; part of the Fraunhofer AHEAD programme and the XPRENEURS accelerator at UnternehmerTUM (Technical University of Munich).' },
        { text: 'Before founding (2018 - 2020): UX/UI and human-machine interface design for carbon-fibre production; design and business development in the process-monitoring team.' },
      ],
    },
  ],
  earlier: [
    {
      title: 'Student Consultant & Managing Director Marketing', organization: 'ponte consult e.V.', period: '06/2016 - 03/2019', location: 'Ulm',
      highlights: [
        { text: 'IT consulting projects for German companies, including software testing, data migration and business process analysis for a financial institution.' },
        { text: 'Led marketing for the student consultancy as managing director (2017 - 2018).' },
      ],
    },
    {
      title: 'Competitive Intelligence Intern', organization: 'HENSOLDT', period: '09/2017 - 03/2018', location: 'Ulm',
      highlights: [
        { text: 'Market analysis, M&A support and opportunity reports for positioning products in international markets.' },
      ],
    },
  ],
  education: [
    { title: 'Leadership Talent Academy', organization: 'UnternehmerTUM', period: '2022', description: 'Scholarship from the Karl Schlecht Foundation.' },
    { title: 'Master’s in Business Development', organization: 'Hochschule Aalen', period: '2020', description: 'Thesis with Fraunhofer IGCV: roadmap development for B2B SaaS startups.' },
    { title: 'B.A. Information Management & Corporate Communication · BBA Business Information Technology', organization: 'Hochschule Neu-Ulm and Oulu University of Applied Sciences', period: '2019', description: 'Double degree.' },
  ],
  projects: [
    { title: 'Co-founder & organiser', organization: 'InnoWeekend', period: '2018 - 2020', description: 'Annual three-day startup event for students, mentors and local companies.' },
    { title: 'Team leader & co-organiser', organization: 'Polar Bear Pitching, Finland', period: '2017', description: 'Semi-finals of the pitching competition, responsible for more than 44 volunteers.' },
    { title: 'First prize with BricKIT', organization: 'Startup Weekend Oulu', period: '2017', description: 'Turning photos into 3D models and building instructions. The prize was a startup trip to Silicon Valley; after the Avanto accelerator programme, the team spent two months in Palo Alto.' },
    { title: 'Project lead, Pivo 2.0', organization: 'Demola with OP Financial Group, Finland', period: '2016 - 2017', description: 'Finance app concept; best Demola project, licensed by OP for partial implementation.' },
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
    { group: 'AI & automation', items: ['Generative AI', 'Large Language Models (LLMs)', 'AI agents', 'Model Context Protocol (MCP)', 'Workflow automation', 'Image generation', 'Machine learning'] },
    { group: 'Product', items: ['Product strategy', 'Roadmap', 'Product discovery', 'User research', 'Rapid prototyping', 'UX/UI design', 'Data-informed decisions'] },
    { group: 'Leadership', items: ['Product leadership', 'Cross-functional teams', 'Interim C-level roles', 'Venture building', 'Co-founding'] },
    { group: 'Domain', items: ['B2B SaaS', 'E-commerce & marketplaces', 'Industrial manufacturing', 'Corporate venture building', 'Product information management (PIM)'] },
    { group: 'Tools', items: ['Claude Code', 'Codex', 'Cursor', 'OpenRouter', 'fal.ai', 'GitHub', 'Linear', 'Figma', 'HubSpot', 'Retool'] },
  ],
  languages: [
    { name: 'German', level: 'Native' },
    { name: 'English', level: 'Full professional proficiency' },
  ],
}
