import { ParticleChart } from "../../../registry/id/particle-chart";

const events: Record<number, string> = {
  13: "Version 2.4 deployed",
  20: "Index added",
  26: "Cache enabled",
};
const points = [
  342, 354, 348, 368, 360, 381, 375, 352, 361, 339, 346, 366, 371, 324, 302, 314, 290, 286, 304,
  267, 248, 261, 240, 231, 244, 219, 195, 208, 197, 184,
].map((value, i) => ({ label: `Oct ${i + 1}`, value, event: events[i + 1] }));

export default function Example() {
  return (
    <ParticleChart
      label="API latency"
      detail="Production · P95"
      unit="ms"
      points={points}
      focusFrom={12}
      focusLabel="Since deploy"
    />
  );
}
