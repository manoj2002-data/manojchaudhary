import { BarChart3, BrainCircuit, Landmark, TrendingUp } from "lucide-react";

import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { aboutContent, type InterestIcon } from "@/data/about";
import { useLanguage } from "@/lib/language";

const interestIcons: Record<InterestIcon, typeof BrainCircuit> = {
  ml: BrainCircuit,
  bi: BarChart3,
  policy: Landmark,
  modeling: TrendingUp,
};

export function AcademicInterests() {
  const { lang } = useLanguage();
  const { title, subtitle, items } = aboutContent[lang].academicInterests;

  return (
    <section className="geo-pattern bg-forest px-5 py-12 lg:px-10">
      <div className="mx-auto max-w-6xl">
        <SectionHeading tone="gold">{title}</SectionHeading>
        <p className="mx-auto mt-2 max-w-2xl text-center text-base font-medium text-cream/90">
          {subtitle}
        </p>

        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, i) => {
            const Icon = interestIcons[item.icon];
            return (
              <li key={item.icon}>
                <Reveal delay={i * 80} className="h-full">
                  <article className="flex h-full flex-col rounded-lg border border-gold/50 bg-forest-deep/75 p-5 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-lift">
                    <span className="flex size-11 items-center justify-center rounded-md bg-icon-tile text-gold-light">
                      <Icon className="size-6" strokeWidth={1.6} aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 text-lg leading-snug font-semibold text-gold-light">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-cream/85">{item.description}</p>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
