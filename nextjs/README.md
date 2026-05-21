# Mini Notes Dashboard

This is a beginner-friendly Next.js App Router demo that teaches the core ideas behind a modern Next.js app.

## What each folder and file does

- `app/layout.tsx` wraps every page with shared UI like the navbar and global shell.
- `app/page.tsx` is the home page and explains the demo.
- `app/about/page.tsx` explains Server Components and Client Components.
- `app/notes/page.tsx` fetches notes on the server and renders the interactive demo.
- `app/notes/client/page.tsx` is a Client Component that demonstrates `useRouter` and `Link`.
- `app/notes/loading.tsx` shows a loading state for the notes route.
- `app/notes/error.tsx` shows an error boundary if the notes route fails.
- `app/api/notes/route.ts` is a Route Handler that returns and stores notes in memory.
- `components/Navbar.tsx` renders the shared navigation links.
- `components/NoteCard.tsx` shows one note in a reusable card.
- `components/AddNoteForm.tsx` is a Client Component that handles form state.
- `components/NotesDashboard.tsx` keeps the notes list in local client state.
- `lib/notes.ts` stores the shared note type and starter data.

## What is App Router

App Router is Next.js's folder-based routing system. A folder under `app/` becomes part of the URL, and a `page.tsx` file inside that folder creates the page.

Examples:

- `app/page.tsx` becomes `/`
- `app/about/page.tsx` becomes `/about`
- `app/notes/page.tsx` becomes `/notes`

## What is a Server Component

A Server Component runs on the server by default. It is useful for page structure and data fetching.

In this demo:

- `app/page.tsx` is a Server Component.
- `app/about/page.tsx` is a Server Component.
- `app/notes/page.tsx` fetches notes from `/api/notes` on the server.
- `app/notes/client/page.tsx` is a Client Component because it uses `useRouter`.

## What is a Client Component

A Client Component runs in the browser. It can use hooks like `useState`, handle input events, and update the UI instantly.

In this demo:

- `components/AddNoteForm.tsx` uses `useState` for form fields.
- `components/NotesDashboard.tsx` stores the notes list in local state.
- `app/notes/error.tsx` is a Client Component because error boundaries need browser-side reset behavior.
- `app/notes/client/page.tsx` is a Client Component because it needs browser navigation hooks.

## How API routes work

Route Handlers live in `app/api/.../route.ts`. They return JSON and can handle HTTP methods like `GET` and `POST`.

In this demo:

- `GET /api/notes` returns the current notes list.
- `POST /api/notes` adds a new note to the in-memory array.

This project does not use a database. The data lives in memory, so it resets when the dev server restarts.

## How to run the project

```bash
npm install
npm run dev
```

Then open the local URL shown in the terminal, usually `http://localhost:3000`.

## Suggested 30-minute teaching flow

1. Show `app/layout.tsx` and explain how shared UI wraps all routes.
2. Open `app/page.tsx` and explain how folder-based routing works.
3. Open `app/about/page.tsx` and compare Server Components with Client Components.
4. Open `app/notes/page.tsx` and explain server-side fetching from `/api/notes`.
5. Open `app/api/notes/route.ts` and show how `GET` and `POST` return JSON.
6. Open `components/AddNoteForm.tsx` and explain `useState` and form handling.
7. Open `components/NotesDashboard.tsx` and explain local state updates.
8. Open `app/notes/client/page.tsx` and compare `useRouter` with `Link`.
9. Refresh the notes page and show how loading and error states fit into the route.

## Notes for classroom use

- Keep the demo focused on the file tree and the data flow.
- Emphasize that the notes are stored only in memory.
- Point out which files are Server Components and which files start with `use client`.