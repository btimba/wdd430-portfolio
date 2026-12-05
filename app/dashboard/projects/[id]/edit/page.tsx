import { redirect, notFound } from 'next/navigation';
import { auth } from '@/auth';
import { getProjectById } from '@/app/lib/projects-db';
import { ProjectIdSchema } from '@/app/lib/project-form-schema';
import { updateProject } from '@/app/projects/actions';
import ProjectForm from '@/components/ProjectForm';

export const instant = false;

interface EditProjectPageProps {
  params: Promise<{ id: string }>;
}

export default async function EditProjectPage({ params }: EditProjectPageProps) {
  const session = await auth();
  if (!session?.user) redirect('/login');

  const { id } = await params;
  const parsedId = ProjectIdSchema.safeParse(id);
  if (!parsedId.success) notFound();

  const project = await getProjectById(parsedId.data);
  if (!project) notFound();

  return (
    <main className="container mx-auto max-w-2xl px-4 py-12">
      <h1 className="mb-6 text-3xl font-bold">Edit project</h1>
      <ProjectForm
        action={updateProject.bind(null, id)}
        project={project}
        submitLabel="Save changes"
      />
    </main>
  );
}
