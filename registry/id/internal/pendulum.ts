export type Point = { x: number; y: number };

/** A rigid card on a strap. Pixels and seconds, measured from the top center of its stage. */
export type Body = Point & { angle: number; vx: number; vy: number; spin: number };

/** A pointer holding the card at `grip`, an offset from the card's center before rotation. */
export type Hold = { grip: Point; target: Point };

export const card = { width: 204, height: 276 };
export const anchor: Point = { x: 0, y: -30 };
export const strap = 92;

const gravity = 2600;
const stiffness = 1800;
const inertia = (card.width ** 2 + card.height ** 2) / 12;
const ring: Point = { x: 0, y: -card.height / 2 - 8 };
const tick = 1 / 240;

export function rest(): Body {
  const y = anchor.y + strap + gravity / stiffness - ring.y;
  return { x: 0, y, angle: 0, vx: 0, vy: 0, spin: 0 };
}

function rotate({ x, y }: Point, angle: number): Point {
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  return { x: x * cos - y * sin, y: x * sin + y * cos };
}

/** Where the strap meets the card. */
export function clip(body: Body): Point {
  const r = rotate(ring, body.angle);
  return { x: body.x + r.x, y: body.y + r.y };
}

export function gripAt(body: Body, point: Point): Point {
  return rotate({ x: point.x - body.x, y: point.y - body.y }, -body.angle);
}

/** Change momentum at a point on the card. Off-center pushes also turn it. */
export function push(body: Body, at: Point, x: number, y: number) {
  const r = rotate(at, body.angle);
  body.vx += x;
  body.vy += y;
  body.spin += (r.x * y - r.y * x) / inertia;
}

function step(body: Body, hold?: Hold) {
  body.vy += gravity * tick;

  // The strap pulls when taut and goes slack when the card is lifted.
  const r = rotate(ring, body.angle);
  const dx = body.x + r.x - anchor.x;
  const dy = body.y + r.y - anchor.y;
  const length = Math.hypot(dx, dy) || 1;
  if (length > strap) {
    const nx = dx / length;
    const ny = dy / length;
    const speed = (body.vx - body.spin * r.y) * nx + (body.vy + body.spin * r.x) * ny;
    const pull = Math.max(0, stiffness * (length - strap) + 26 * speed) * tick;
    push(body, ring, -nx * pull, -ny * pull);
  }

  if (hold) {
    const g = rotate(hold.grip, body.angle);
    const x = 620 * (hold.target.x - body.x - g.x) - 34 * (body.vx - body.spin * g.y);
    const y = 620 * (hold.target.y - body.y - g.y) - 34 * (body.vy + body.spin * g.x);
    // Cap the hand's strength so the strap holds when the pointer runs away.
    const limit = Math.min(1, 42000 / (Math.hypot(x, y) || 1));
    push(body, hold.grip, x * limit * tick, y * limit * tick);
  }

  const drag = Math.exp(-(hold ? 4 : 1) * tick);
  body.vx *= drag;
  body.vy *= drag;
  body.spin *= Math.exp(-(hold ? 6 : 1.5) * tick);
  body.x += body.vx * tick;
  body.y += body.vy * tick;
  const angle = body.angle + body.spin * tick;
  body.angle = Math.atan2(Math.sin(angle), Math.cos(angle));
}

/** Advance by whole ticks and return the unused time. */
export function advance(body: Body, seconds: number, hold?: Hold) {
  let left = seconds;
  for (; left >= tick; left -= tick) step(body, hold);
  return left;
}

export function settled(body: Body) {
  const home = rest();
  return (
    Math.hypot(body.x - home.x, body.y - home.y) < 0.25 &&
    Math.abs(body.angle) < 0.002 &&
    Math.hypot(body.vx, body.vy) < 4 &&
    Math.abs(body.spin) < 0.02
  );
}

/** The strap as a curve that sags by the length it has to spare. */
export function strapPath(body: Body) {
  const end = clip(body);
  const span = Math.hypot(end.x - anchor.x, end.y - anchor.y);
  const sag = Math.sqrt(Math.max(0, strap - span) * strap) * 0.75;
  const x = (anchor.x + end.x) / 2;
  const y = (anchor.y + end.y) / 2 + sag;
  const n = (value: number) => value.toFixed(2);
  return `M${anchor.x} ${anchor.y}Q${n(x)} ${n(y)} ${n(end.x)} ${n(end.y)}`;
}
