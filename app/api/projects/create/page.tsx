import { redirect } from 'next/navigation';

export default function LegacyCreateProjectPage() {
  redirect('/dashboard/projects/create');
}