import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "../lib/utils";
import "./theme.css";

export type SankeyChartProps = ComponentPropsWithoutRef<"figure"> & {
  label: string;
  links: { from: string; to: string; value: number }[];
};

export const SankeyChart = forwardRef<HTMLElement, SankeyChartProps>(function SankeyChart(
  { className, label, links, ...props },
  ref,
) {
  const positive = links.filter((link) => link.value > 0);
  const total = positive.reduce((sum, link) => sum + link.value, 0);
  const height =
    120 +
    Math.max(new Set(positive.map((l) => l.from)).size, new Set(positive.map((l) => l.to)).size) *
      18;
  function column(key: "from" | "to") {
    let cursor = 8;
    const nodes = new Map<string, { start: number; cursor: number; size: number }>();
    for (const name of new Set(positive.map((link) => link[key]))) {
      const size =
        (positive.filter((link) => link[key] === name).reduce((sum, link) => sum + link.value, 0) *
          120) /
        total;
      nodes.set(name, { start: cursor, cursor, size });
      cursor += size + 18;
    }
    return nodes;
  }
  const start = column("from"),
    end = column("to");
  return (
    <figure ref={ref} className={cn("cf-panel p-3", className)} {...props}>
      <figcaption className="mb-2 font-medium">{label}</figcaption>
      {total ? (
        <svg aria-hidden="true" className="w-full" viewBox={`0 0 340 ${height}`}>
          {positive.map((link) => {
            const a = start.get(link.from),
              b = end.get(link.to);
            if (!a || !b) return null;
            const width = (link.value * 120) / total,
              y = a.cursor + width / 2,
              z = b.cursor + width / 2;
            a.cursor += width;
            b.cursor += width;
            return (
              <path
                key={`${link.from}-${link.to}-${y}`}
                d={`M82 ${y} C175 ${y} 165 ${z} 258 ${z}`}
                fill="none"
                stroke="var(--cf-primary)"
                strokeOpacity=".38"
                strokeWidth={width}
              >
                <title>{`${link.from} → ${link.to}: ${link.value}`}</title>
              </path>
            );
          })}
          {[start, end].map((col) =>
            Array.from(col, ([key, node]) => (
              <g key={key}>
                <rect
                  x={col === start ? 76 : 258}
                  y={node.start}
                  width="6"
                  height={node.size}
                  fill="var(--cf-primary)"
                />
                <text
                  x={col === start ? 70 : 270}
                  textAnchor={col === start ? "end" : "start"}
                  y={node.start + node.size / 2 + 4}
                  fontSize="12"
                  fill="var(--cf-fg)"
                >
                  {key}
                </text>
              </g>
            )),
          )}
        </svg>
      ) : (
        <p>No data</p>
      )}
      <ul className="sr-only">
        {positive.map((link) => (
          <li key={JSON.stringify(link)}>
            {link.from} to {link.to}: {link.value}
          </li>
        ))}
      </ul>
    </figure>
  );
});
