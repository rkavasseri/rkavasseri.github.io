const tone: Partial<Record<string, string>> = {
  Active:
    "border-emerald-300 bg-emerald-100 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950 dark:text-emerald-300",
  "Pre-registered": "border-border bg-background text-muted-foreground",
  Paused: "border-dashed border-border bg-background text-muted-foreground",
  "Findings recorded": "border-border bg-muted text-muted-foreground",
  "Gate passed": "border-foreground bg-foreground text-background",
  "Gate failed": "border-foreground bg-background text-foreground line-through decoration-1",
};

export function BenchStatusChip({ status }: { status: string }) {
  return (
    <span className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-sm font-medium ${tone[status] ?? "border-border bg-muted text-muted-foreground"}`}>
      {status === "Active" ? <i className="status-pulse h-1.5 w-1.5 bg-current" aria-hidden /> : null}
      {status}
    </span>
  );
}
