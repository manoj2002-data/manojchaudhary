/**
 * ============================================================
 *  EDIT YOUR DETAILS HERE
 *  Everything personal on the site (contact links, WhatsApp,
 *  photo, texts in English and German) lives in this one file.
 * ============================================================
 */
// Bundled with the site (ES import) so the photo works on any host: Lovable, Vercel, GitHub Pages.
import portraitImg from "@/assets/manoj-portrait.jpg";

export type Lang = "en" | "de";

export const siteConfig = {
  name: "Manoj Chaudhary",
  initials: "MC",

  /** Profile photo shown at the top of the homepage. Replace with your own image URL or import. */
  portraitUrl: portraitImg,

  /** Real WhatsApp number (confirmed by Manoj), international format, digits only. */
  whatsappNumber: "918956496988",
  /** How the number is shown on the CV. */
  whatsappDisplay: "+91 89564 96988",
  whatsappMessage: "Hello Manoj, I saw your portfolio and would like to get in touch.",

  /** Real email (confirmed by Manoj). Contact form messages go here. */
  email: "manojchaudhary2.data@gmail.com",

  /** Current city (confirmed by Manoj). */
  location: "Pune, India",
  /** Real GitHub (confirmed by Manoj). */
  github: { label: "github.com/manoj2002-data", url: "https://github.com/manoj2002-data" },
  /** LinkedIn profile — set to { label, url } to show it on the site; null hides it. */
  linkedin: null as { label: string; url: string } | null,

  copyrightYear: 2026,
} as const;

/** Builds a wa.me link: keeps only digits from the number and URL-encodes the message. */
export function buildWhatsAppLink(number: string, message?: string): string {
  const digits = number.replace(/\D/g, "");
  const base = `https://wa.me/${digits}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/** Site pages. Each one has its own route file under src/routes. */
export const navItems = [
  { key: "about", to: "/about" },
  { key: "skills", to: "/skills" },
  { key: "projects", to: "/projects" },
  { key: "timeline", to: "/timeline" },
  { key: "contact", to: "/contact" },
] as const;

export type NavKey = (typeof navItems)[number]["key"];
export type SkillId = "python" | "sql" | "excel" | "powerbi" | "german" | "analytics";
export type ServiceId = "bi" | "modeling" | "policy";
export type ProjectId = "noc" | "scholarship" | "debt";

export interface SiteContent {
  nav: Record<NavKey, string>;
  langHint: string;
  menu: string;
  hero: {
    subtitleRole: string;
    subtitlePlace: string;
    description: string;
    location: string;
    viewCv: string;
    hireMe: string;
    skillTag: string;
    portraitAlt: string;
  };
  intro: { title: string; body: string }[];
  skills: { title: string; items: { id: SkillId; title: string; description: string }[] };
  services: { title: string; items: { id: ServiceId; title: string; description: string }[] };
  projects: {
    title: string;
    githubButton: string;
    demoButton: string;
    items: {
      id: ProjectId;
      title: string;
      badge: string;
      githubUrl: string;
      demoUrl: string | null;
    }[];
  };
  contact: {
    title: string;
    location: string;
    email: string;
    connect: string;
  };
  footer: { heading: string; line: string[] };
}

export const content: Record<Lang, SiteContent> = {
  en: {
    nav: {
      about: "About",
      skills: "Skills",
      projects: "Projects",
      timeline: "Timeline",
      contact: "Contact",
    },
    langHint: "German to English | English to German",
    menu: "Menu",
    hero: {
      subtitleRole: "Data Analyst",
      subtitlePlace: "Aspiring Master's Candidate in Data Science & Analytics",
      description: "BCA Graduate • Turning Raw Data into Actionable Business & Research Insights",
      location: "Based in Nepal • Open to European Universities, Roles & Remote Freelancing",
      viewCv: "View CV",
      hireMe: "Work With Me",
      skillTag: "Data Analyst • Python • Power BI • SQL",
      portraitAlt: "Portrait of Manoj Chaudhary",
    },
    intro: [
      {
        title: "Who I Am",
        body: "I am Manoj Chaudhary, a Data Analyst and BCA graduate from Dhangadhi, Nepal. Combining Python, SQL, Excel, and Power BI while actively learning German, I turn raw operational and research data into clear, actionable insights.",
      },
      {
        title: "My Journey",
        body: "Built a strong computer applications foundation (BCA), drove reporting and process improvements in family retail operations, am currently building beginner German language skills, and am advancing toward a Master's degree in Data Science & Analytics in Europe.",
      },
      {
        title: "My Goal",
        body: "To pursue graduate studies and scholarships in Europe while delivering reliable BI dashboards, predictive modeling, and research data analysis for international teams and freelance clients.",
      },
    ],
    skills: {
      title: "Skills & Expertise",
      items: [
        { id: "python", title: "Python", description: "Data Analysis, Automation, Pandas" },
        { id: "sql", title: "SQL", description: "Queries, Joins, Data Modeling" },
        { id: "excel", title: "Excel", description: "Pivot Tables, Dashboards, VLOOKUP" },
        { id: "powerbi", title: "Power BI", description: "Dashboards, DAX, Visualization" },
        {
          id: "german",
          title: "Data Cleaning & Prep",
          description: "Wrangling, Validation, Quality Assurance",
        },
        { id: "analytics", title: "Data Analytics", description: "Insights, ETL, Reporting" },
      ],
    },
    services: {
      title: "Services & Collaboration",
      items: [
        {
          id: "bi",
          title: "BI & Interactive Dashboards",
          description: "Power BI, KPI tracking, executive reporting",
        },
        {
          id: "modeling",
          title: "Data Cleaning & Predictive Modeling",
          description: "Python, SQL, statistical forecasting",
        },
        {
          id: "policy",
          title: "Academic & Policy Data Analysis",
          description: "Research datasets, survey analysis, visualizations",
        },
      ],
    },
    projects: {
      title: "Projects",
      githubButton: "View on GitHub",
      demoButton: "Live Demo",
      items: [
        {
          id: "noc",
          title: "Nepal NOC Data Analysis",
          badge: "Data Analysis",
          githubUrl: "https://github.com/manoj2002-data/nepal-noc-data-analysis",
          demoUrl: "https://huggingface.co/spaces/Manoj2058/nepal-noc-data-analysis",
        },
        {
          id: "scholarship",
          title: "Scholarship Tracker",
          badge: "Scholarships",
          githubUrl: "https://github.com/manoj2002-data/nepal-scholarship-tracker",
          demoUrl: "https://nepal-scholarship-tracker-rrfo9ar7ucjmap3u485pps.streamlit.app/",
        },
        {
          id: "debt",
          title: "Debt Calculator",
          badge: "Calculator",
          githubUrl: "https://github.com/manoj2002-data/debt-repayment-calculator",
          demoUrl: "https://debt-repayment-calculator-5vvoes2xw7dx5cozohs6wa.streamlit.app/",
        },
      ],
    },
    contact: {
      title: "Contact Me",
      location: "Location",
      email: "Email",
      connect: "Connect",
    },
    footer: {
      heading: "Proudly Nepali — Building Data Solutions for a Global Stage",
      line: [
        "Aspiring Data Science & Analytics Master's Student",
        "Open to Global Data Analytics Opportunities",
      ],
    },
  },

  de: {
    nav: {
      about: "Über mich",
      skills: "Fähigkeiten",
      projects: "Projekte",
      timeline: "Werdegang",
      contact: "Kontakt",
    },
    langHint: "Deutsch zu Englisch | Englisch zu Deutsch",
    menu: "Menü",
    hero: {
      subtitleRole: "Datenanalyst",
      subtitlePlace: "Angehender Master-Kandidat in Data Science & Analytics",
      description:
        "BCA-Absolvent • Rohdaten in fundierte Geschäfts- und Forschungserkenntnisse verwandeln",
      location: "Ansässig in Nepal • Offen für europäische Hochschulen, Stellen & Freelancing",
      viewCv: "Lebenslauf ansehen",
      hireMe: "Zusammenarbeiten",
      skillTag: "Datenanalyst • Python • Power BI • SQL",
      portraitAlt: "Porträt von Manoj Chaudhary",
    },
    intro: [
      {
        title: "Wer ich bin",
        body: "Ich bin Manoj Chaudhary, Datenanalyst und BCA-Absolvent aus Dhangadhi, Nepal. Mit Python, SQL, Excel und Power BI sowie aktivem Deutschlernen verwandle ich Rohdaten in klare, umsetzbare Erkenntnisse.",
      },
      {
        title: "Mein Weg",
        body: "Aufbauend auf meinem BCA-Studium habe ich Reporting-Prozesse im Familienbetrieb verbessert, baue derzeit Grundkenntnisse in Deutsch auf und bereite mich auf ein Masterstudium in Data Science & Analytics in Europa vor.",
      },
      {
        title: "Mein Ziel",
        body: "Ein Masterstudium und Stipendien in Europa zu verfolgen und gleichzeitig BI-Dashboards, prädiktive Modelle und Forschungsdatenanalysen für internationale Teams und Auftraggeber zu liefern.",
      },
    ],
    skills: {
      title: "Fähigkeiten & Expertise",
      items: [
        { id: "python", title: "Python", description: "Datenanalyse, Automatisierung, Pandas" },
        { id: "sql", title: "SQL", description: "Abfragen, Joins, Datenmodellierung" },
        { id: "excel", title: "Excel", description: "Pivot-Tabellen, Dashboards, SVERWEIS" },
        { id: "powerbi", title: "Power BI", description: "Dashboards, DAX, Visualisierung" },
        {
          id: "german",
          title: "Datenbereinigung & -aufbereitung",
          description: "Wrangling, Validierung, Qualitätssicherung",
        },
        { id: "analytics", title: "Datenanalyse", description: "Erkenntnisse, ETL, Reporting" },
      ],
    },
    services: {
      title: "Leistungen & Zusammenarbeit",
      items: [
        {
          id: "bi",
          title: "BI & interaktive Dashboards",
          description: "Power BI, KPI-Tracking, Management-Reporting",
        },
        {
          id: "modeling",
          title: "Datenbereinigung & Prognosemodelle",
          description: "Python, SQL, statistische Prognosen",
        },
        {
          id: "policy",
          title: "Akademische & Policy-Datenanalyse",
          description: "Forschungsdaten, Umfrageanalysen, Visualisierungen",
        },
      ],
    },
    projects: {
      title: "Projekte",
      githubButton: "Auf GitHub ansehen",
      demoButton: "Live-Demo",
      items: [
        {
          id: "noc",
          title: "Nepal-NOC-Datenanalyse",
          badge: "Datenanalyse",
          githubUrl: "https://github.com/manoj2002-data/nepal-noc-data-analysis",
          demoUrl: "https://huggingface.co/spaces/Manoj2058/nepal-noc-data-analysis",
        },
        {
          id: "scholarship",
          title: "Stipendien-Tracker",
          badge: "Stipendien",
          githubUrl: "https://github.com/manoj2002-data/nepal-scholarship-tracker",
          demoUrl: "https://nepal-scholarship-tracker-rrfo9ar7ucjmap3u485pps.streamlit.app/",
        },
        {
          id: "debt",
          title: "Schuldenrechner",
          badge: "Rechner",
          githubUrl: "https://github.com/manoj2002-data/debt-repayment-calculator",
          demoUrl: "https://debt-repayment-calculator-5vvoes2xw7dx5cozohs6wa.streamlit.app/",
        },
      ],
    },
    contact: {
      title: "Kontakt",
      location: "Standort",
      email: "E-Mail",
      connect: "Vernetzen",
    },
    footer: {
      heading: "Stolz auf Nepal — Datenlösungen für eine globale Bühne",
      line: [
        "Angehender Master-Student in Data Science & Analytics",
        "Offen für globale Datenanalyse-Möglichkeiten",
      ],
    },
  },
};
