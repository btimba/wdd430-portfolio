import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { fetchProjectById } from '@/app/lib/data';

type Props = {
  params: Promise<{ id: string }>;
};

export const instant = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const project = await fetchProjectById(id);

  if (!project) {
    return {
      title: 'Project Not Found',
      description: 'The requested portfolio project could not be found.',
    };
  }

  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { id } = await params;
  const project = await fetchProjectById(id);

  if (!project) notFound();

  return (
    <main className="container mx-auto max-w-3xl space-y-6 px-4 py-12">
      <Link className="text-blue-700 hover:underline" href="/projects">
        Back to projects
      </Link>
      <article className="space-y-4">
        <h1 className="text-4xl font-bold">{project.title}</h1>
        <p className="text-gray-800">{project.description}</p>
        <p className="text-gray-800">
          <strong>Technologies:</strong> {project.technologies.join(', ')}
        </p>
        {project.link && (
          <p>
            <a
              className="text-blue-700 hover:underline"
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
            >
              View project
            </a>
          </p>
        )}
      </article>
    </main>
  );
}
