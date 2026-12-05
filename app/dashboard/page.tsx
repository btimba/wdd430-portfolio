import Link from 'next/link';
import { redirect } from 'next/navigation';
import { auth } from '@/auth';
import { getProjects } from '@/app/lib/projects-db';
import ProjectList from '@/components/ProjectList';

export const instant = false;

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user) redirect('/login');

  const projects = await getProjects();

  return (
    <main className="container mx-auto space-y-8 px-4 py-12">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold">Project dashboard</h1>
          <p className="mt-2 text-gray-700">Manage your portfolio projects.</p>
        </div>
        <Link
          className="rounded bg-blue-700 px-4 py-2 font-medium text-white hover:bg-blue-800"
          href="/dashboard/projects/create"
        >
          Create project
        </Link>
      </header>
      {projects.length === 0 ? (
        <p>No projects yet. Create your first project to get started.</p>
      ) : (
        <ProjectList projects={projects} canManage />
      )}
    </main>
  );
}
