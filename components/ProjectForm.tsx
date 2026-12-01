'use client';

import { useActionState } from 'react';
import type { Project } from '@/app/lib/projects-db';
import type { ProjectFormState } from '@/app/lib/project-form-schema';

type ProjectFormAction = (
  state: ProjectFormState,
  formData: FormData,
) => Promise<ProjectFormState>;

interface ProjectFormProps {
  action: ProjectFormAction;
  project?: Project;
  submitLabel: string;
}

const initialState: ProjectFormState = { errors: [] };

export default function ProjectForm({
  action,
  project,
  submitLabel,
}: ProjectFormProps) {
  const [state, formAction, pending] = useActionState(action, initialState);

  return (
    <form action={formAction} className="space-y-6 rounded bg-white p-6 shadow-sm">
      {state.errors.length > 0 && (
        <ul aria-live="polite" className="list-inside list-disc text-red-700" role="alert">
          {state.errors.map((error, index) => (
            <li key={`${error}-${index}`}>{error}</li>
          ))}
        </ul>
      )}

      <div>
        <label className="mb-1 block font-medium" htmlFor="title">
          Title
        </label>
        <input
          className="w-full rounded border border-gray-300 p-2"
          defaultValue={project?.title ?? ''}
          id="title"
          name="title"
          required
        />
      </div>

      <div>
        <label className="mb-1 block font-medium" htmlFor="description">
          Description
        </label>
        <textarea
          className="w-full rounded border border-gray-300 p-2"
          defaultValue={project?.description ?? ''}
          id="description"
          name="description"
          required
          rows={5}
        />
      </div>

      <div>
        <label className="mb-1 block font-medium" htmlFor="type">
          Project type
        </label>
        <select
          className="w-full rounded border border-gray-300 p-2"
          defaultValue={project?.type ?? 'opensource'}
          id="type"
          name="type"
          required
        >
          <option value="opensource">Open source</option>
          <option value="school">School</option>
        </select>
      </div>

      <div>
        <label className="mb-1 block font-medium" htmlFor="technologies">
          Technologies
        </label>
        <input
          className="w-full rounded border border-gray-300 p-2"
          defaultValue={project?.technologies.join(', ') ?? ''}
          id="technologies"
          name="technologies"
          placeholder="React, TypeScript, PostgreSQL"
          required
        />
        <p className="mt-1 text-sm text-gray-600">Separate technologies with commas.</p>
      </div>

      <div>
        <label className="mb-1 block font-medium" htmlFor="link">
          Project link (optional)
        </label>
        <input
          className="w-full rounded border border-gray-300 p-2"
          defaultValue={project?.link ?? ''}
          id="link"
          name="link"
          type="url"
        />
      </div>

      <button
        className="rounded bg-blue-700 px-4 py-2 font-medium text-white hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
        disabled={pending}
        type="submit"
      >
        {pending ? 'Saving...' : submitLabel}
      </button>
    </form>
  );
}
