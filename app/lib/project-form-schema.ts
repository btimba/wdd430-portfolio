import { z } from 'zod';

export const ProjectFormSchema = z.object({
  title: z.string().trim().min(1, 'Title is required.'),
  description: z.string().trim().min(1, 'Description is required.'),
  type: z.enum(['opensource', 'school']),
  technologies: z
    .string()
    .trim()
    .min(1, 'Enter at least one technology.')
    .transform((value) =>
      Array.from(
        new Set(
          value
            .split(',')
            .map((technology) => technology.trim())
            .filter(Boolean),
        ),
      ),
    )
    .refine((technologies) => technologies.length > 0, 'Enter at least one technology.'),
  link: z
    .string()
    .trim()
    .transform((value) => value || null)
    .refine((value) => {
      if (value === null) return true;

      try {
        const url = new URL(value);
        return url.protocol === 'http:' || url.protocol === 'https:';
      } catch {
        return false;
      }
    }, 'Enter a valid HTTP or HTTPS URL.'),
});

export const ProjectIdSchema = z
  .string()
  .regex(/^[1-9]\d*$/, 'Invalid project ID.')
  .transform(Number)
  .refine(Number.isSafeInteger, 'Invalid project ID.');

export type ProjectFormState = {
  errors: string[];
};


