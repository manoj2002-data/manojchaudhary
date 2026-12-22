/**
 * ============================================================
 *  PAGES CONTENT — Skills, Projects, Timeline, Contact (EN + DE)
 *  Reconstructed from the page components and tests so every route
 *  and the Europass CV share a single source of truth.
 * ============================================================
 */
import { siteConfig, type Lang, type SkillId } from "@/data/portfolio";

export const skillLevels: Record<SkillId, number> = {
  python: 90,
  sql: 85,
  excel: 95,
  powerbi: 80,
  german: 70,
  analytics: 85,
};

export const projectsGithub = siteConfig.github;

export interface SkillPageItem {
  id: SkillId;
  title: string;
  tags: string[];
}

export interface ProjectPageItem {
  id: string;
  date: string;
  title: string;
  tech: string;
  description: string;
}

export interface TimelineItem {
  year: string;
  title: string;
  place?: string;
  detail: string;
  goal?: boolean;
}

export interface PagesContent {
  skills: {
    title: string;
    subtitle: string;
    items: SkillPageItem[];
  };
  projects: {
    title: string;
    subtitle: string;
    githubButton: string;
    demoButton: string;
    noteBefore: string;
    noteAfter: string[];
    items: ProjectPageItem[];
  };
  timeline: {
    title: string;
    subtitle: string;
    items: TimelineItem[];
  };
  contact: {
    title: string;
    subtitle: string;
    location: string;
    email: string;
    phone: string;
    whatsappText: string;
    github: string;
    linkedin: string;
    availability: string;
    emailSubject: string;
    sendMessage: string;
    form: {
      title: string;
      name: string;
      namePlaceholder: string;
      email: string;
      emailPlaceholder: string;
      message: string;
      messagePlaceholder: string;
      sendHint: string;
      emailApp: string;
      copyEmail: string;
      copied: string;
      errors: {
        name: string;
        email: string;
        message: string;
      };
    };
  };
}

export const pagesContent: Record<Lang, PagesContent> = {
  en: {
    skills: {
      title: "Skills & Expertise",
      subtitle: "Tools and competencies for data & process analysis",
      items: [
        {
          id: "python",
          title: "Python",
          tags: ["Data Analysis", "Automation", "Pandas"],
        },
        {
          id: "sql",
          title: "SQL",
          tags: ["Queries", "Joins", "Data Modeling"],
        },
        {
          id: "excel",
          title: "Excel",
          tags: ["Pivot Tables", "Dashboards", "VLOOKUP"],
        },
        {
          id: "powerbi",
          title: "Power BI",
          tags: ["Dashboards", "DAX", "Visualization"],
        },
        {
          id: "german",
          title: "German B2",
          tags: ["Goethe B2 Certified", "Business Ready"],
        },
        {
          id: "analytics",
          title: "Data Analytics",
          tags: ["Insights", "ETL", "Reporting"],
        },
      ],
    },
    projects: {
      title: "Projects",
      subtitle: "Upcoming data analytics & visualization portfolio",
      githubButton: "View on GitHub",
      demoButton: "Coming soon",
      noteBefore: "All upcoming code repositories will be published on",
      noteAfter: ["Python", "SQL", "Excel", "Power BI"],
      items: [
        {
          id: "pune-rent",
          date: "Dec 2026",
          title: "Pune Rent Prediction",
          tech: "Python • Pandas • Regression",
          description:
            "Predictive analysis of residential rental prices across Pune neighborhoods using cleaned listing data.",
        },
        {
          id: "nepal-tourism",
          date: "Jan 2027",
          title: "Nepal Tourism Dashboard",
          tech: "Power BI • DAX • Excel",
          description:
            "Interactive dashboard tracking seasonal visitor arrivals, trekking routes, and tourism revenue trends in Nepal.",
        },
        {
          id: "daad-scholarship",
          date: "Feb 2027",
          title: "DAAD Scholarship Analysis",
          tech: "SQL • Python • Visualization",
          description:
            "Exploratory analysis of eligibility criteria, deadlines, and funding categories across German scholarship programs.",
        },
        {
          id: "blocked-account",
          date: "March 2027",
          title: "Germany Blocked Account Cost Calculator",
          tech: "Excel • Power BI • Modeling",
          description:
            "Interactive cost breakdown comparing living expenses, monthly payouts, and currency conversion scenarios.",
        },
        {
          id: "germany-transport",
          date: "March 2027",
          title: "Public Transport Analysis of Germany",
          tech: "SQL • Python • Power BI",
          description:
            "Data-driven look at punctuality, regional connectivity, and ridership patterns across German transit networks.",
        },
        {
          id: "nepali-students",
          date: "March 2027",
          title: "Nepali Students in Germany Sentiment",
          tech: "Python • NLP • Reporting",
          description:
            "Sentiment and topic analysis highlighting common experiences, challenges, and advice from Nepali students in Germany.",
        },
      ],
    },
    timeline: {
      title: "My Journey",
      subtitle: "From Dhangadhi, Nepal to Ausbildung in Germany",
      items: [
        {
          year: "2024",
          title: "Bachelor of Computer Applications (BCA)",
          place: "Dhangadhi, Nepal",
          detail: "Graduated with 70% — focus on computer science, databases, and programming",
        },
        {
          year: "2024–2025",
          title: "Family Business Operations",
          place: "Dhangadhi, Nepal",
          detail: "Operations, inventory tracking, and Excel reporting support for family retail business",
        },
        {
          year: "2025",
          title: "Goethe-Zertifikat B2 (German)",
          place: "Goethe-Institut · Pune, India",
          detail: "Certified German proficiency at B2 level for work and training in Germany",
        },
        {
          year: "2026",
          title: "Master of Computer Applications (MCA)",
          place: "Sikkim Manipal University",
          detail: "Ongoing (2026–2028) — focus on data science, analytics, and machine learning",
        },
        {
          year: "2028",
          title: "Ausbildung Fachinformatiker Daten- und Prozessanalyse",
          place: "Germany",
          detail: "Goal: Class of 2028 in Germany",
          goal: true,
        },
      ],
    },
    contact: {
      title: "Contact Me",
      subtitle: "Open to Ausbildung opportunities for Class of 2028",
      location: "Location",
      email: "Email",
      phone: "Phone / WhatsApp",
      whatsappText: "Chat on WhatsApp",
      github: "GitHub",
      linkedin: "LinkedIn",
      availability: "Available for Ausbildung Germany 2028",
      emailSubject: "Inquiry from Portfolio — Manoj Chaudhary",
      sendMessage: "Send Message",
      form: {
        title: "Write a Message",
        name: "Name",
        namePlaceholder: "Your name",
        email: "Email",
        emailPlaceholder: "you@example.com",
        message: "Message",
        messagePlaceholder: "Hello Manoj, ...",
        sendHint: "Opens Gmail in a new tab with your message pre-filled.",
        emailApp: "Or open in your default email app",
        copyEmail: "Copy email",
        copied: "Copied!",
        errors: {
          name: "Please enter your name.",
          email: "Please enter a valid email address.",
          message: "Please write a message.",
        },
      },
    },
  },
  de: {
    skills: {
      title: "Fähigkeiten & Expertise",
      subtitle: "Werkzeuge und Kompetenzen für Daten- und Prozessanalyse",
      items: [
        {
          id: "python",
          title: "Python",
          tags: ["Datenanalyse", "Automatisierung", "Pandas"],
        },
        {
          id: "sql",
          title: "SQL",
          tags: ["Abfragen", "Joins", "Datenmodellierung"],
        },
        {
          id: "excel",
          title: "Excel",
          tags: ["Pivot-Tabellen", "Dashboards", "SVERWEIS"],
        },
        {
          id: "powerbi",
          title: "Power BI",
          tags: ["Dashboards", "DAX", "Visualisierung"],
        },
        {
          id: "german",
          title: "Deutsch B2",
          tags: ["Goethe-Zertifikat B2", "Berufstauglich"],
        },
        {
          id: "analytics",
          title: "Datenanalyse",
          tags: ["Erkenntnisse", "ETL", "Reporting"],
        },
      ],
    },
    projects: {
      title: "Projekte",
      subtitle: "Geplantes Portfolio für Datenanalyse & Visualisierung",
      githubButton: "Auf GitHub ansehen",
      demoButton: "Demnächst",
      noteBefore: "Alle kommenden Repositories erscheinen auf",
      noteAfter: ["Python", "SQL", "Excel", "Power BI"],
      items: [
        {
          id: "pune-rent",
          date: "Dez 2026",
          title: "Mietpreisprognose Pune",
          tech: "Python • Pandas • Regression",
          description:
            "Vorhersagemodell für Wohnungsmieten in verschiedenen Stadtteilen von Pune auf Basis bereinigter Daten.",
        },
        {
          id: "nepal-tourism",
          date: "Jan 2027",
          title: "Nepal-Tourismus-Dashboard",
          tech: "Power BI • DAX • Excel",
          description:
            "Interaktives Dashboard zu saisonalen Besucherzahlen, Trekkingrouten und Tourismuseinnahmen in Nepal.",
        },
        {
          id: "daad-scholarship",
          date: "Feb 2027",
          title: "DAAD-Stipendienanalyse",
          tech: "SQL • Python • Visualisierung",
          description:
            "Auswertung von Voraussetzungen, Fristen und Förderkategorien deutscher Stipendienprogramme.",
        },
        {
          id: "blocked-account",
          date: "März 2027",
          title: "Sperrkonto-Kostenrechner Deutschland",
          tech: "Excel • Power BI • Modellierung",
          description:
            "Interaktiver Kostenvergleich für Lebenshaltungskosten, monatliche Auszahlungen und Wechselkurse.",
        },
        {
          id: "germany-transport",
          date: "März 2027",
          title: "ÖPNV-Analyse Deutschland",
          tech: "SQL • Python • Power BI",
          description:
            "Datengetriebene Analyse von Pünktlichkeit, Verbindungen und Fahrgastzahlen im deutschen Nahverkehr.",
        },
        {
          id: "nepali-students",
          date: "März 2027",
          title: "Stimmung nepalesischer Studierender in Deutschland",
          tech: "Python • NLP • Reporting",
          description:
            "Stimmungs- und Themenanalyse über Erfahrungen, Herausforderungen und Tipps nepalesischer Studierender.",
        },
      ],
    },
    timeline: {
      title: "Mein Werdegang",
      subtitle: "Von Dhangadhi, Nepal zur Ausbildung in Deutschland",
      items: [
        {
          year: "2024",
          title: "Bachelor of Computer Applications (BCA)",
          place: "Dhangadhi, Nepal",
          detail: "Abschlussnote 70 % — Schwerpunkt Informatik, Datenbanken und Programmierung",
        },
        {
          year: "2024–2025",
          title: "Mitarbeit im Familienunternehmen",
          place: "Dhangadhi, Nepal",
          detail: "Betrieb, Bestandskontrolle und Excel-Reporting im Einzelhandel der Familie",
        },
        {
          year: "2025",
          title: "Goethe-Zertifikat B2 (Deutsch)",
          place: "Goethe-Institut · Pune, Indien",
          detail: "Zertifizierte Deutschkenntnisse auf Niveau B2 für Arbeit und Ausbildung",
        },
        {
          year: "2026",
          title: "Master of Computer Applications (MCA)",
          place: "Sikkim Manipal University",
          detail: "Laufend (2026–2028) — Schwerpunkt Data Science, Analytics und Machine Learning",
        },
        {
          year: "2028",
          title: "Ausbildung Fachinformatiker Daten- und Prozessanalyse",
          place: "Deutschland",
          detail: "Ziel: Ausbildungsjahrgang 2028 in Deutschland",
          goal: true,
        },
      ],
    },
    contact: {
      title: "Kontakt",
      subtitle: "Offen für Ausbildungsangebote zum Jahrgang 2028",
      location: "Standort",
      email: "E-Mail",
      phone: "Telefon / WhatsApp",
      whatsappText: "Auf WhatsApp schreiben",
      github: "GitHub",
      linkedin: "LinkedIn",
      availability: "Verfügbar für die Ausbildung in Deutschland 2028",
      emailSubject: "Anfrage über das Portfolio — Manoj Chaudhary",
      sendMessage: "Nachricht senden",
      form: {
        title: "Nachricht schreiben",
        name: "Name",
        namePlaceholder: "Ihr Name",
        email: "E-Mail",
        emailPlaceholder: "sie@beispiel.de",
        message: "Nachricht",
        messagePlaceholder: "Hallo Manoj, ...",
        sendHint: "Öffnet Gmail in einem neuen Tab mit vorausgefüllter Nachricht.",
        emailApp: "Oder in Ihrer Standard-E-Mail-App öffnen",
        copyEmail: "E-Mail kopieren",
        copied: "Kopiert!",
        errors: {
          name: "Bitte geben Sie Ihren Namen ein.",
          email: "Bitte geben Sie eine gültige E-Mail-Adresse ein.",
          message: "Bitte schreiben Sie eine Nachricht.",
        },
      },
    },
  },
};
