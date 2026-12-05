import { cache } from 'react';
import { getProjectById } from '@/app/lib/projects-db';
import { ProjectIdSchema } from '@/app/lib/project-form-schema';

export const fetchProjectById = cache(async (id: string) => {
  const parsedId = ProjectIdSchema.safeParse(id);
  if (!parsedId.success) return null;

  return getProjectById(parsedId.data);
});
