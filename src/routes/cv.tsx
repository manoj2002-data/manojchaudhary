import { createFileRoute } from "@tanstack/react-router";

import { EuropassCV } from "@/components/cv/EuropassCV";

export const Route = createFileRoute("/cv")({
  head: () => ({
    meta: [
      { title: "CV — Manoj Chaudhary | Data Analyst" },
      {
        name: "description",
        content:
          "ATS-friendly European CV of Manoj Chaudhary, Data Analyst: BCA, ongoing MCA, Python, SQL, Power BI, work experience, CEFR languages and data projects.",
      },
      { property: "og:title", content: "CV — Manoj Chaudhary, Data Analyst" },
      {
        property: "og:description",
        content:
          "Curriculum vitae of Data Analyst Manoj Chaudhary — Aspiring M.Sc. Data Science & Analytics candidate.",
      },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: EuropassCV,
});
