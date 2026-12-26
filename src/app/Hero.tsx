import { motion, useReducedMotion, type MotionProps } from "motion/react";
import { ArrowDown, ArrowUpRight, FileText } from "lucide-react";
import { heroStats, profile } from "@/content/portfolio";
import { HeroCanvas } from "@/components/three/hero-canvas";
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
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 pb-16 md:pt-32"
    >
      {/* Full-bleed canvas: the only boundary is the browser window. */}
      <HeroCanvas className="absolute inset-0 z-0" />

      <div className="pointer-events-none relative z-10 container-page w-full">
        <div className="max-w-2xl">
          <motion.span
            {...fade(0.05)}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-3 py-1.5 text-xs text-muted-foreground backdrop-blur-sm"
          >
            <span className="relative flex size-2 bg-primary">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-primary" />
            </span>
            {profile.availability}
          </motion.span>

          <div className="mt-6 flex flex-col gap-4">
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
            className="pointer-events-auto mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-[opacity,transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:opacity-95 hover:shadow-lg hover:shadow-primary/20"
            >
              View projects
              <ArrowUpRight
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden
              />
            </a>
            <button
              type="button"
              onClick={downloadResume}
              className="group inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-5 py-3 text-sm font-semibold backdrop-blur-sm transition-[color,border-color,transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-primary/50 hover:text-primary hover:shadow-sm"
            >
              <FileText
                className="size-4 transition-transform duration-200 group-hover:scale-110"
                aria-hidden
              />
              Download resume
            </button>
          </motion.div>

          <motion.dl
            {...fade(0.44)}
            className="mt-8 grid w-full max-w-xl grid-cols-1 gap-px overflow-hidden rounded-2xl border border-border bg-card/40 backdrop-blur-sm sm:grid-cols-3"
          >
            {heroStats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                transition={{
                  duration: 0.45,
                  delay: 0.55 + index * 0.07,
                  ease: EASE,
                }}
                className="bg-card/60 px-4 py-4 transition-[background-color,transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:bg-card/85 hover:shadow-sm"
              >
                <dt className="text-sm font-semibold text-foreground">
                  {stat.value}
                </dt>
                <dd className="mt-1 text-xs text-muted-foreground">
                  {stat.label}
                </dd>
              </motion.div>
            ))}
          </motion.dl>
        </div>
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
