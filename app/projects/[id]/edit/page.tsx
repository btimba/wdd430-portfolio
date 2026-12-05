import { redirect } from 'next/navigation';

interface LegacyEditProjectPageProps {
  params: Promise<{ id: string }>;
}

export default async function LegacyEditProjectPage({
  params,
}: LegacyEditProjectPageProps) {
  const { id } = await params;
  redirect(`/dashboard/projects/${encodeURIComponent(id)}/edit`);
}
