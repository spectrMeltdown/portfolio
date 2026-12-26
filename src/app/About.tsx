import { motion, useReducedMotion } from "motion/react";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { skillGroups } from "@/content/portfolio";

export function About() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="about" className="container-page scroll-mt-24 py-20 md:py-28">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div className="flex flex-col gap-6">
          <SectionHeading
            eyebrow="About"
            title="Curious about how systems work, committed to how they hold up."
          />

          <Reveal delay={0.05}>
            <div className="flex flex-col gap-4 leading-relaxed text-pretty text-muted-foreground">
              <p>
                My passion for software development started from my curiosity
                about how systems work — from OS customization to hardware
                tinkering. That curiosity grew into a focus on building
                practical software that solves real operational problems.
              </p>
              <p>
                I&apos;m the kind of developer who asks how things work in
                practice before writing code, then builds software that fits how
                teams operate day to day.
              </p>
              <p>
                Currently I focus on web, mobile and API development, especially
                where process automation and usability matter.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-2xl border border-border bg-card/50 p-5 transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-primary/35 hover:shadow-[0_16px_40px_-24px_var(--primary)]">
              <p className="text-xs tracking-[0.16em] text-muted-foreground uppercase">
                Focus
              </p>
              <p className="mt-1 text-sm font-medium">
                Web, mobile and API development
              </p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                Expansion, upgrades and long-term maintenance
              </p>
            </div>
          </Reveal>
        </div>

        <div id="skills" className="scroll-mt-24">
          <SectionHeading
            eyebrow="Skills"
            title="The toolkit behind the work."
            description="Grouped by where each tool earns its place in a real delivery."
          />

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {skillGroups.map((group, index) => (
              <motion.article
                key={group.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={reduceMotion ? undefined : { y: -3 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="rounded-2xl border border-border bg-card/50 p-5 transition-[color,background-color,border-color,box-shadow] duration-200 hover:border-primary/35 hover:bg-card/75 hover:shadow-[0_16px_40px_-24px_var(--primary)]"
              >
                <h3 className="text-sm font-semibold">{group.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  {group.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <Badge
                      key={item}
                      tone="outline"
                      className="cursor-default transition-[color,background-color,border-color,box-shadow,transform] duration-200 ease-out hover:border-primary/50 hover:bg-primary/10 hover:text-primary hover:shadow-[0_8px_20px_-10px_var(--primary)] motion-safe:hover:-translate-y-0.5"
                    >
                      {item}
                    </Badge>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
