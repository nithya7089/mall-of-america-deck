export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-950">
      <div className="flex flex-col items-center gap-4">
        <div className="h-px w-24 animate-pulse bg-gradient-to-r from-transparent via-amber-400 to-transparent" />
        <p className="text-xs uppercase tracking-[0.35em] text-zinc-500">Loading deck</p>
      </div>
    </div>
  );
}
