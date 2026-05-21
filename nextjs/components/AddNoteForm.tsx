"use client";

import { type FormEvent, useState } from "react";
import type { Note } from "@/lib/notes";

type AddNoteFormProps = {
  onCreated: (note: Note) => void;
};

// This Client Component shows useState and form handling in the browser.
export function AddNoteForm({ onCreated }: Readonly<AddNoteFormProps>) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedTitle = title.trim();
    const trimmedContent = content.trim();

    if (!trimmedTitle || !trimmedContent) {
      return;
    }

    setIsSaving(true);

    try {
      const response = await fetch("/api/notes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: trimmedTitle,
          content: trimmedContent,
        }),
      });

      if (!response.ok) {
        throw new Error("The note could not be saved.");
      }

      const createdNote = (await response.json()) as Note;

      onCreated(createdNote);
      setTitle("");
      setContent("");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-slate-200 bg-slate-950 p-5 text-slate-50 shadow-sm"
    >
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sky-300">
            Client Component
          </p>
          <h2 className="mt-2 text-xl font-semibold">Add a note</h2>
        </div>
        <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-slate-200">
          useState
        </span>
      </div>

      <div className="mt-5 space-y-4">
        <label className="block space-y-2 text-sm font-medium text-slate-200">
          <span>Title</span>
          <input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Example: Review App Router"
            className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-slate-50 outline-none ring-0 placeholder:text-slate-500 focus:border-sky-400"
          />
        </label>

        <label className="block space-y-2 text-sm font-medium text-slate-200">
          <span>Content</span>
          <textarea
            value={content}
            onChange={(event) => setContent(event.target.value)}
            placeholder="Write a short teaching note or class reminder."
            rows={4}
            className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-slate-50 outline-none placeholder:text-slate-500 focus:border-sky-400"
          />
        </label>
      </div>

      <button
        type="submit"
        disabled={isSaving}
        className="mt-5 inline-flex items-center rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isSaving ? "Saving..." : "Save note"}
      </button>
    </form>
  );
}