import type { Note } from "@/lib/notes";
import { NoteCard } from "./NoteCard";

type NotesDashboardProps = {
  initialNotes: Note[];
};

export function NotesDashboardserver({
  initialNotes,
}: Readonly<NotesDashboardProps>) {
  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sky-700">
            Server Component
          </p>
          <h2 className="mt-1 text-xl font-semibold text-slate-950">
            Notes list
          </h2>
        </div>

        <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">
          {initialNotes.length} notes
        </span>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {initialNotes.map((note) => (
          <NoteCard key={note.id} note={note} />
        ))}
      </div>
    </section>
  );
}