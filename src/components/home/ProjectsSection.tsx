import { Calculator, ChartColumnIncreasing, ExternalLink, Github, GraduationCap } from "lucide-react";

import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/button";
import type { ProjectId } from "@/data/portfolio";
import { useLanguage } from "@/lib/language";

const projectIcons = {
  noc: ChartColumnIncreasing,
  scholarship: GraduationCap,
  debt: Calculator,
};

export function ProjectsSection() {
  const { t } = useLanguage();
  return (
    <section id="projects" className="scroll-mt-20 bg-cream px-5 py-14 lg:px-10">
      <h2 className="text-center text-3xl font-semibold text-forest-deep md:text-4xl">
        {t.projects.title}
      </h2>

      <div className="mx-auto mt-10 grid max-w-6xl gap-8 md:grid-cols-3 lg:gap-12">
        {t.projects.items.map((project, i) => (
          <Reveal key={project.id} delay={i * 110}>
            <article className="group relative flex h-full flex-col rounded-md border border-gold/45 bg-ivory shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift">
              <span className="absolute -top-2.5 right-4 z-10 rounded bg-gold px-3 py-0.5 text-sm font-semibold text-forest-deep shadow-card">
                {project.badge}
              </span>
              <div className="mx-4 mt-2 flex aspect-[16/7] items-center justify-center overflow-hidden rounded-t-sm bg-forest text-gold">
                {(() => {
                  const Icon = projectIcons[project.id as ProjectId];
                  return <Icon className="size-12" strokeWidth={1.5} aria-hidden="true" />;
                })()}
              </div>
              <div className="flex flex-1 flex-col px-5 pt-4 pb-5">
                <h3 className="text-2xl font-semibold text-forest-deep">{project.title}</h3>
                <div className="mt-auto flex flex-wrap gap-2 pt-5">
                  <Button asChild size="sm" className="bg-gold text-forest-deep hover:bg-gold-light">
                    <a href={project.githubUrl} target="_blank" rel="noreferrer">
                      <Github aria-hidden="true" />
                      {t.projects.githubButton}
                    </a>
                  </Button>
                  {project.demoUrl ? (
                    <Button asChild size="sm" variant="outline" className="border-forest/25 text-forest-deep">
                      <a href={project.demoUrl} target="_blank" rel="noreferrer">
                        <ExternalLink aria-hidden="true" />
                        {t.projects.demoButton}
                      </a>
                    </Button>
                  ) : (
                    <Button type="button" size="sm" variant="outline" disabled className="border-forest/25">
                      <ExternalLink aria-hidden="true" />
                      {t.projects.demoButton}
                    </Button>
                  )}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
