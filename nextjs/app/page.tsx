import Link from "next/link";

const concepts = [
  {
    label: "App Router",
    text: "Routes come from folders like app/about/page.tsx and app/notes/page.tsx.",
  },
  {
    label: "Server Components",
    text: "Pages can fetch data on the server before the browser sees anything.",
  },
  {
    label: "Client Components",
    text: "Forms and local interaction use useState and the use client directive.",
  },
  {
    label: "API Route",
    text: "app/api/notes/route.ts returns JSON for the notes screen.",
  },
  {
    label: "Loading and Error UI",
    text: "notes/loading.tsx and notes/error.tsx teach route-level UX patterns.",
  },
  {
    label: "Reusable Components",
    text: "Navbar, NoteCard, and AddNoteForm keep the app small and easy to explain.",
  },
];

// Home is a Server Component by default.
// It is a good place to explain the demo before any client-side interactivity starts.
export default function Home() {
  return (
    <div className="space-y-8">
      <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="grid gap-8 px-6 py-8 md:grid-cols-[1.5fr_1fr] md:px-8 md:py-10">
          <div className="space-y-5">
            <span className="inline-flex rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-sky-700">
              Mini Notes Dashboard
            </span>
            <div className="space-y-3">
              <h1 className="max-w-2xl text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
                Learn the core Next.js ideas with one small app.
              </h1>
              <p className="max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
                This classroom demo shows folder-based routing, shared layout
                UI, Server Components, Client Components, API routes, loading
                states, and reusable components without adding a database or
                external services.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/notes"
                className="rounded-xl bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                Open Notes
              </Link>
              <Link
                href="/about"
                className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:text-slate-950"
              >
                Learn More
              </Link>
            </div>
          </div>

          <div className="rounded-2xl bg-slate-950 p-5 text-slate-100 shadow-lg shadow-slate-950/10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-300">
              Teaching focus
            </p>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-300">
              <li>1. Routes are folders.</li>
              <li>2. layout.tsx wraps every page.</li>
              <li>3. Server Components fetch data.</li>
              <li>4. Client Components handle interactivity.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {concepts.map((concept) => (
          <article
            key={concept.label}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sky-700">
              {concept.label}
            </p>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              {concept.text}
            </p>
          </article>
        ))}
      </section>
    </div>
  );
}
