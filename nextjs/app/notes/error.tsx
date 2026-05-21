"use client";

// error.tsx is a Client Component because Next.js passes it an error object and a reset function.
export default function NotesError({
  error,
  reset,
}: Readonly<{
  error: Error & { digest?: string };
  reset: () => void;
}>) {
  return (
    <div className="rounded-3xl border border-rose-200 bg-white p-6 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-rose-700">
        Something went wrong
      </p>
      <h2 className="mt-3 text-2xl font-semibold text-slate-950">
        The notes page could not load.
      </h2>
      <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
        {error.message}
      </p>
      <button
        type="button"
        onClick={() => reset()}
        className="mt-5 rounded-xl bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
      >
        Try again
      </button>
    </div>
  );
}