import { Card } from "../../../registry/id/card";

export default function Example() {
  return (
    <Card className="w-full max-w-72">
      <div className="flex items-center justify-between gap-2">
        <strong className="font-semibold tracking-tight">API calls</strong>
        <span className="text-xs text-(--id-muted)">Last 7 days</span>
      </div>
      <p className="mt-2 text-2xl font-semibold tracking-tight">61,540</p>
      <div className="mt-3 h-1.5 rounded-full bg-(--id-highlight)">
        <div className="h-full w-[62%] rounded-full bg-(--id-series)" />
      </div>
      <p className="mt-2 text-xs text-(--id-muted)">62% of 100,000 included requests</p>
    </Card>
  );
}
