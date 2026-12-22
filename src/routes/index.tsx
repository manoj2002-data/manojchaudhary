import { createFileRoute } from "@tanstack/react-router";

import { ContactSection } from "@/components/home/ContactSection";
import { Hero } from "@/components/home/Hero";
import { Introduction } from "@/components/home/Introduction";
import { ProjectsSection } from "@/components/home/ProjectsSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { SkillsSection } from "@/components/home/SkillsSection";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Manoj Chaudhary — Data Analyst | Master's Candidate & Analytics" },
      {
        name: "description",
        content:
          "Portfolio of Manoj Chaudhary, Data Analyst skilled in Python, SQL, Excel and Power BI — pursuing a Master's in Data Science & Analytics in Europe.",
      },
      { property: "og:title", content: "Manoj Chaudhary — Data Analyst Portfolio" },
      {
        property: "og:description",
        content:
          "Python • SQL • Excel • Power BI — open to European Master's programs, data roles and remote freelancing.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <Hero />
      <Introduction />
      <SkillsSection />
      <ProjectsSection />
      <ServicesSection />
      <ContactSection />
    </>
  );
}
