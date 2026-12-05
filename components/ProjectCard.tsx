import Link from 'next/link';
import { deleteProject } from '@/app/projects/actions';

interface ProjectCardProps {
  id?: number;
  title: string;
  description: string;
  technologies: string[];
  link?: string | null;
  canManage?: boolean;
}
        
export default function ProjectCard({
  id,
  title,
  description,
  technologies,
  link,
  canManage = false,
}: ProjectCardProps) {
  return (
    <article className="p-4 border-l-4 border-blue-600 bg-white rounded shadow-sm">
      <h3 className="text-xl font-bold text-gray-900 mb-2">
        {id !== undefined ? (
          <Link className="hover:underline" href={`/projects/${id}`}>
            {title}
          </Link>
        ) : (
          title
        )}
      </h3>
      <p className="text-gray-800 mb-3">{description}</p>
      <p className="text-sm text-gray-800">
        <strong>Technologies:</strong> {technologies.join(', ')}
      </p>
      {link && (
        <p className="mt-2">
          <a href={link} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">View Project</a>
        </p>
      )}
      {canManage && id !== undefined && (
        <div className="mt-4 flex items-center gap-4">
          <Link
            className="text-blue-700 hover:underline"
            href={`/dashboard/projects/${id}/edit`}
          >
            Edit
          </Link>
          <form action={deleteProject}>
            <input name="id" type="hidden" value={id} />
            <button className="text-red-700 hover:underline" type="submit">
              Delete
            </button>
          </form>
        </div>
      )}
    </article>
  );
}