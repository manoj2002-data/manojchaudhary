import { BarChart3, GraduationCap, Sparkles } from "lucide-react";
import type { ComponentType } from "react";

import { Reveal } from "@/components/Reveal";
import type { ServiceId } from "@/data/portfolio";
import { useLanguage } from "@/lib/language";

const serviceIcons: Record<ServiceId, ComponentType<{ className?: string; strokeWidth?: number }>> = {
  bi: BarChart3,
  modeling: Sparkles,
  policy: GraduationCap,
};

export function ServicesSection() {
  const { t } = useLanguage();

  return (
    <section className="geo-pattern bg-forest px-5 py-12 lg:px-10">
      <h2 className="text-center text-3xl font-semibold text-gold md:text-4xl">
        {t.services.title}
      </h2>

      <ul className="mx-auto mt-8 grid max-w-6xl gap-5 md:grid-cols-3 lg:gap-6">
        {t.services.items.map((service, i) => {
          const Icon = serviceIcons[service.id];
          return (
            <li key={service.id} className="relative">
              {i === 0 && (
                <span
                  className="absolute top-1/2 -left-3.5 hidden size-2 -translate-y-1/2 rounded-full bg-gold md:block"
                  aria-hidden="true"
                />
              )}
              <span
                className="absolute top-1/2 -right-3.5 hidden size-2 -translate-y-1/2 rounded-full bg-gold md:block"
                aria-hidden="true"
              />
              <Reveal delay={i * 90} className="h-full">
                <div className="flex h-full flex-col rounded-md border border-gold/30 bg-sage px-5 py-5 text-center shadow-card transition-all duration-300 hover:-translate-y-1 hover:bg-gold-light hover:shadow-lift">
                  <div className="flex items-center justify-center gap-2.5">
                    <Icon className="size-6 shrink-0 text-gold-deep" strokeWidth={1.6} />
                    <h3 className="text-xl leading-tight font-semibold text-forest-deep">
                      {service.title}
                    </h3>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink/85">
                    {service.description}
                  </p>
                </div>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
