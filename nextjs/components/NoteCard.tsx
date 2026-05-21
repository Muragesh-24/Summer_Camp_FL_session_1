import type { Note } from "@/lib/notes";

// NoteCard is a reusable presentation component for a single note.
export function NoteCard({ note }: Readonly<{ note: Note }>) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="inline-flex rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-700">
          {note.tag}
        </span>
        <time className="text-xs text-slate-500">
          {new Date(note.createdAt).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          })}
        </time>
      </div>

      <h3 className="mt-4 text-lg font-semibold text-slate-950">
        {note.title}
      </h3>
      <p className="mt-2 text-sm leading-6 text-slate-600">{note.content}</p>
    </article>
  );
}