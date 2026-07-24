import { projects } from "@/content/projects";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

export function Projects() {
  // Featured first, then by most recent year.
  const ordered = [...projects].sort((a, b) => {
    if (!!a.featured !== !!b.featured) return a.featured ? -1 : 1;
    return b.year - a.year;
  });

  return (
    <section id="projects" className="scroll-mt-20 border-t border-border px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-5xl">
        <SectionHeading eyebrow="03 / Work">
          Things I&apos;ve shipped
        </SectionHeading>

        <div className="grid gap-6 sm:grid-cols-2">
          {ordered.map((project, i) => (
            <RevealOnScroll key={project.slug} delay={(i % 2) * 80}>
              <ProjectCard project={project} />
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
