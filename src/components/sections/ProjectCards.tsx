import { CalendarClock, CheckCircle2, ExternalLink, Github, Target } from "lucide-react";

import { Reveal } from "@/components/Reveal";
import { pagesContent, projectsGithub } from "@/data/pages";
import { useLanguage } from "@/lib/language";

import { DarkSection } from "./DarkSection";

export function ProjectCards() {
  const { lang } = useLanguage();
  const p = pagesContent[lang].projects;

  return (
    <DarkSection title={p.title} subtitle={p.subtitle}>
      <ul className="mx-auto mt-12 grid max-w-6xl gap-6 md:grid-cols-2 lg:grid-cols-3">
        {p.items.map((project, i) => (
          <li key={project.id}>
            <Reveal delay={(i % 3) * 110} className="h-full">
              <article className="flex h-full flex-col rounded-lg border border-gold/50 bg-forest-deep/75 p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-lift">
                {/* Date badge floats so long titles wrap around it instead of overlapping. */}
                <div className="flow-root">
                  <span className="float-right mb-1 ml-3 inline-flex items-center gap-1 rounded-md bg-gold px-2.5 py-1 text-[13px] font-semibold whitespace-nowrap text-forest-deep">
                    <CalendarClock className="size-3.5" aria-hidden="true" />
                    {project.date}
                  </span>
                  <h2 className="text-2xl leading-tight font-semibold text-gold-light">
                    {project.title}
                  </h2>
                </div>

                {/* Tech stack tags */}
                <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Tech stack">
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded border border-gold/35 bg-forest/70 px-2 py-0.5 text-xs font-medium text-sage-text"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>

                {/* Problem / Goal */}
                <div className="mt-4">
                  <p className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-gold uppercase">
                    <Target className="size-3.5 shrink-0" aria-hidden="true" />
                    {p.goalLabel}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-cream/90">{project.goal}</p>
                </div>

                {/* Key Outcome / Metric */}
                <div className="mt-4 mb-5 rounded-md border border-gold/25 bg-forest/55 p-3">
                  <p className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-gold-light uppercase">
                    <CheckCircle2 className="size-3.5 shrink-0" aria-hidden="true" />
                    {p.outcomeLabel}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-cream/85">{project.outcome}</p>
                </div>

                {/* Action buttons: Live Demo & GitHub Code */}
                <div className="mt-auto grid grid-cols-2 gap-2.5">
                  {project.demoUrl ? (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 rounded-md border border-gold/60 bg-gold/10 px-3 py-2 text-[13px] font-semibold text-gold-light transition-colors hover:bg-gold/20"
                    >
                      <ExternalLink className="size-3.5 shrink-0" aria-hidden="true" />
                      {p.demoButton}
                    </a>
                  ) : (
                    <button
                      type="button"
                      disabled
                      title={p.demoSoon}
                      className="inline-flex cursor-not-allowed items-center justify-center gap-1.5 rounded-md border border-gold/30 bg-forest/40 px-3 py-2 text-[13px] font-semibold text-cream/60"
                    >
                      <ExternalLink className="size-3.5 shrink-0" aria-hidden="true" />
                      {p.demoButton}
                    </button>
                  )}
                  <a
                    href={projectsGithub.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-md bg-gold px-3 py-2 text-[13px] font-semibold text-forest-deep transition-colors hover:bg-gold-light"
                  >
                    <Github className="size-4 shrink-0" aria-hidden="true" />
                    {p.githubButton}
                  </a>
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>

      <p className="mx-auto mt-10 max-w-3xl text-center text-sm text-cream/85">
        {p.noteBefore}
        <span className="mx-2 text-gold" aria-hidden="true">
          •
        </span>
        <a
          href={projectsGithub.url}
          target="_blank"
          rel="noreferrer"
          className="font-medium text-gold-light underline-offset-4 hover:underline"
        >
          {projectsGithub.label}
        </a>
        {p.noteAfter.map((part) => (
          <span key={part}>
            <span className="mx-2 text-gold" aria-hidden="true">
              •
            </span>
            {part}
          </span>
        ))}
      </p>
    </DarkSection>
  );
}
