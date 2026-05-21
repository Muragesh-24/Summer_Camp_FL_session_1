"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

const clientNotes = [
  {
    title: "use client turns this page into a Client Component",
    content: "That means we can use browser hooks like useRouter here.",
  },
  {
    title: "useRouter is for programmatic navigation",
    content: "Use it when navigation happens after a click, submit, or condition.",
  },
  {
    title: "Link is for normal navigation",
    content: "Use Link for visible links because it prefetches and stays optimized.",
  },
];

// This page is a Client Component on purpose.
// It demonstrates two navigation styles: useRouter for code-driven navigation and Link for standard links.
export default function ClientNotesPage() {
  const router = useRouter();

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sky-700">
          Client-side notes page
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
          Demonstrating useRouter and Link.
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600">
          This page lives entirely in the browser. That makes it a good place to
          show programmatic navigation with useRouter and normal optimized
          navigation with Link.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => router.push("/notes")}
            className="rounded-xl bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            Go to server notes with useRouter
          </button>

          <button
            type="button"
            onClick={() => router.push("/about")}
            className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:text-slate-950"
          >
            Go to About with useRouter
          </button>

          <Link
            href="/notes"
            className="rounded-xl border border-sky-200 bg-sky-50 px-4 py-2.5 text-sm font-semibold text-sky-700 transition hover:border-sky-300 hover:bg-sky-100"
          >
            Back to notes with Link
          </Link>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {clientNotes.map((note) => (
          <article
            key={note.title}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <span className="inline-flex rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700">
              Client Component
            </span>
            <h2 className="mt-4 text-lg font-semibold text-slate-950">
              {note.title}
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">{note.content}</p>
          </article>
        ))}
      </section>
    </div>
  );
}