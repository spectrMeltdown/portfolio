import { motion, useReducedMotion, type MotionProps } from "motion/react";
import { ArrowDown, ArrowUpRight, FileText } from "lucide-react";
import { heroStats, profile, socials } from "@/content/portfolio";
import { HeroCanvas } from "@/components/three/hero-canvas";
import { cn } from "@/utils";
import resume from "@/assets/Resume_Willow_Diamada.pdf";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const reduceMotion = useReducedMotion();

  const downloadResume = () => {
    const link = document.createElement("a");
    link.href = resume;
    link.download = "Resume - Willow Diamada";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const fade = (delay: number): MotionProps =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: EASE },
        };

  return (
    <section
      id="top"
      className="relative container-page flex min-h-[92vh] items-center pt-28 pb-16 md:pt-32"
    >
      <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
        <div className="flex flex-col items-start gap-6">
          <motion.span
            {...fade(0.05)}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-3 py-1.5 text-xs text-muted-foreground"
          >
            <span className="relative flex size-2 bg-primary">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-primary" />
            </span>
            {profile.availability}
          </motion.span>

          <div className="flex flex-col gap-4">
            <motion.h1
              {...fade(0.12)}
              className="text-4xl leading-[1.08] font-bold tracking-tight text-balance sm:text-5xl md:text-6xl"
            >
              {profile.name}
            </motion.h1>
            <motion.p
              {...fade(0.2)}
              className="font-mono text-sm tracking-[0.18em] text-primary uppercase"
            >
              {profile.role}
            </motion.p>
            <motion.p
              {...fade(0.28)}
              className="max-w-xl text-base leading-relaxed text-pretty text-muted-foreground md:text-lg"
            >
              {profile.tagline}
            </motion.p>
          </div>

          <motion.div
            {...fade(0.36)}
            className="flex flex-wrap items-center gap-3"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              View projects
              <ArrowUpRight className="size-4" aria-hidden />
            </a>
            <button
              type="button"
              onClick={downloadResume}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-5 py-3 text-sm font-semibold transition-colors hover:border-primary/50"
            >
              <FileText className="size-4" aria-hidden />
              Download resume
            </button>
          </motion.div>

          <motion.dl
            {...fade(0.44)}
            className="grid w-full max-w-xl grid-cols-1 gap-px overflow-hidden rounded-2xl border border-border sm:grid-cols-3"
          >
            {heroStats.map((stat) => (
              <div key={stat.label} className="bg-card/60 px-4 py-4">
                <dt className="text-sm font-semibold text-foreground">
                  {stat.value}
                </dt>
                <dd className="mt-1 text-xs text-muted-foreground">
                  {stat.label}
                </dd>
              </div>
            ))}
          </motion.dl>

          <motion.ul
            {...fade(0.52)}
            className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground"
          >
            {socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="transition-colors hover:text-primary"
                >
                  {social.label}
                </a>
              </li>
            ))}
          </motion.ul>
        </div>

        <motion.div
          {...fade(0.2)}
          className={cn(
            "relative mx-auto aspect-square w-full max-w-[30rem]",
            "before:absolute before:inset-6 before:rounded-full before:border before:border-border/60",
          )}
        >
          <HeroCanvas className="size-full" />
        </motion.div>
      </div>

      <motion.a
        {...fade(0.6)}
        href="#about"
        aria-label="Scroll to about section"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-muted-foreground transition-colors hover:text-foreground md:block"
      >
        <ArrowDown className="size-5 animate-bounce" aria-hidden />
      </motion.a>
    </section>
  );
}
