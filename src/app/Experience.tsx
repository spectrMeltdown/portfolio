import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { experience } from "@/content/portfolio";

export function Experience() {
  return (
    <section
      id="experience"
      className="container-page scroll-mt-24 py-20 md:py-28"
    >
      <SectionHeading
        eyebrow="Experience"
        title="Where the work happened."
        description="Roles across enterprise systems, ERP customization and product development."
      />

      <ol className="mt-12 flex flex-col gap-4">
        {experience.map((entry, index) => (
          <Reveal
            as="li"
            key={`${entry.company}-${entry.period}`}
            delay={index * 0.05}
          >
            <article className="relative rounded-2xl border border-border bg-card/50 p-6 transition-colors hover:border-primary/30 md:p-7">
              <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between md:gap-4">
                <div>
                  <h3 className="text-lg font-semibold tracking-tight">
                    {entry.role}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-primary">
                    {entry.company}
                  </p>
                </div>
                <p className="font-mono text-xs tracking-wide whitespace-nowrap text-muted-foreground">
                  {entry.period}
                </p>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {entry.summary}
              </p>

              {entry.highlights.length > 0 ? (
                <ul className="mt-4 flex flex-col gap-2">
                  {entry.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="relative pl-4 text-sm leading-relaxed text-muted-foreground before:absolute before:top-2 before:left-0 before:size-1.5 before:rounded-full before:bg-primary/70"
                    >
                      {highlight}
                    </li>
                  ))}
                </ul>
              ) : null}
            </article>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
