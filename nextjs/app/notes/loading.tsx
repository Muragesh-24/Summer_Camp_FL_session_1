// loading.tsx shows a route-level loading state while the notes page is being prepared.
export default function NotesLoading() {
  return (
    <div className="space-y-4">
      <div className="h-32 animate-pulse rounded-3xl border border-slate-200 bg-white/80" />
      <div className="grid gap-4 lg:grid-cols-[1fr_2fr]">
        <div className="h-72 animate-pulse rounded-3xl border border-slate-200 bg-white/80" />
        <div className="h-72 animate-pulse rounded-3xl border border-slate-200 bg-white/80" />
      </div>
    </div>
  );
}