/**
 * ============================================================
 *  ATS-FRIENDLY EUROPEAN CV CONTENT (English + German)
 *  Work bullets come from src/data/about.ts and projects from
 *  src/data/pages.ts, so the CV stays aligned with the site.
 *  Contact details come from `siteConfig` in src/data/portfolio.ts.
 * ============================================================
 */
import type { Lang } from "@/data/portfolio";

export interface CvEntry {
  period: string;
  title: string;
  place: string;
  details: string[];
}

export interface CvContent {
  docLabel: string;
  back: string;
  download: string;
  downloadHint: string;
  headline: string;
  labels: {
    address: string;
    phone: string;
    email: string;
    nationality: string;
    github: string;
    linkedin: string;
  };
  address: string;
  nationality: string;
  sections: {
    about: string;
    work: string;
    education: string;
    digital: string;
    languages: string;
    projects: string;
  };
  about: string;
  work: Omit<CvEntry, "details">;
  education: CvEntry[];
  digital: { group: string; items: string }[];
  languages: {
    items: { name: string; level: string }[];
  };
  projectsNote: string;
}

export const cvContent: Record<Lang, CvContent> = {
  en: {
    docLabel: "Curriculum Vitae",
    back: "Back to home",
    download: "Download / Print PDF",
    downloadHint: "Opens the print dialog — choose “Save as PDF” with A4 paper size.",
    headline: "Data Analyst | Aspiring M.Sc. Data Science & Analytics Candidate",
    labels: {
      address: "Location",
      phone: "Phone",
      email: "Email",
      nationality: "Nationality",
      github: "GitHub",
      linkedin: "LinkedIn",
    },
    address: "Pune, India",
    nationality: "Nepali",
    sections: {
      about: "Professional Profile",
      work: "Work Experience",
      education: "Education & Qualifications",
      digital: "Technical Skills",
      languages: "Languages (CEFR Standard)",
      projects: "Key Data Projects",
    },
    about:
      "Detail-oriented Data Analyst with a Bachelor of Computer Applications (BCA) degree and ongoing Master of Computer Applications (MCA) studies. Skilled in Python, SQL, Power BI, and Excel for data cleaning, ETL, statistical analysis, and interactive reporting. Experienced in digitizing retail operations and reducing manual reporting errors by 30%. Currently building German language foundations (A1 in progress) while targeting European Master's programs and international data analytics roles.",
    work: {
      period: "2024 – 2025",
      title: "Family Business Operations — Operations & Data Support",
      place: "Family Retail Business, Dhangadhi, Nepal",
    },
    education: [
      {
        period: "2025 – Present",
        title: "Master of Computer Applications (MCA) — Ongoing",
        place: "Sikkim Manipal University",
        details: ["SGPA 7.0", "Focus: Data Science, Analytics, Machine Learning"],
      },
      {
        period: "2025",
        title: "Lok Sewa Aayog (Public Service Commission) Technical Exam Preparation",
        place: "Nepal",
        details: [
          "Focused technical preparation for government IT and Computer Officer roles — computer architecture, database management, networking, and administrative systems",
        ],
      },
      {
        period: "2024",
        title: "Bachelor of Computer Applications (BCA)",
        place: "Rajkot, Gujarat, India",
        details: ["Final Grade: 70%", "Focus: Computer Science, Database Management, Programming"],
      },
    ],
    digital: [
      {
        group: "Programming & Databases",
        items: "Python (Pandas, Scikit-learn, automation), SQL (queries, joins, data modeling)",
      },
      {
        group: "BI & Analytics",
        items:
          "Power BI (dashboards, DAX), Excel (pivot tables, dashboards, VLOOKUP), ETL, Data Cleaning & Preparation, Validation, Quality Assurance",
      },
    ],
    languages: {
      items: [
        { name: "Nepali", level: "Native / C2" },
        { name: "English", level: "Fluent / C1" },
        { name: "Hindi", level: "Fluent / C1" },
        { name: "German", level: "Beginner / A1 (In Progress)" },
      ],
    },
    projectsNote: "Source code and reproducible analysis published at",
  },

  de: {
    docLabel: "Lebenslauf",
    back: "Zur Startseite",
    download: "PDF herunterladen / drucken",
    downloadHint: "Öffnet den Druckdialog — „Als PDF speichern“ im Format A4 wählen.",
    headline: "Datenanalyst | Angehender M.Sc. Data Science & Analytics Kandidat",
    labels: {
      address: "Standort",
      phone: "Telefon",
      email: "E-Mail",
      nationality: "Staatsangehörigkeit",
      github: "GitHub",
      linkedin: "LinkedIn",
    },
    address: "Pune, Indien",
    nationality: "Nepalesisch",
    sections: {
      about: "Kurzprofil",
      work: "Berufserfahrung",
      education: "Ausbildung & Qualifikationen",
      digital: "Technische Kenntnisse",
      languages: "Sprachkenntnisse (GER-Standard)",
      projects: "Ausgewählte Datenprojekte",
    },
    about:
      "Sorgfältiger Datenanalyst mit Abschluss in Bachelor of Computer Applications (BCA) und laufendem Masterstudium (MCA). Versiert in Python, SQL, Power BI und Excel für Datenbereinigung, ETL, statistische Analysen und interaktives Reporting. Erfahrung in der Digitalisierung von Einzelhandelsprozessen mit einer Reduzierung manueller Erfassungsfehler um 30 %. Derzeit im Aufbau von Deutschkenntnissen (A1 laufend) mit Fokus auf europäische Masterprogramme und internationale Datenanalyse-Rollen.",
    work: {
      period: "2024 – 2025",
      title: "Mitarbeit im Familienunternehmen — Betrieb & Datenunterstützung",
      place: "Familiärer Einzelhandel, Dhangadhi, Nepal",
    },
    education: [
      {
        period: "2025 – Heute",
        title: "Master of Computer Applications (MCA) — Laufend",
        place: "Sikkim Manipal University",
        details: ["SGPA 7,0", "Schwerpunkt: Data Science, Analytics, Machine Learning"],
      },
      {
        period: "2025",
        title: "Vorbereitung auf die Lok-Sewa-Aayog-Prüfung (Public Service Commission)",
        place: "Nepal",
        details: [
          "Technische Vorbereitung auf staatliche IT- und Computer-Officer-Stellen — Rechnerarchitektur, Datenbankmanagement, Netzwerke und Verwaltungssysteme",
        ],
      },
      {
        period: "2024",
        title: "Bachelor of Computer Applications (BCA)",
        place: "Rajkot, Gujarat, Indien",
        details: ["Abschlussnote: 70 %", "Schwerpunkt: Informatik, Datenbanken, Programmierung"],
      },
    ],
    digital: [
      {
        group: "Programmierung & Datenbanken",
        items:
          "Python (Pandas, Scikit-learn, Automatisierung), SQL (Abfragen, Joins, Datenmodellierung)",
      },
      {
        group: "BI & Analytik",
        items:
          "Power BI (Dashboards, DAX), Excel (Pivot-Tabellen, Dashboards, SVERWEIS), ETL, Datenbereinigung & -aufbereitung, Validierung, Qualitätssicherung",
      },
    ],
    languages: {
      items: [
        { name: "Nepali", level: "Muttersprache / C2" },
        { name: "Englisch", level: "Fließend / C1" },
        { name: "Hindi", level: "Fließend / C1" },
        { name: "Deutsch", level: "Anfänger / A1 (laufend)" },
      ],
    },
    projectsNote: "Quellcode und reproduzierbare Analysen verfügbar unter",
  },
};
