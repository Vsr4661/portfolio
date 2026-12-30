import { BriefcaseBusiness } from "lucide-react";
import { experience } from "@/data/profile";
import { Reveal } from "@/components/ui/reveal";
import { Tag } from "@/components/ui/tag";

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="shell scroll-mt-20 py-14 lg:py-20">
      <Reveal>
        <p className="eyebrow">Work beyond personal projects</p>
        <h2 id="experience-title" className="display mt-2 text-4xl uppercase sm:text-5xl">
          Experience
        </h2>
        <p className="mt-3 max-w-2xl text-muted">
          Building real products, collaborating with teams and shipping software.
        </p>
      </Reveal>

      <ol className="mt-8 grid gap-4 lg:grid-cols-[1.5fr_1fr]">
        {experience.map((item, index) => (
          <Reveal
            as="li"
            key={item.organisation}
            delay={index * 0.06}
            className={`relative isolate overflow-hidden rounded-lg bg-surface p-5 ring-1 ring-ink/5 sm:p-6 ${index === 0 ? "lg:row-span-2" : ""}`}
          >
            {index === 0 && (
              <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(65%_75%_at_100%_0%,rgb(229_9_20/0.17),transparent_65%)]" />
            )}
            <p className="flex items-center gap-2 text-sm font-semibold text-accent-ink">
              <BriefcaseBusiness aria-hidden className="size-4" />
              {item.organisation}
            </p>
            <h3 className={`mt-2 font-bold ${index === 0 ? "text-2xl sm:text-3xl" : "text-lg"}`}>
              {item.role}
            </h3>
            <p className="mt-1 text-sm text-muted">
              {item.period} · {item.location}
            </p>
            <ul className="mt-5 space-y-3 text-sm leading-relaxed text-ink/85 sm:text-base">
              {item.points.map((point) => (
                <li key={point} className="flex gap-2.5">
                  <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            {item.stack && (
              <ul aria-label="Technologies" className="mt-6 flex flex-wrap gap-2 border-t border-line/60 pt-5">
                {item.stack.map((technology) => (
                  <li key={technology}><Tag tone="outline">{technology}</Tag></li>
                ))}
              </ul>
            )}
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
