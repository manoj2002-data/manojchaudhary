/**
 * ============================================================
 *  ABOUT PAGE CONTENT — edit education, experience,
 *  certifications and languages here (English + German).
 *  The profile photo comes from `siteConfig.portraitUrl`
 *  in src/data/portfolio.ts.
 * ============================================================
 */
import type { Lang } from "@/data/portfolio";

export type EducationIcon = "graduation" | "document" | "certificate";
export type InterestIcon = "ml" | "bi" | "policy" | "modeling";
export type FlagCode = "np" | "in" | "gb" | "de";

export interface Certification {
  title: string;
  issuer: string;
  year: string;
  /** Optional link to a certificate image or verification page. */
  url?: string;
}

export interface AboutContent {
  pageTitle: string;
  name: string;
  route: string;
  intro: string;
  badges: { icon: "location" | "passport" | "target"; text: string }[];
  education: {
    title: string;
    items: { icon: EducationIcon; strip: string; heading: string; lines: string[] }[];
  };
  experience: {
    title: string;
    role: string;
    place: string;
    badge: string;
    bullets: string[];
  };
  academicInterests: {
    title: string;
    subtitle: string;
    items: { icon: InterestIcon; title: string; description: string }[];
  };
  certifications: { title: string; items: Certification[] };
  languages: {
    title: string;
    items: { flag: FlagCode; name: string; level: string; percent: number }[];
  };
  quote: { text: string; attribution: string };
  footerLine: string[];
}

/** Proficiency percentages are shared by both languages so they never drift apart. */
export const languageLevels: Record<FlagCode, number> = { np: 100, in: 95, gb: 90, de: 70 };

export const aboutContent: Record<Lang, AboutContent> = {
  en: {
    pageTitle: "About Me — Detailed",
    name: "Manoj Chaudhary — Data Analyst",
    route: "Dhangadhi, Nepal → Pune, India → Europe (Master's & Analytics)",
    intro:
      "I am Manoj Chaudhary, a Data Analyst from Dhangadhi, Nepal, currently based in Pune, India, with a Bachelor of Computer Applications (BCA) foundation and ongoing graduate study in Computer Applications (MCA). My core technical expertise spans Python, SQL, Excel, and Power BI—turning raw operational and public datasets into clear, reproducible insights that support decision-making. I am preparing to pursue a Master's degree in Data Science & Analytics in Europe, strengthening my academic profile with B2-certified German and hands-on business reporting experience. Alongside my graduate studies goal, I am available for data analytics roles, research collaborations, and remote freelance projects.",
    badges: [
      { icon: "location", text: "Based in: Pune, India" },
      { icon: "passport", text: "Nepali Passport Holder" },
      { icon: "target", text: "Target: Master's in Europe • Open to Roles" },
    ],
    education: {
      title: "Education — Detailed",
      items: [
        {
          icon: "graduation",
          strip: "BCA — 70% | 2024",
          heading: "Bachelor of Computer Applications",
          lines: [
            "RK University, Gujarat, India · 2024",
            "Focus: Computer Science, Database, Programming",
          ],
        },
        {
          icon: "document",
          strip: "MCA — SGPA 7.0 | 2026–2028",
          heading: "Master of Computer Applications",
          lines: [
            "Sikkim Manipal University · 2026–2028 (Ongoing)",
            "Focus: Data Science, Analytics, Machine Learning",
          ],
        },
        {
          icon: "certificate",
          strip: "Lok Sewa Aayog Preparation",
          heading: "Nepal Public Service Commission | 2025",
          lines: [
            "Nepal",
            "Technical Exam Preparation · Computer Fundamentals, Database Management & IT Systems",
          ],
        },
      ],
    },
    experience: {
      title: "Experience & Professional Development",
      role: "Family Business Operations",
      place: "Dhangadhi, Nepal | 2024–2025",
      badge: "Applied Operations & Data Analytics — Continuous Growth",
      bullets: [
        "Digitized daily financial ledgers, expense logs, and sales records using structured Excel workbooks, replacing manual paper-based tracking.",
        "Implemented systematic inventory tracking and reorder monitoring across retail stock lines, improving stock visibility and preventing routine shortages.",
        "Conducted monthly revenue, margin, and sales trend analysis to identify peak-demand periods and support data-backed purchasing decisions.",
        "Standardized reporting workflows and automated recurring summary tables through process optimization, cutting manual reporting errors by 30%.",
      ],
    },
    academicInterests: {
      title: "Academic & Research Interests",
      subtitle: "Core domains guiding my Master's goals and applied analytics work",
      items: [
        {
          icon: "ml",
          title: "Applied Machine Learning",
          description:
            "Building interpretable supervised models for real-world forecasting, classification, and decision support.",
        },
        {
          icon: "bi",
          title: "Business Intelligence",
          description:
            "Designing executive dashboards, KPI frameworks, and automated reporting pipelines in Power BI and SQL.",
        },
        {
          icon: "policy",
          title: "Public Policy Data",
          description:
            "Analyzing education, migration, mobility, and tourism datasets to surface evidence-based socioeconomic insights.",
        },
        {
          icon: "modeling",
          title: "Predictive Modeling",
          description:
            "Applying statistical analysis, feature engineering, and validation methods to evaluate trends and uncertainty.",
        },
      ],
    },
    // Add real certificates here later; the section shows cards automatically when this list is not empty.
    certifications: { title: "Certifications", items: [] },
    languages: {
      title: "Languages",
      items: [
        { flag: "np", name: "Nepali", level: "Native", percent: languageLevels.np },
        { flag: "in", name: "Hindi", level: "Fluent", percent: languageLevels.in },
        { flag: "gb", name: "English", level: "Fluent", percent: languageLevels.gb },
        { flag: "de", name: "German", level: "B2", percent: languageLevels.de },
      ],
    },
    quote: {
      text: "Proudly Nepali — building data solutions for a global stage. My goal is to deepen my analytical foundation through a Master's degree in Europe while contributing practical insight across research, business intelligence, and freelance analytics projects. I bring discipline, curiosity, and cross-cultural adaptability to every dataset and team.",
      attribution:
        "— Manoj Chaudhary, Data Analyst · Aspiring Master's Candidate in Data Science & Analytics",
    },
    footerLine: [
      "Aspiring Data Science & Analytics Master's Student",
      "Open to Global Data Analytics Opportunities",
    ],
  },

  de: {
    pageTitle: "Über mich — Ausführlich",
    name: "Manoj Chaudhary — Datenanalyst",
    route: "Dhangadhi, Nepal → Pune, Indien → Europa (Master & Datenanalyse)",
    intro:
      "Ich bin Manoj Chaudhary, ein Datenanalyst aus Dhangadhi, Nepal, derzeit wohnhaft in Pune, Indien, mit einem Abschluss in Bachelor of Computer Applications (BCA) und laufendem Masterstudium (MCA). Meine analytischen Schwerpunkte liegen in Python, SQL, Excel und Power BI — ich verwandle Rohdaten aus Wirtschaft und Gesellschaft in klare, belastbare Erkenntnisse. Mein Ziel ist ein Masterstudium in Data Science & Analytics in Europa, gestützt auf zertifizierte Deutschkenntnisse (B2) und praktische Erfahrung im Geschäftsreporting. Zudem stehe ich für Datenanalyse-Positionen, Forschungskooperationen und freiberufliche Remote-Projekte zur Verfügung.",
    badges: [
      { icon: "location", text: "Wohnort: Pune, Indien" },
      { icon: "passport", text: "Nepalesischer Reisepass" },
      { icon: "target", text: "Ziel: Master in Europa • Offen für Stellen" },
    ],
    education: {
      title: "Akademische Laufbahn — Ausführlich",
      items: [
        {
          icon: "graduation",
          strip: "BCA — 70 % | 2024",
          heading: "Bachelor of Computer Applications",
          lines: [
            "RK University, Gujarat, Indien · 2024",
            "Schwerpunkt: Informatik, Datenbanken, Programmierung",
          ],
        },
        {
          icon: "document",
          strip: "MCA — SGPA 7,0 | 2026–2028",
          heading: "Master of Computer Applications",
          lines: [
            "Sikkim Manipal University · 2026–2028 (laufend)",
            "Schwerpunkt: Data Science, Analytics, Machine Learning",
          ],
        },
        {
          icon: "certificate",
          strip: "Lok-Sewa-Aayog-Vorbereitung",
          heading: "Nepal Public Service Commission | 2025",
          lines: [
            "Nepal",
            "Technische Prüfungsvorbereitung · Computergrundlagen, Datenbankmanagement & IT-Systeme",
          ],
        },
      ],
    },
    experience: {
      title: "Berufserfahrung & Weiterentwicklung",
      role: "Mitarbeit im Familienunternehmen",
      place: "Dhangadhi, Nepal | 2024–2025",
      badge: "Angewandter Betrieb & Datenanalyse — Kontinuierliches Wachstum",
      bullets: [
        "Digitalisierung täglicher Finanzbücher, Ausgabenprotokolle und Verkaufsdaten in strukturierten Excel-Arbeitsmappen statt manueller Papierlisten.",
        "Aufbau einer systematischen Bestandsverfolgung und Nachbestellungsüberwachung zur besseren Transparenz und Vermeidung von Engpässen.",
        "Durchführung monatlicher Umsatz-, Margen- und Verkaufstrendanalysen zur Identifikation von Nachfragespitzen und fundierten Einkaufsentscheidungen.",
        "Standardisierung von Reporting-Prozessen und Automatisierung wiederkehrender Übersichtstabellen — Reduzierung manueller Erfassungsfehler um 30 %.",
      ],
    },
    academicInterests: {
      title: "Akademische & Forschungsinteressen",
      subtitle: "Kernbereiche für mein angestrebtes Masterstudium und angewandte Datenprojekte",
      items: [
        {
          icon: "ml",
          title: "Angewandtes Machine Learning",
          description:
            "Entwicklung interpretierbarer Modelle für Prognosen, Klassifikation und fundierte Entscheidungsunterstützung.",
        },
        {
          icon: "bi",
          title: "Business Intelligence",
          description:
            "Gestaltung von Dashboards, KPI-Systemen und automatisierten Reporting-Pipelines mit Power BI und SQL.",
        },
        {
          icon: "policy",
          title: "Public-Policy-Daten",
          description:
            "Auswertung von Bildungs-, Mobilitäts-, Tourismus- und Migrationsdaten für evidenzbasierte Erkenntnisse.",
        },
        {
          icon: "modeling",
          title: "Prädiktive Modellierung",
          description:
            "Einsatz statistischer Analysen, Feature Engineering und Validierungsmethoden zur Trendbewertung.",
        },
      ],
    },
    certifications: { title: "Zertifikate", items: [] },
    languages: {
      title: "Sprachen",
      items: [
        { flag: "np", name: "Nepali", level: "Muttersprache", percent: languageLevels.np },
        { flag: "in", name: "Hindi", level: "Fließend", percent: languageLevels.in },
        { flag: "gb", name: "Englisch", level: "Fließend", percent: languageLevels.gb },
        { flag: "de", name: "Deutsch", level: "B2", percent: languageLevels.de },
      ],
    },
    quote: {
      text: "Stolz auf Nepal — Datenlösungen für eine globale Bühne. Mein Ziel ist es, meine analytische Grundlage durch ein Masterstudium in Europa zu vertiefen und gleichzeitig praktische Erkenntnisse in Forschung, Business Intelligence und Freelance-Projekten einzubringen.",
      attribution:
        "— Manoj Chaudhary, Datenanalyst · Angehender Master-Kandidat in Data Science & Analytics",
    },
    footerLine: [
      "Angehender Master-Student in Data Science & Analytics",
      "Offen für globale Datenanalyse-Möglichkeiten",
    ],
  },
};
