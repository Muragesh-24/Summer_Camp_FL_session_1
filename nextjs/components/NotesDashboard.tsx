"use client";

import { useState } from "react";
import type { Note } from "@/lib/notes";
import { AddNoteForm } from "./AddNoteForm";
import { NoteCard } from "./NoteCard";

type NotesDashboardProps = {
  initialNotes: Note[];
};

// This component keeps the notes list in local browser state.
// When a new note is created, the UI updates immediately without any database.
export function NotesDashboard({
  initialNotes,
}: Readonly<NotesDashboardProps>) {
 


  
  const [notes, setNotes] = useState(initialNotes);

  function handleNoteCreated(note: Note) {
    setNotes((currentNotes) => [note, ...currentNotes]);
  }

  return (
    <section className="grid gap-4 lg:grid-cols-[360px_1fr]">
      <AddNoteForm onCreated={handleNoteCreated} />

      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sky-700">
              Server-fetched data
            </p>
            <h2 className="mt-1 text-xl font-semibold text-slate-950">
              Notes list
            </h2>
          </div>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">
            {notes.length} notes
          </span>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {notes.map((note) => (
            <NoteCard key={note.id} note={note} />
          ))}
        </div>
      </div>
    </section>
  );
}