import NavLinks from './NavLinks';
import { auth } from '@/auth';
import Link from 'next/link';
import { SignOutButton } from './Sign-out-button';

export default async function Header() {
  const session = await auth();

  return (
    <header className="bg-blue-600 text-white py-4 shadow-md">
      <div className="mx-auto flex max-w-4xl items-center justify-between px-4">
        <div id="header-title" className="text-2xl font-bold">Brian Timba</div>
        {session?.user ? (
          <div className="flex items-center gap-3">
            <Link className="rounded px-3 py-2 hover:underline" href="/dashboard">
              Dashboard
            </Link>
            <span className="text-sm">{session.user.name ?? session.user.email}</span>
            <SignOutButton />
          </div>
        ) : (
          <Link className="rounded bg-white px-3 py-2 font-medium text-blue-700" href="/login">
            Sign in
          </Link>
        )}
      </div>
      <NavLinks />
    </header>
  );
}