import { useState } from "react";
import { ArrowUpRight, Github, Maximize2 } from "lucide-react";
import type { ProjectType } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Carousel,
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
import { cn } from "@/utils";

export function ProjectCard({
  project,
  index,
}: {
  project: ProjectType;
  index: number;
}) {
  const [activeImage, setActiveImage] = useState<string | null>(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const isEven = index % 2 === 0;

  return (
    <Reveal as="article" delay={index * 0.05} className="scroll-mt-24">
      <div className="overflow-hidden rounded-3xl border border-border bg-card/40">
        <div className="grid gap-0 lg:grid-cols-2">
          <div
            className={cn(
              "relative order-2 lg:order-1",
              !isEven && "lg:order-2",
            )}
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted/30">
              {project.previewUrls.length > 0 ? (
                <Carousel opts={{ loop: true }} className="size-full">
                  <CarouselContent className="-ml-0 size-full">
                    {project.previewUrls.map((url, i) => (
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
                            className="size-full object-cover transition-transform duration-500 group-hover/img:scale-[1.02]"
                          />
                        </button>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  {project.previewUrls.length > 1 ? (
                    <>
                      <CarouselPrevious className="absolute top-1/2 left-3 size-9 -translate-y-1/2 border-border/70 bg-background/85 backdrop-blur-sm hover:bg-background" />
                      <CarouselNext className="absolute top-1/2 right-3 size-9 -translate-y-1/2 border-border/70 bg-background/85 backdrop-blur-sm hover:bg-background" />
                    </>
                  ) : null}
                </Carousel>
              ) : (
                <div className="grid size-full place-items-center text-sm text-muted-foreground">
                  No preview available
                </div>
              )}

              {project.status ? (
                <span className="absolute top-3 left-3 rounded-full border border-border/70 bg-background/85 px-2.5 py-1 font-mono text-[11px] tracking-wide backdrop-blur-sm">
                  {project.status}
                </span>
              ) : null}
            </div>
          </div>

          <div
            className={cn(
              "order-1 flex flex-col gap-5 p-7 md:p-9 lg:order-2",
              !isEven && "lg:order-1",
            )}
          >
            <div className="flex flex-col gap-2">
              <h3 className="text-xl font-semibold tracking-tight md:text-2xl">
                {project.name}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {project.tech.map((tech) => (
                  <Badge key={tech} tone="outline">
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>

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
                <a href={project.link} target="_blank" rel="noreferrer">
                  <Button size="lg" className="rounded-full">
                    Live demo
                    <ArrowUpRight aria-hidden />
                  </Button>
                </a>
              ) : null}
              {project.ghLink ? (
                <a href={project.ghLink} target="_blank" rel="noreferrer">
                  <Button size="lg" variant="outline" className="rounded-full">
                    <Github aria-hidden />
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
          className="max-w-4xl gap-3 border-border bg-background/98 p-4 backdrop-blur-xl"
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
              className="max-h-[75vh] w-full rounded-xl object-contain"
            />
          ) : null}
          <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Maximize2 className="size-3.5" aria-hidden />
            Click the arrows on the card to browse the remaining screenshots.
          </p>
        </DialogContent>
      </Dialog>
    </Reveal>
  );
}
