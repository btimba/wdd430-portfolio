import ProjectForm from '@/components/ProjectForm';
import { createProject } from '@/app/projects/actions';

export default function CreateProjectPage() {
  return (
    <main className="container mx-auto max-w-2xl px-4 py-12">
      <h1 className="mb-6 text-3xl font-bold">Create a project</h1>
      <ProjectForm action={createProject} submitLabel="Create project" />
    </main>
  );
}