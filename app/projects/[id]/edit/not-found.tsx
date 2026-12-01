import Link from "next/link";

export default function NotFound() {
  return (
    <main className="container mx-auto max-w-2xl px-4 py-12">
      <h1 className="mb-6 text-3xl font-bold">Project not found</h1>
      <p className="mb-4">We couldn&apos;t find the project you&apos;re looking for.</p>
      <Link
        href="/projects"
        className="text-blue-500 hover:text-blue-700"
      >
        Go back to projects
      </Link>
    </main>
  );
}