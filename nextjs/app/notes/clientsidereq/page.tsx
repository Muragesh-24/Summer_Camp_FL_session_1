"use client";

import { useEffect, useState } from "react";
import type { Note } from "@/lib/notes";

export default function ClientNotesPage() {
  const [notes, setNotes] = useState<Note[]>([]);

  useEffect(() => {
    async function loadNotes() {
      const res = await fetch("/api/notes");
      const data = await res.json();

      console.log("Client fetched notes:", data);
      setNotes(data);
    }

    loadNotes();
  }, []);

  return (
    <div>
      <h1>Client-side notes</h1>

      {notes.map((note) => (
        <p key={note.id}>{note.title}</p>
      ))}
    </div>
  );
}