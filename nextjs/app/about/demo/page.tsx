import Link from "next/link";

// This page is a Server Component by default.
// It explains the difference between Server Components and Client Components.
export default function AboutPage() {
  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sky-700">
          Server Components vs Client Components
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
          Why Next.js splits work between the server and the browser.
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600">
          Server Components render first on the server and are great for reading
          data, building pages, and keeping the browser bundle smaller. Client
          Components run in the browser, so they can use hooks like useState,
          handle clicks, and update the UI instantly.
        </p>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <span className="inline-flex rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
            Server Component
          </span>
          <h2 className="mt-4 text-xl font-semibold text-slate-950">
            Used for fetching data and rendering pages
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-600">
            <li>• Runs on the server by default.</li>
            <li>• Can read data before the page reaches the browser.</li>
            <li>• Keeps simple page code fast and easy to understand.</li>
          </ul>
        </article>

        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <span className="inline-flex rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700">
            Client Component
          </span>
          <h2 className="mt-4 text-xl font-semibold text-slate-950">
            Used for forms and local interaction
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-600">
            <li>• Starts with the use client directive.</li>
            <li>• Can use useState, event handlers, and browser APIs.</li>
            <li>• Perfect for AddNoteForm and the interactive notes list.</li>
          </ul>
        </article>
      </section>

      <div className="flex flex-wrap gap-3">
        <Link
          href="/notes"
          className="rounded-xl bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
        >
          See the notes demo
        </Link>
        <Link
          href="/"
          className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:text-slate-950"
        >
          Back to home
        </Link>
      </div>
    </div>
  );
}