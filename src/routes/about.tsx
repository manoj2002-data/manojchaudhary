import { createFileRoute } from "@tanstack/react-router";

import { AboutHero } from "@/components/about/AboutHero";
import { AcademicInterests } from "@/components/about/AcademicInterests";
import { Certifications } from "@/components/about/Certifications";
import { Education } from "@/components/about/Education";
import { Experience } from "@/components/about/Experience";
import { Languages } from "@/components/about/Languages";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Me — Manoj Chaudhary, Data Analyst" },
      {
        name: "description",
        content:
          "Manoj Chaudhary's academic and professional profile: BCA graduate, Python, SQL & Power BI analyst, Goethe B2, pursuing a Master's in Data Science & Analytics in Europe.",
      },
      { property: "og:title", content: "About Me — Manoj Chaudhary" },
      {
        property: "og:description",
        content:
          "Education, experience, research interests and languages of Data Analyst Manoj Chaudhary — open to European Master's programs, roles and freelancing.",
      },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <AboutHero />
      <Education />
      <Experience />
      <AcademicInterests />
      <Certifications />
      <Languages />
    </>
  );
}
