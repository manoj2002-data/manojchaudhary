import { Link } from "@tanstack/react-router";
import { ArrowLeft, Printer } from "lucide-react";
import type { ReactNode } from "react";

import { aboutContent } from "@/data/about";
import { cvContent, type CvEntry } from "@/data/cv";
import { pagesContent, projectsGithub } from "@/data/pages";
import { siteConfig } from "@/data/portfolio";
import { useLanguage } from "@/lib/language";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-6 first:mt-0">
      <h2 className="break-after-avoid border-b border-gray-900 pb-1 text-xs font-bold tracking-[0.1em] text-[#111827] uppercase">
        {title}
      </h2>
      <div className="mt-3 space-y-3.5">{children}</div>
    </section>
  );
}

function Entry({ period, title, place, details }: CvEntry) {
  return (
    <div className="break-inside-avoid">
      <p className="text-xs font-semibold tracking-wide text-gray-600">{period}</p>
      <h3 className="mt-0.5 text-[15px] leading-snug font-bold text-[#111827]">{title}</h3>
      <p className="text-[13.5px] font-medium text-gray-700">{place}</p>
      {details.length > 0 && (
        <ul className="mt-1.5 list-disc space-y-1 pl-5 text-[13.5px] leading-relaxed text-[#111827]">
          {details.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function EuropassCV() {
  const { lang } = useLanguage();
  const c = cvContent[lang];
  const work = aboutContent[lang].experience;
  const projects = pagesContent[lang].projects.items;

  return (
    <div className="flex-1 bg-neutral-100 px-4 py-8 sm:px-6 sm:py-10 print:bg-white print:p-0">
      {/* Toolbar (hidden when printing) */}
      <div className="mx-auto mb-5 flex max-w-[210mm] flex-wrap items-center justify-between gap-3 print:hidden">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#111827] transition-colors hover:text-gray-600"
        >
          <ArrowLeft className="size-4" />
          {c.back}
        </Link>
        <div className="flex flex-col items-end gap-1">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-md bg-[#111827] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-gray-800"
          >
            <Printer className="size-4" />
            {c.download}
          </button>
          <span className="text-xs text-gray-600">{c.downloadHint}</span>
        </div>
      </div>

      {/* Strict single-column ATS-friendly A4 CV sheet */}
      <article className="cv-sheet mx-auto max-w-[210mm] border border-gray-200 bg-white px-7 py-8 font-[Inter,Arial,sans-serif] text-[#111827] shadow-sm sm:px-11 sm:py-10 print:max-w-none print:border-0 print:p-0 print:shadow-none">
        {/* Header: personal info top-left, photo top-right (standard German/EU format) */}
        <header className="flex flex-col-reverse gap-5 border-b-2 border-[#111827] pb-5 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0 flex-1">
            <h1 className="text-3xl leading-tight font-bold tracking-tight text-[#111827]">
              {siteConfig.name}
            </h1>
            <p className="mt-1 text-[14px] font-semibold text-gray-700">{c.headline}</p>

            <div className="mt-3 space-y-1 text-[13px] leading-snug text-[#111827]">
              <p>
                <span className="font-semibold">{c.labels.address}:</span> {c.address}
                {" · "}
                <span className="font-semibold">{c.labels.nationality}:</span> {c.nationality}
              </p>
              <p>
                <span className="font-semibold">{c.labels.phone}:</span>{" "}
                <a href={`tel:+${siteConfig.whatsappNumber}`} className="hover:underline">
                  {siteConfig.whatsappDisplay}
                </a>
                {" · "}
                <span className="font-semibold">{c.labels.email}:</span>{" "}
                <a href={`mailto:${siteConfig.email}`} className="hover:underline">
                  {siteConfig.email}
                </a>
              </p>
              <p>
                <span className="font-semibold">{c.labels.github}:</span>{" "}
                <a
                  href={projectsGithub.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  {projectsGithub.label}
                </a>
                {siteConfig.linkedin && (
                  <>
                    {" · "}
                    <span className="font-semibold">{c.labels.linkedin}:</span>{" "}
                    <a
                      href={siteConfig.linkedin.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline"
                    >
                      {siteConfig.linkedin.label}
                    </a>
                  </>
                )}
              </p>
            </div>
          </div>

          <img
            src={siteConfig.portraitUrl}
            alt={siteConfig.name}
            className="h-32 w-28 shrink-0 border border-gray-300 object-cover object-[center_18%] sm:h-36 sm:w-28 print:h-[34mm] print:w-[27mm]"
          />
        </header>

        {/* Single-column ATS-parseable body */}
        <div className="mt-5">
          {/* 1. Professional Profile */}
          <Section title={c.sections.about}>
            <p className="text-[13.5px] leading-relaxed text-[#111827]">{c.about}</p>
          </Section>

          {/* 2. Work Experience */}
          <Section title={c.sections.work}>
            <Entry {...c.work} details={work.bullets} />
          </Section>

          {/* 3. Education & Qualifications */}
          <Section title={c.sections.education}>
            {c.education.map((e) => (
              <Entry key={`${e.period}-${e.title}`} {...e} />
            ))}
          </Section>

          {/* 4. Technical Skills */}
          <Section title={c.sections.digital}>
            <ul className="space-y-1.5 text-[13.5px] leading-relaxed text-[#111827]">
              {c.digital.map((d) => (
                <li key={d.group}>
                  <span className="font-semibold">{d.group}:</span> {d.items}
                </li>
              ))}
            </ul>
          </Section>

          {/* 5. Languages (CEFR Standard) */}
          <Section title={c.sections.languages}>
            <ul className="space-y-1 text-[13.5px] leading-relaxed text-[#111827]">
              {c.languages.items.map((l) => (
                <li key={l.name}>
                  <span className="font-semibold">{l.name}:</span> {l.level}
                </li>
              ))}
            </ul>
          </Section>

          {/* 6. Key Data Projects */}
          <Section title={c.sections.projects}>
            <p className="text-[12.5px] text-gray-600">
              {c.projectsNote}{" "}
              <a
                href={projectsGithub.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#111827] underline underline-offset-2"
              >
                {projectsGithub.label}
              </a>
            </p>
            <ul className="list-disc space-y-2 pl-5 text-[13.5px] leading-relaxed text-[#111827]">
              {projects.map((p) => (
                <li key={p.id} className="break-inside-avoid">
                  <span className="font-semibold">{p.title}</span>{" "}
                  <span className="text-gray-700">({p.tech})</span> — {p.outcome}
                </li>
              ))}
            </ul>
          </Section>
        </div>
      </article>
    </div>
  );
}
