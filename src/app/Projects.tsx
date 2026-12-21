import { ProjectCard } from "@/components/ui/project-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { projects } from "@/content/portfolio";

export function Projects() {
  return (
    <section
      id="projects"
      className="container-page scroll-mt-24 py-20 md:py-28"
    >
      <SectionHeading
        eyebrow="Projects"
        title="Products that reached real users."
        description="Each build started with a process problem and ended with something a team could rely on."
      />

      <div className="mt-12 flex flex-col gap-6">
        {projects.map((project, index) => (
          <ProjectCard key={project.name} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}
