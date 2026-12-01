import { Suspense } from 'react';
import ProjectForm from '@/components/ProjectForm';
import { getProjectById } from '@/app/lib/projects-db';
import { ProjectIdSchema } from '@/app/lib/project-form-schema';
import { updateProject } from '@/app/projects/actions';
import { notFound } from 'next/navigation';


export const instant = false;

interface EditProjectPageProps {
  params: Promise<{ id: string }>;
}

async function EditProjectContent({
  params,
}: EditProjectPageProps) {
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

export default function EditProjectPage(props: EditProjectPageProps) {
  return (
    <Suspense
      fallback={
        <main className="container mx-auto max-w-2xl px-4 py-12">
          <p role="status">Loading project...</p>
        </main>
      }
    >
      <EditProjectContent params={props.params} />
    </Suspense>
  );
}
