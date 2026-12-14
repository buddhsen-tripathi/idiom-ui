import { ActivityHeatmap } from "../../../registry/id/activity-heatmap";

const days = Array.from({ length: 96 }, (_, i) => {
  const quiet = i % 7 > 4 || i % 13 === 0;
  return {
    date: new Date(Date.UTC(2026, 7, 3 + i)).toISOString().slice(0, 10),
    counts: {
      Commits: quiet ? 0 : (i * 17) % 23,
      Reviews: i % 7 === 6 ? 0 : (i * 3) % 8,
      Releases: i % 5 === 0 ? 2 : 0,
    },
  };
});
export default function Example() {
  return <ActivityHeatmap label="Engineering" defaultTerrain days={days} />;
}
