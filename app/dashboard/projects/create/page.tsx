import { redirect } from 'next/navigation';
import { auth } from '@/auth';
import { createProject } from '@/app/projects/actions';
import ProjectForm from '@/components/ProjectForm';

export const instant = false;

export default async function CreateProjectPage() {
  const session = await auth();
  if (!session?.user) redirect('/login');

  return (
    <main className="container mx-auto max-w-2xl px-4 py-12">
      <h1 className="mb-6 text-3xl font-bold">Create a project</h1>
      <ProjectForm action={createProject} submitLabel="Create project" />
    </main>
  );
}
