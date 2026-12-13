export default function ThemeExample() {
  return (
    <div className="mt-4 flex items-center justify-between gap-2 rounded-cf border border-border bg-card p-cf text-card-foreground shadow-cf">
      <div>
        <strong className="text-sm font-semibold">example.com</strong>
        <p className="text-sm text-muted-foreground">DNS records</p>
      </div>
      <span className="rounded-cf bg-success-subtle px-2 py-1 text-xs font-medium text-success">
        Active
      </span>
    </div>
  );
}
