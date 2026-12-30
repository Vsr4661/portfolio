import { getAllProjects } from "@/lib/projects";
import { ProjectCard } from "@/components/home/project-card";
import { ProjectRow, ProjectRowItem } from "@/components/home/project-row";
import { Reveal } from "@/components/ui/reveal";

export function Catalog() {
  const projects = getAllProjects();

  return (
    <section id="projects" aria-labelledby="projects-title" className="scroll-mt-8 py-10 lg:py-14">
      <div className="shell">
        <Reveal>
          <p className="eyebrow">Selected work</p>
          <h2 id="projects-title" className="display mt-2 text-4xl uppercase sm:text-5xl">
            Projects
          </h2>
          <p className="mt-3 text-muted">Full-stack applications with real interfaces, APIs, databases and engineering decisions.</p>
        </Reveal>
      </div>
      <Reveal className="mx-auto mt-8 max-w-[88rem]">
        <ProjectRow label="Selected projects">
          {projects.map((project) => (
            <ProjectRowItem key={project.slug}>
              <ProjectCard project={project} />
            </ProjectRowItem>
          ))}
        </ProjectRow>
      </Reveal>
    </section>
  );
}
