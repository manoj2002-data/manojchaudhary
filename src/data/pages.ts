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
  tags: string[];
  goal: string;
  outcome: string;
  description: string;
  demoUrl?: string;
  githubUrl?: string;
}

export interface TimelineItem {
  year: string;
  title: string;
  place?: string;
  subtitle?: string;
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
    statusBadge: string;
    liveStatusBadge: string;
    goalLabel: string;
    outcomeLabel: string;
    githubButton: string;
    demoButton: string;
    liveDemoButton: string;
    demoSoon: string;
    wipTitle: string;
    wipMessage: string;
    wipProfileButton: string;
    wipCloseButton: string;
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
          title: "Data Cleaning & Prep",
          tags: ["Wrangling", "Validation", "Quality Assurance"],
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
      subtitle: "Applied data analytics, BI dashboarding & research case studies (in progress)",
      statusBadge: "In Progress",
      liveStatusBadge: "Live",
      goalLabel: "Problem / Goal",
      outcomeLabel: "Key Outcome",
      githubButton: "GitHub Code",
      demoButton: "Coming Soon",
      liveDemoButton: "Live Demo",
      demoSoon: "This project is currently in active development",
      wipTitle: "Work in Progress",
      wipMessage:
        "Work in Progress: This project is currently under active development. The source code and live demo will be uploaded to my GitHub soon!",
      wipProfileButton: "Visit My GitHub Profile",
      wipCloseButton: "Close",
      noteBefore: "All project repositories and reproducible notebooks will be published on",
      noteAfter: ["Python", "SQL", "Power BI", "Streamlit"],
      items: [
        {
          id: "pune-rent",
          date: "Dec 2026",
          title: "Pune Rent Prediction",
          tech: "Python • Pandas • Streamlit • Regression",
          tags: ["Python", "Pandas", "Scikit-learn", "Streamlit"],
          goal: "Help renters and analysts estimate fair monthly apartment rent across Pune neighborhoods from noisy listing data.",
          outcome:
            "End-to-end regression pipeline with feature engineering, cross-validated error benchmarks (RMSE/MAE), and an interactive Streamlit estimator.",
          description:
            "Predictive analysis of residential rental prices across Pune neighborhoods using cleaned listing data.",
          demoUrl: "https://huggingface.co/spaces/Manoj2058/pune-rent-prediction",
          githubUrl: "https://github.com/manoj2002-data/pune-rent-prediction",
        },
        {
          id: "nepal-tourism",
          date: "Jan 2027",
          title: "Nepal Tourism Dashboard",
          tech: "Power BI • DAX • Excel",
          tags: ["Power BI", "DAX", "Excel", "SQL"],
          goal: "Track seasonal international arrivals, trekking demand, and regional tourism revenue in one decision-ready view.",
          outcome:
            "Multi-page interactive Power BI dashboard with YoY seasonality KPIs, regional drill-downs, and automated refresh-ready tables.",
          description:
            "Interactive dashboard tracking seasonal visitor arrivals, trekking routes, and tourism revenue trends in Nepal.",
          demoUrl: "https://huggingface.co/spaces/Manoj2058/NepalTourismDashboard",
          githubUrl: "https://github.com/manoj2002-data/Nepal-Tourism-Dashboard",
        },
        {
          id: "daad-scholarship",
          date: "Feb 2027",
          title: "DAAD Scholarship Analysis",
          tech: "SQL • Python • Visualization",
          tags: ["SQL", "Python", "Pandas", "Power BI"],
          goal: "Structure fragmented eligibility criteria, deadlines, and funding categories across German scholarship programs for applicants.",
          outcome:
            "Queryable SQL database and visual filter matrix comparing degree tracks, stipends, and application timelines.",
          description:
            "Exploratory analysis of eligibility criteria, deadlines, and funding categories across German scholarship programs.",
        },
        {
          id: "blocked-account",
          date: "March 2027",
          title: "Germany Blocked Account Cost Calculator",
          tech: "Excel • Power BI • Streamlit",
          tags: ["Excel", "Power BI", "Python", "Streamlit"],
          goal: "Give international students clear visibility into living expenses, monthly payouts, and FX sensitivity before relocating.",
          outcome:
            "Dynamic scenario calculator modeling deposit requirements, monthly cash flow, and currency conversion buffers.",
          description:
            "Interactive cost breakdown comparing living expenses, monthly payouts, and currency conversion scenarios.",
        },
        {
          id: "germany-transport",
          date: "March 2027",
          title: "Public Transport Analysis of Germany",
          tech: "SQL • Python • Power BI",
          tags: ["SQL", "Python", "Power BI", "ETL"],
          goal: "Evaluate punctuality trends, regional connectivity gaps, and ridership patterns across German public transit networks.",
          outcome:
            "Reproducible ETL workflow and comparative KPI scorecard highlighting delay hotspots and peak-hour bottlenecks.",
          description:
            "Data-driven look at punctuality, regional connectivity, and ridership patterns across German transit networks.",
        },
        {
          id: "nepali-students",
          date: "March 2027",
          title: "Nepali Students in Germany Sentiment",
          tech: "Python • NLP • Streamlit",
          tags: ["Python", "NLP", "Pandas", "Streamlit"],
          goal: "Synthesize qualitative experiences, common challenges, and practical advice shared by Nepali students studying in Germany.",
          outcome:
            "Topic-clustered sentiment report and interactive keyword explorer turning unstructured posts into structured guidance.",
          description:
            "Sentiment and topic analysis highlighting common experiences, challenges, and advice from Nepali students in Germany.",
        },
      ],
    },
    timeline: {
      title: "My Journey",
      subtitle: "From Dhangadhi, Nepal to European higher studies & global data analytics",
      items: [
        {
          year: "2024",
          title: "Bachelor of Computer Applications (BCA)",
          place: "Rajkot, Gujarat, India",
          detail: "Graduated with 70% — focus on computer science, databases, and programming",
        },
        {
          year: "2024–2025",
          title: "Family Business Operations",
          place: "Dhangadhi, Nepal",
          detail:
            "Financial record digitization, inventory tracking, sales trend analysis, and Excel reporting — cutting manual errors by 30%",
        },
        {
          year: "2025",
          title: "Lok Sewa Aayog (Public Service Commission) Exam Preparation",
          place: "Nepal",
          detail:
            "Focused technical preparation for government IT and Computer Officer roles—strengthening core fundamentals in computer architecture, database management, networking, and administrative systems",
        },
        {
          year: "2025–2026",
          title: "Technical Upskilling & MCA Foundation",
          place: "Sikkim Manipal University · Remote",
          detail:
            "Applied analytics growth in Python, SQL, Power BI, and graduate coursework in data science and machine learning",
        },
        {
          year: "2026",
          title: "European Higher Studies & Global Data Analytics",
          subtitle: "Targeting Master's Programs, Scholarships & International Data Roles",
          detail:
            "Pursuing advanced graduate studies in Europe while delivering data analytics, BI dashboarding, and freelance consulting projects.",
          goal: true,
        },
      ],
    },
    contact: {
      title: "Contact Me",
      subtitle: "Open to Data Science & Analytics Master's and Global Data Opportunities",
      location: "Location",
      email: "Email",
      phone: "Phone / WhatsApp",
      whatsappText: "Chat on WhatsApp",
      github: "GitHub",
      linkedin: "LinkedIn",
      availability: "Available for Data Analytics Opportunities",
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
          title: "Datenbereinigung & -aufbereitung",
          tags: ["Wrangling", "Validierung", "Qualitätssicherung"],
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
      subtitle: "Angewandte Datenanalyse, BI-Dashboards & Forschungsprojekte (in Arbeit)",
      statusBadge: "In Arbeit",
      liveStatusBadge: "Live",
      goalLabel: "Problem / Ziel",
      outcomeLabel: "Ergebnis",
      githubButton: "GitHub-Code",
      demoButton: "Demnächst verfügbar",
      liveDemoButton: "Live-Demo",
      demoSoon: "Dieses Projekt befindet sich derzeit in aktiver Entwicklung",
      wipTitle: "In Arbeit",
      wipMessage:
        "In Arbeit: Dieses Projekt befindet sich derzeit in aktiver Entwicklung. Der Quellcode und die Live-Demo werden bald auf meinem GitHub hochgeladen!",
      wipProfileButton: "Mein GitHub-Profil besuchen",
      wipCloseButton: "Schließen",
      noteBefore: "Alle Repositories und reproduzierbaren Notebooks erscheinen auf",
      noteAfter: ["Python", "SQL", "Power BI", "Streamlit"],
      items: [
        {
          id: "pune-rent",
          date: "Dez 2026",
          title: "Mietpreisprognose Pune",
          tech: "Python • Pandas • Streamlit • Regression",
          tags: ["Python", "Pandas", "Scikit-learn", "Streamlit"],
          goal: "Monatliche Wohnungsmieten in verschiedenen Stadtteilen von Pune aus unbereinigten Inseratsdaten realistisch schätzen.",
          outcome:
            "Regressions-Pipeline mit Feature Engineering, validierten Fehlerkennzahlen (RMSE/MAE) und interaktivem Streamlit-Rechner.",
          description:
            "Vorhersagemodell für Wohnungsmieten in verschiedenen Stadtteilen von Pune auf Basis bereinigter Daten.",
          demoUrl: "https://huggingface.co/spaces/Manoj2058/pune-rent-prediction",
          githubUrl: "https://github.com/manoj2002-data/pune-rent-prediction",
        },
        {
          id: "nepal-tourism",
          date: "Jan 2027",
          title: "Nepal-Tourismus-Dashboard",
          tech: "Power BI • DAX • Excel",
          tags: ["Power BI", "DAX", "Excel", "SQL"],
          goal: "Saisonale Besucherzahlen, Trekkingnachfrage und regionale Tourismuseinnahmen zentral auswerten.",
          outcome:
            "Mehrseitiges Power-BI-Dashboard mit Jahresvergleichs-KPIs, Drill-Downs und automatisiert aufbereiteten Tabellen.",
          description:
            "Interaktives Dashboard zu saisonalen Besucherzahlen, Trekkingrouten und Tourismuseinnahmen in Nepal.",
          demoUrl: "https://huggingface.co/spaces/Manoj2058/NepalTourismDashboard",
          githubUrl: "https://github.com/manoj2002-data/Nepal-Tourism-Dashboard",
        },
        {
          id: "daad-scholarship",
          date: "Feb 2027",
          title: "DAAD-Stipendienanalyse",
          tech: "SQL • Python • Visualisierung",
          tags: ["SQL", "Python", "Pandas", "Power BI"],
          goal: "Voraussetzungen, Fristen und Förderkategorien deutscher Stipendienprogramme strukturiert vergleichbar machen.",
          outcome:
            "Abfragbare SQL-Datenbank und visuelle Filtermatrix zum Vergleich von Studiengängen, Fördersätzen und Fristen.",
          description:
            "Auswertung von Voraussetzungen, Fristen und Förderkategorien deutscher Stipendienprogramme.",
        },
        {
          id: "blocked-account",
          date: "März 2027",
          title: "Sperrkonto-Kostenrechner Deutschland",
          tech: "Excel • Power BI • Streamlit",
          tags: ["Excel", "Power BI", "Python", "Streamlit"],
          goal: "Internationalen Studierenden transparente Szenarien zu Lebenshaltungskosten, Auszahlungen und Wechselkursen bieten.",
          outcome:
            "Dynamischer Szenariorechner für Einzahlungsbeträge, monatlichen Cashflow und Währungspuffer.",
          description:
            "Interaktiver Kostenvergleich für Lebenshaltungskosten, monatliche Auszahlungen und Wechselkurse.",
        },
        {
          id: "germany-transport",
          date: "März 2027",
          title: "ÖPNV-Analyse Deutschland",
          tech: "SQL • Python • Power BI",
          tags: ["SQL", "Python", "Power BI", "ETL"],
          goal: "Pünktlichkeit, regionale Anbindung und Fahrgastzahlen im deutschen Nahverkehr datenbasiert bewerten.",
          outcome:
            "Reproduzierbarer ETL-Workflow und KPI-Scorecard zur Identifikation von Verspätungsschwerpunkten.",
          description:
            "Datengetriebene Analyse von Pünktlichkeit, Verbindungen und Fahrgastzahlen im deutschen Nahverkehr.",
        },
        {
          id: "nepali-students",
          date: "März 2027",
          title: "Stimmung nepalesischer Studierender in Deutschland",
          tech: "Python • NLP • Streamlit",
          tags: ["Python", "NLP", "Pandas", "Streamlit"],
          goal: "Erfahrungen, Herausforderungen und praktische Tipps nepalesischer Studierender in Deutschland systematisch auswerten.",
          outcome:
            "Themen-geclusterter Sentiment-Bericht und interaktiver Stichwort-Explorer für unstrukturierte Beiträge.",
          description:
            "Stimmungs- und Themenanalyse über Erfahrungen, Herausforderungen und Tipps nepalesischer Studierender.",
        },
      ],
    },
    timeline: {
      title: "Mein Werdegang",
      subtitle: "Von Dhangadhi, Nepal zu europäischem Masterstudium & globaler Datenanalyse",
      items: [
        {
          year: "2024",
          title: "Bachelor of Computer Applications (BCA)",
          place: "Rajkot, Gujarat, Indien",
          detail: "Abschlussnote 70 % — Schwerpunkt Informatik, Datenbanken und Programmierung",
        },
        {
          year: "2024–2025",
          title: "Mitarbeit im Familienunternehmen",
          place: "Dhangadhi, Nepal",
          detail:
            "Digitalisierung von Finanzbüchern, Bestandskontrolle, Trendanalysen und Excel-Reporting — 30 % weniger manuelle Fehler",
        },
        {
          year: "2025",
          title: "Vorbereitung auf die Lok-Sewa-Aayog-Prüfung (Public Service Commission)",
          place: "Nepal",
          detail:
            "Gezielte technische Vorbereitung auf staatliche IT- und Computer-Officer-Stellen — Vertiefung der Grundlagen in Rechnerarchitektur, Datenbankmanagement, Netzwerken und Verwaltungssystemen",
        },
        {
          year: "2025–2026",
          title: "Fachliche Weiterbildung & MCA-Studium",
          place: "Sikkim Manipal University · Remote",
          detail:
            "Vertiefung in Python, SQL, Power BI sowie Master-Kurse in Data Science und Machine Learning",
        },
        {
          year: "2026",
          title: "Europäisches Masterstudium & globale Datenanalyse",
          subtitle: "Fokus auf Masterprogramme, Stipendien & internationale Datenrollen",
          detail:
            "Vorbereitung auf weiterführende Studien in Europa bei gleichzeitiger Umsetzung von Datenanalyse-, BI-Dashboard- und Freelance-Beratungsprojekten.",
          goal: true,
        },
      ],
    },
    contact: {
      title: "Kontakt",
      subtitle: "Offen für Masterprogramme in Data Science & Analytics und globale Datenrollen",
      location: "Standort",
      email: "E-Mail",
      phone: "Telefon / WhatsApp",
      whatsappText: "Auf WhatsApp schreiben",
      github: "GitHub",
      linkedin: "LinkedIn",
      availability: "Verfügbar für Datenanalyse-Möglichkeiten",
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
