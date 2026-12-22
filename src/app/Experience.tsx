import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { experience, formatPeriod } from "@/content/portfolio";

const PREVIEW_COUNT = 3;

export function Experience() {
  const [expanded, setExpanded] = useState(false);

  const canExpand = experience.length > PREVIEW_COUNT;
  const visible = expanded ? experience : experience.slice(0, PREVIEW_COUNT);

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

      <ol id="experience-list" className="mt-12 flex flex-col gap-4">
        {visible.map((entry, index) => {
          const isLastVisible = index === visible.length - 1;
          const isFaded = !expanded && canExpand && isLastVisible;

          return (
            <Reveal
              as="li"
              key={`${entry.company}-${entry.start}`}
              delay={index * 0.05}
              className="relative"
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
                    {formatPeriod(entry.start, entry.end)}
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

              {isFaded ? (
                <div className="pointer-events-none absolute inset-x-0 bottom-0 flex h-1/2 items-end justify-center bg-gradient-to-t from-background via-background/90 to-transparent pb-3">
                  <button
                    type="button"
                    onClick={() => setExpanded(true)}
                    aria-expanded={false}
                    aria-controls="experience-list"
                    className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-border bg-background/90 px-4 py-2 text-sm font-medium shadow-sm backdrop-blur-sm transition-colors hover:border-primary/50 hover:text-primary"
                  >
                    Show more
                    <ChevronDown className="size-4" aria-hidden />
                  </button>
                </div>
              ) : null}
            </Reveal>
          );
        })}
      </ol>

      {canExpand ? (
        <AnimatePresence initial={false}>
          {expanded ? (
            <motion.div
              key="show-less"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="mt-6 flex justify-center"
            >
              <button
                type="button"
                onClick={() => setExpanded(false)}
                aria-expanded
                aria-controls="experience-list"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-2 text-sm font-medium transition-colors hover:border-primary/50 hover:text-primary"
              >
                Show less
                <ChevronUp className="size-4" aria-hidden />
              </button>
            </motion.div>
          ) : null}
        </AnimatePresence>
      ) : null}
    </section>
  );
}
