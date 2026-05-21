import { headers } from "next/headers";
import Link from "next/link";
import { NotesDashboard } from "@/components/NotesDashboard";
import type { Note } from "@/lib/notes";
import { Server } from "http";
import { NotesDashboardserver } from "@/components/Serverside";

export const dynamic = "force-dynamic";

// This page is a Server Component.
// It fetches notes from the local API route before sending HTML to the browser.
async function loadNotes(): Promise<Note[]> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("host");

  if (!host) {
    throw new Error("Could not determine the current host.");
  }

  const protocol = process.env.NODE_ENV === "development" ? "http" : "https";
  const response = await fetch(`${protocol}://${host}/api/notes`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Failed to load notes from the API route.");
  }

  return response.json();
}

export default async function NotesPage() {
  const notes = await loadNotes();

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sky-700">
          Notes route
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
          Notes fetched from /api/notes.
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600">
          This page demonstrates server-side fetching. The interactive form
          below is a Client Component, but the initial data comes from a Server
          Component before the page renders.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/notes/client"
            className="rounded-xl bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            Open client-side notes demo
          </Link>
          <Link
            href="/about"
            className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:text-slate-950"
          >
            Review Server vs Client Components
          </Link>
        </div>
      </section>

      <NotesDashboard initialNotes={notes} />
      <NotesDashboardserver initialNotes={notes} />
    </div>
  );
}