import ProjectCard from './ProjectCard';

interface Project {
  id?: number;
  title: string;
  description: string;
  technologies: string[];
  link?: string | null;
}

interface ProjectListProps {
  projects: Project[];
  canManage?: boolean;
}

export default function ProjectList({ projects, canManage = false }: ProjectListProps) {
  return (
    <section className="grid gap-4 md:grid-cols-2">
      {projects.map((project) => (
        <ProjectCard
          key={project.id ?? project.title}
          {...project}
          canManage={canManage}
        />
      ))}
    </section>
  );
}