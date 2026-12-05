'use server';

import { signIn } from '@/auth';
import { AuthError } from 'next-auth';
import type { LoginFormState } from '@/app/lib/login-form-schema';

export async function authenticate(
  _prevState: LoginFormState,
  formData: FormData,
): Promise<LoginFormState> {
  try {
    await signIn('credentials', {
      email: formData.get('email'),
      password: formData.get('password'),
      redirectTo: '/projects',
    });
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case 'CredentialsSignin':
          return { errors: ['Invalid email or password.'] };
        default:
          return { errors: ['Something went wrong.'] };
      }
    }
    throw error;
  }

  return { errors: [] };
}