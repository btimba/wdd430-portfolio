'use client';

import { signOut } from 'next-auth/react';

export function SignOutButton() {
  return (
    <button
      className="bg-red-500 text-white hover:bg-red-600 focus:ring-red-500"
      onClick={() => void signOut({ callbackUrl: '/login' })}
    >
      Sign out
    </button>
  );
}
