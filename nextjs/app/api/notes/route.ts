import { NextResponse } from "next/server";
import { seedNotes, type Note } from "@/lib/notes";

// Keep the notes in memory so the demo stays simple and easy to explain.
// This is not a database, so restarting the dev server resets the data.
let notes: Note[] = [...seedNotes];
let nextId = notes.length + 1;

export async function GET() {
  return NextResponse.json(notes);
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<Pick<Note, "title" | "content">>;
    const title = body.title?.trim();
    const content = body.content?.trim();

    if (!title || !content) {
      return NextResponse.json(
        { message: "Title and content are required." },
        { status: 400 },
      );
    }

    const created: Note = {
      id: nextId++,
      title,
      content,
      tag: "New note",
      createdAt: new Date().toISOString(),
    };

    notes = [created, ...notes];

    return NextResponse.json(created, { status: 201 });
  } catch {
    return NextResponse.json(
      { message: "Invalid JSON request body." },
      { status: 400 },
    );
  }
}