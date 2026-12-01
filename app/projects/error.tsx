'use client';

import Link from 'next/link';
import { useEffect } from 'react';


export default function Error ({
    error, reset
}: {
    error: Error & { digest?: string };
    reset: () => void
}) {
    useEffect(() => {
        console.error('An uncaught error occurred:', error);
    }, [error]);

    return (
        <main className="container mx-auto max-w-2xl px-4 py-12">
             <div className="mx-auto mt-16 max-w-xl rounded-lg border border-slate-200 bg-white p-6 text-center shadow-sm">
            <h1 className="mb-6 text-3xl font-bold">Something went wrong</h1>
            <p className="mb-4">We&apos;re sorry, but something went wrong.</p>
            <div className="mb-6 text-sm text-gray-500">
            <button
                onClick={reset}
                className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
            >
                Try again
            </button>
            <Link
                href="/projects"
                className="text-blue-500 hover:text-blue-700"
            >
                Go back to projects
            </Link>
            </div>
            </div>
        </main>
    );
}