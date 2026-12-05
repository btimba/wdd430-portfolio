'use server';

import { sql } from '@vercel/postgres';
import { auth } from '@/auth';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import {
  ProjectFormSchema,
  ProjectIdSchema,
  type ProjectFormState,
} from '@/app/lib/project-form-schema';

function validateProjectForm(formData: FormData) {
  return ProjectFormSchema.safeParse({
    title: formData.get('title'),
    description: formData.get('description'),
    type: formData.get('type'),
    technologies: formData.get('technologies'),
    link: formData.get('link') ?? '',
  });
}

function validationErrors(error: {
  issues: Array<{ message: string }>;
}): ProjectFormState {
  return { errors: error.issues.map((issue) => issue.message) };
}

async function requireAuthenticatedUser() {
  const session = await auth();
  if (!session?.user) throw new Error('Not authenticated');
  return session;
}

export async function createProject(
  _previousState: ProjectFormState,
  formData: FormData,
): Promise<ProjectFormState> {
  await requireAuthenticatedUser();
  const result = validateProjectForm(formData);
  if (!result.success) return validationErrors(result.error);

  const { title, description, type, technologies, link } = result.data;
  await sql`
    INSERT INTO projects (title, description, type, technologies, link)
    VALUES (
      ${title},
      ${description},
      ${type},
      string_to_array(${technologies.join(',')}, ','),
      ${link}
    )
  `;

  revalidatePath('/dashboard');
  revalidatePath('/projects');
  redirect('/dashboard');
}

export async function updateProject(
  projectId: string,
  _previousState: ProjectFormState,
  formData: FormData,
): Promise<ProjectFormState> {
  await requireAuthenticatedUser();
  const parsedId = ProjectIdSchema.safeParse(projectId);
  if (!parsedId.success) return validationErrors(parsedId.error);

  const result = validateProjectForm(formData);
  if (!result.success) return validationErrors(result.error);

  const { title, description, type, technologies, link } = result.data;
  const updateResult = await sql`
    UPDATE projects
    SET title = ${title},
        description = ${description},
        type = ${type},
    technologies = string_to_array(${technologies.join(',')}, ','),
        link = ${link}
    WHERE id = ${parsedId.data}
    RETURNING id
  `;
  if (updateResult.rows.length !== 1) {
    return { errors: ['Project not found.'] };
  }

  revalidatePath('/dashboard');
  revalidatePath('/projects');
  redirect('/dashboard');
}

export async function deleteProject(formData: FormData): Promise<void> {
  await requireAuthenticatedUser();
  const parsedId = ProjectIdSchema.safeParse(formData.get('id'));
  if (!parsedId.success) throw new Error('Invalid project ID.');

  const deleteResult = await sql`
    DELETE FROM projects
    WHERE id = ${parsedId.data}
    RETURNING id
  `;
  if (deleteResult.rows.length !== 1) {
    throw new Error('Project not found.');
  }

  revalidatePath('/dashboard');
  revalidatePath('/projects');
  redirect('/dashboard');
}
