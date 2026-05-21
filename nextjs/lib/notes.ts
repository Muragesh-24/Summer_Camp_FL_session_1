// Shared data types keep the example simple and consistent across the app.
export type Note = {
  id: number;
  title: string;
  content: string;
  tag: string;
  createdAt: string;
};

export const seedNotes: Note[] = [
  {
    id: 1,
    title: "App Router maps folders to routes",
    content:
      "The app/about/page.tsx file becomes the /about route automatically.",
    tag: "Routing",
    createdAt: "2026-05-16T09:00:00.000Z",
  },
  {
    id: 2,
    title: "Server Components can fetch data early",
    content:
      "The notes page loads JSON from the local API route before the browser gets the page.",
    tag: "Server Component",
    createdAt: "2026-05-16T09:10:00.000Z",
  },
  {
    id: 3,
    title: "Client Components handle interactivity",
    content:
      "The AddNoteForm uses useState so students can see form state in action.",
    tag: "Client Component",
    createdAt: "2026-05-16T09:20:00.000Z",
  },
];