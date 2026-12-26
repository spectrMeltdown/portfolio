import { useEffect, useState } from "react";
import { ArrowUpRight, Github } from "lucide-react";
import type { ProjectType } from "@/types";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Reveal } from "@/components/ui/reveal";
import { useSpotlightHandler } from "@/hooks/use-spotlight";
import { cn, getProjectPreviews } from "@/utils";

export function ProjectCard({
  project,
  index,
}: {
  project: ProjectType;
  index: number;
}) {
  const [activeImage, setActiveImage] = useState<string | null>(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [carouselApi, setCarouselApi] = useState<CarouselApi | null>(null);
  const [selectedSlide, setSelectedSlide] = useState(0);
  const onSpotlightMove = useSpotlightHandler<HTMLDivElement>();

  const isEven = index % 2 === 0;
  const previewUrls = getProjectPreviews(project.name);

  useEffect(() => {
    if (!carouselApi) return;

    const onSelect = () => setSelectedSlide(carouselApi.selectedScrollSnap());
    onSelect();
    carouselApi.on("select", onSelect);
    carouselApi.on("reInit", onSelect);

    return () => {
      carouselApi.off("select", onSelect);
      carouselApi.off("reInit", onSelect);
    };
  }, [carouselApi]);

  return (
    <Reveal as="article" delay={index * 0.05} className="scroll-mt-24">
      <div
        onPointerMove={onSpotlightMove}
        className="group relative overflow-hidden rounded-3xl border border-border bg-card/40 transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_24px_60px_-32px_var(--primary)]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 hidden opacity-0 transition-opacity duration-300 group-hover:opacity-100 [@media(hover:hover)]:block"
          style={{
            background:
              "radial-gradient(520px circle at var(--spotlight-x, 50%) var(--spotlight-y, 50%), color-mix(in oklch, var(--primary) 14%, transparent), transparent 70%)",
          }}
        />
        <div className="relative z-10 grid gap-0 lg:grid-cols-2">
          <div
            className={cn(
              "relative order-2 lg:order-1",
              !isEven && "lg:order-2",
            )}
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted/30">
              {previewUrls.length > 0 ? (
                <>
                  <Carousel
                    opts={{ loop: true }}
                    setApi={setCarouselApi}
                    className="size-full"
                  >
                    <CarouselContent className="-ml-0 size-full">
                      {previewUrls.map((url, i) => (
                        <CarouselItem
                          key={`${url}-${i}`}
                          className="size-full pl-0"
                        >
                          <button
                            type="button"
                            onClick={() => {
                              setActiveImage(url);
                              setLightboxOpen(true);
                            }}
                            className="group/img block size-full cursor-zoom-in"
                            aria-label={`Enlarge ${project.name} preview ${i + 1}`}
                          >
                            <img
                              src={url}
                              alt={`${project.name} preview ${i + 1}`}
                              loading="lazy"
                              className="size-full object-cover transition-transform duration-700 group-hover/img:scale-[1.04]"
                            />
                          </button>
                        </CarouselItem>
                      ))}
                    </CarouselContent>
                    {previewUrls.length > 1 ? (
                      <>
                        <CarouselPrevious className="absolute top-1/2 left-3 size-9 -translate-y-1/2 border-border/70 bg-background/85 backdrop-blur-sm transition-transform hover:scale-105 hover:bg-background" />
                        <CarouselNext className="absolute top-1/2 right-3 size-9 -translate-y-1/2 border-border/70 bg-background/85 backdrop-blur-sm transition-transform hover:scale-105 hover:bg-background" />
                      </>
                    ) : null}
                  </Carousel>
                  {previewUrls.length > 1 ? (
                    <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-border/70 bg-background/80 px-2 py-1.5 backdrop-blur-sm">
                      {previewUrls.map((url, i) => (
                        <button
                          key={`${url}-dot-${i}`}
                          type="button"
                          onClick={() => carouselApi?.scrollTo(i)}
                          aria-label={`Show ${project.name} preview ${i + 1}`}
                          aria-current={
                            selectedSlide === i ? "true" : undefined
                          }
                          className={cn(
                            "h-1.5 rounded-full transition-[width,background-color] duration-300",
                            selectedSlide === i
                              ? "w-4 bg-primary"
                              : "w-1.5 bg-muted-foreground/40 hover:bg-muted-foreground/70",
                          )}
                        />
                      ))}
                    </div>
                  ) : null}
                </>
              ) : (
                <div className="grid size-full place-items-center text-sm text-muted-foreground">
                  No preview available
                </div>
              )}
            </div>
          </div>

          <div
            className={cn(
              "order-1 flex flex-col gap-5 p-7 md:p-9 lg:order-2",
              !isEven && "lg:order-1",
            )}
          >
            <h3 className="text-xl font-semibold tracking-tight md:text-2xl">
              {project.name}
            </h3>

            <dl className="flex flex-col gap-4">
              {project.problem ? (
                <div>
                  <dt className="font-mono text-xs tracking-[0.14em] text-primary uppercase">
                    Problem
                  </dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {project.problem}
                  </dd>
                </div>
              ) : null}
              {project.contribution ? (
                <div>
                  <dt className="font-mono text-xs tracking-[0.14em] text-primary uppercase">
                    Contribution
                  </dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {project.contribution}
                  </dd>
                </div>
              ) : null}
              {project.outcome ? (
                <div>
                  <dt className="font-mono text-xs tracking-[0.14em] text-primary uppercase">
                    Outcome
                  </dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {project.outcome}
                  </dd>
                </div>
              ) : null}
            </dl>

            <div className="mt-auto flex flex-wrap gap-3 pt-1">
              {project.link ? (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="group/btn"
                >
                  <Button
                    size="lg"
                    className="rounded-full transition-transform hover:-translate-y-0.5"
                  >
                    Live demo
                    <ArrowUpRight
                      className="transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                      aria-hidden
                    />
                  </Button>
                </a>
              ) : null}
              {project.ghLink ? (
                <a
                  href={project.ghLink}
                  target="_blank"
                  rel="noreferrer"
                  className="group/btn"
                >
                  <Button
                    size="lg"
                    variant="outline"
                    className="rounded-full transition-transform hover:-translate-y-0.5"
                  >
                    <Github
                      className="transition-transform duration-200 group-hover/btn:scale-110"
                      aria-hidden
                    />
                    Source
                  </Button>
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </div>

      <Dialog open={lightboxOpen} onOpenChange={setLightboxOpen}>
        <DialogContent
          showCloseButton
          closeButtonClassName="top-4 right-4 rounded-full bg-background/90 p-2 text-foreground opacity-100 shadow-md transition-[opacity,transform,background-color] duration-200 hover:scale-105 hover:bg-background"
          className="top-0 left-0 h-dvh w-screen max-w-none translate-x-0 translate-y-0 grid-cols-1 place-items-center gap-0 rounded-none border-0 bg-background/95 p-4 backdrop-blur-xl sm:max-w-none"
        >
          <DialogHeader className="sr-only">
            <DialogTitle>{project.name} preview</DialogTitle>
            <DialogDescription>
              Enlarged preview of {project.name}. Press Escape to close.
            </DialogDescription>
          </DialogHeader>
          {activeImage ? (
            <img
              src={activeImage}
              alt={`${project.name} enlarged preview`}
              className="size-full min-h-0 animate-in rounded-xl object-contain duration-200 zoom-in-95 fade-in"
            />
          ) : null}
        </DialogContent>
      </Dialog>
    </Reveal>
  );
}
