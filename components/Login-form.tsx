'use client';

import { useActionState } from 'react';
import { authenticate } from '@/app/lib/actions';
import type { LoginFormState } from '@/app/lib/login-form-schema';

const initialState: LoginFormState = { errors: [] };

export function LoginForm() {
  const [state, formAction, pending] = useActionState(authenticate, initialState);
    
return (
    <form action={formAction} className="space-y-6 rounded bg-white p-6 shadow-sm">
      {state.errors.length > 0 && (
        <div className="rounded-md bg-red-100 p-4">
          <ul className="list-disc space-y-2 pl-5">
            {state.errors.map((error) => (
              <li key={error} className="text-sm text-red-600">
                {error}
              </li>
            ))}
          </ul>
        </div>
      )}
      <div className="space-y-4">
        <div>
          <label className="mb-1 block font-medium" htmlFor="email">
            Email
          </label>
          <input
            className="border-gray-300 focus:ring-blue-500 focus:outline-none"
            id="email"
            name="email"
            type="email"
            placeholder="you@example.com"
            required
          />
        </div>
        <div>
          <label className="mb-1 block font-medium" htmlFor="password">
            Password
          </label>
          <input
            className="border-gray-300 focus:ring-blue-500 focus:outline-none"
            id="password"
            name="password"
            type="password"
            placeholder="••••••••"
            required
          />
        </div>
      </div>
      <button
        className="bg-blue-500 text-white hover:bg-blue-600 focus:ring-blue-500 disabled:opacity-50"
        disabled={pending}
        type="submit"
      >
        {pending ? 'Signing in...' : 'Sign in'}
      </button>
    </form>
  );
}
