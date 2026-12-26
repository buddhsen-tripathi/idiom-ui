"use client";
import {
  type ComponentPropsWithoutRef,
  type CSSProperties,
  forwardRef,
  type PointerEvent,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { cn } from "../lib/utils";
import { Button } from "./button";
import { CheckIcon } from "./icons/check";
import "./theme.css";
import "./bill-split.css";

export type BillPerson = { id: string; name: string };
/** `price` is in the currency's smallest unit, such as cents. `shared` lists person ids. */
export type BillItem = { id: string; name: string; price: number; shared: string[] };

export type BillSplitProps = ComponentPropsWithoutRef<"div"> & {
  label: string;
  detail?: string;
  people: BillPerson[];
  /** The person who paid. Their share stays on the receipt. */
  payer: string;
  items: BillItem[];
  onItemsChange: (items: BillItem[]) => void;
  /** People whose stub is torn off. */
  requested: string[];
  onRequestedChange: (ids: string[]) => void;
  currency?: string;
  disabled?: boolean;
};

/** Split each item to the cent. Leftover cents rotate so one person doesn't collect them all. */
export function splitBill(items: BillItem[], people: BillPerson[]) {
  const owed: Record<string, number> = Object.fromEntries(people.map(({ id }) => [id, 0]));
  let unclaimed = 0;
  for (const [index, { price, shared }] of items.entries()) {
    const ids = people.map(({ id }) => id).filter((id) => shared.includes(id));
    if (!ids.length) unclaimed += price;
    const each = Math.floor(price / ids.length);
    const extra = price % ids.length;
    for (const [i, id] of ids.entries())
      owed[id] = (owed[id] ?? 0) + each + ((i + index) % ids.length < extra ? 1 : 0);
  }
  return { owed, unclaimed };
}

type Pose = { x: number; y: number; angle: number };
type Stub = {
  pose: Pose;
  speed: Pose;
  /** When an automatic tear starts, so several stubs go one after another. */
  start: number;
  hover: boolean;
};
type Hold = { id: string; pointer: number; x: number; y: number; dx: number; dy: number } & {
  hinge: number;
  moved: boolean;
  loose: boolean;
  from: Pose;
};

const axes = ["x", "y", "angle"] as const;
const flat: Pose = { x: 0, y: 0, angle: 0 };
const tilts = [-2.4, 1.7, -1.3, 2.1];
const peel = 150;
const tear = 44;
const still = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? true;

/** How long a chip falls before the total it lands on starts to count. */
const fall = 420;

function Amount({ value, format }: { value: number; format: (value: number) => string }) {
  const [shown, setShown] = useState(value);
  const at = useRef(value);
  useEffect(() => {
    const from = at.current;
    if (from === value) return;
    if (still()) {
      at.current = value;
      setShown(value);
      return;
    }
    const start = performance.now() + (value > from ? fall : 0);
    let frame = requestAnimationFrame(function count(now) {
      const time = Math.max(0, Math.min(1, (now - start) / 380));
      at.current = Math.round(from + (value - from) * (1 - (1 - time) ** 3));
      setShown(at.current);
      if (time < 1) frame = requestAnimationFrame(count);
    });
    return () => cancelAnimationFrame(frame);
  }, [value]);
  return <strong>{format(shown)}</strong>;
}

/** Swing the stub open from one corner. A positive hinge keeps the right corner attached. */
function open(angle: number, half: number, hinge: number): Pose {
  return { x: 0, y: half * Math.sin((angle * Math.PI) / 180), angle: angle * -hinge };
}

export const BillSplit = forwardRef<HTMLDivElement, BillSplitProps>(function BillSplit(
  {
    label,
    detail,
    people,
    payer,
    items,
    onItemsChange,
    requested,
    onRequestedChange,
    currency = "USD",
    disabled,
    className,
    ...props
  },
  ref,
) {
  const number = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
  });
  const unit = 10 ** (number.resolvedOptions().maximumFractionDigits ?? 2);
  const money = (value: number) => number.format(value / unit);
  const { owed, unclaimed } = splitBill(items, people);
  const guests = people.filter(({ id }) => id !== payer);
  const waiting = guests.filter(({ id }) => !requested.includes(id));
  const locked = disabled || unclaimed > 0;

  const nodes = useRef(new Map<string, HTMLButtonElement>());
  const stubs = useRef(new Map<string, Stub>());
  const hold = useRef<Hold>(undefined);
  const frame = useRef(0);
  const torn = useRef(requested);
  const dragged = useRef(false);
  const chips = useRef<HTMLSpanElement>(null);
  const ownShare = useRef<HTMLSpanElement>(null);
  const rows = useRef(new Map<string, HTMLElement>());
  const before = useRef(items);

  function stub(id: string) {
    let value = stubs.current.get(id);
    if (!value) {
      value = { pose: { ...flat }, speed: { ...flat }, start: 0, hover: false };
      stubs.current.set(id, value);
    }
    return value;
  }

  function target(id: string, now: number): Pose {
    const held = hold.current;
    const index = guests.findIndex((guest) => guest.id === id);
    const half = (nodes.current.get(id)?.offsetWidth ?? 0) / 2;
    if (held?.id === id && held.moved) {
      if (held.loose)
        return {
          x: held.from.x + held.dx,
          y: held.from.y + held.dy,
          angle: Math.max(-16, Math.min(16, held.dx * 0.12)),
        };
      return open(Math.max(0, held.dy) * 0.3, half, held.hinge);
    }
    const { start, hover } = stub(id);
    if (!torn.current.includes(id) || now < start) return hover ? open(2.2, half, 1) : flat;
    if (now < start + peel) return open(15, half, 1);
    const spread = index - (guests.length - 1) / 2;
    return { x: spread * 7, y: 24 + (index % 2) * 5, angle: tilts[index % tilts.length] ?? 0 };
  }

  function draw(id: string) {
    const node = nodes.current.get(id);
    const { x, y, angle } = stub(id).pose;
    if (node)
      node.style.transform = `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px) rotate(${angle.toFixed(3)}deg)`;
  }

  // The running loop reads the newest render through this ref.
  const step = useRef<(now: number, elapsed: number) => boolean>(() => true);
  step.current = (now, elapsed) => {
    let done = true;
    for (const { id } of guests) {
      const value = stub(id);
      const goal = target(id, now);
      const held = hold.current?.id === id;
      const [stiffness, damping] = held ? [900, 50] : [300, 23];
      for (let i = 0; i < 4; i++)
        for (const axis of axes) {
          const pull = (goal[axis] - value.pose[axis]) * stiffness - value.speed[axis] * damping;
          value.speed[axis] += (pull * elapsed) / 4;
          value.pose[axis] += (value.speed[axis] * elapsed) / 4;
        }
      const settled = axes.every(
        (axis) => Math.abs(goal[axis] - value.pose[axis]) < 0.05 && Math.abs(value.speed[axis]) < 1,
      );
      if (settled) value.pose = { ...goal };
      if (!settled || held || now < value.start + peel) done = false;
      draw(id);
    }
    return done;
  };

  function wake() {
    if (still()) {
      for (const { id } of guests) {
        const value = stub(id);
        value.start = 0;
        value.hover = false;
        value.speed = { ...flat };
        value.pose = { ...target(id, Number.POSITIVE_INFINITY) };
        draw(id);
      }
      return;
    }
    if (frame.current) return;
    let last = performance.now();
    const run = (now: number) => {
      const elapsed = Math.max(0, Math.min(0.032, (now - last) / 1000));
      last = now;
      frame.current = step.current(now, elapsed) ? 0 : requestAnimationFrame(run);
    };
    frame.current = requestAnimationFrame(run);
  }

  useEffect(
    () => () => {
      cancelAnimationFrame(frame.current);
      frame.current = 0;
    },
    [],
  );

  // biome-ignore lint/correctness/useExhaustiveDependencies: Stubs move when the list changes.
  useLayoutEffect(() => {
    const now = performance.now();
    let order = 0;
    for (const { id } of guests) {
      if (!requested.includes(id) || torn.current.includes(id)) continue;
      const value = stub(id);
      // A stub pulled off by hand is already loose.
      value.start = value.pose.y > tear / 2 ? now - peel : now + order++ * 110;
    }
    torn.current = requested;
    wake();
  }, [requested.join("\n"), guests.length]);

  // Drop a chip from each changed dish to everyone who now owes more for it.
  // biome-ignore lint/correctness/useExhaustiveDependencies: Only a new list of items moves money.
  useLayoutEffect(() => {
    const old = new Map(before.current.map((item) => [item.id, item.shared]));
    before.current = items;
    const layer = chips.current;
    const root = layer?.parentElement?.getBoundingClientRect();
    if (!layer?.animate || !root || still()) return;
    for (const { id, shared } of items) {
      const last = old.get(id);
      if (!last) continue;
      for (const [i, person] of people.entries()) {
        const more = !last.includes(person.id) || last.length > shared.length;
        if (!shared.includes(person.id) || !more) continue;
        const from = rows.current.get(id)?.children[i]?.getBoundingClientRect();
        const stub = nodes.current.get(person.id);
        const name = stub?.querySelector<HTMLElement>(".id-bill-name") ?? ownShare.current;
        const badge = name?.querySelector<HTMLElement>(".id-bill-badge");
        if (!from || !name || !badge) continue;
        // Aim for where the stub rests, since it may still be moving back.
        const end = stub
          ? {
              x: stub.offsetLeft + name.offsetLeft + badge.offsetWidth / 2,
              y: stub.offsetTop + name.offsetTop + name.offsetHeight / 2,
            }
          : {
              x: name.offsetLeft + badge.offsetWidth / 2,
              y: name.offsetTop + name.offsetHeight / 2,
            };
        const x = from.left + from.width / 2 - root.left;
        const y = from.top + from.height / 2 - root.top;
        const chip = document.createElement("i");
        chip.style.setProperty("--turn", `${(i * 360) / people.length}`);
        layer.append(chip);
        // A small toss up, then gravity.
        const path = Array.from({ length: 16 }, (_, step) => {
          const time = step / 15;
          const drop = 1.35 * time ** 2 - 0.35 * time;
          return {
            transform: `translate(${x + (end.x - x) * time}px, ${y + (end.y - y) * drop}px)`,
          };
        });
        chip.animate(path, { duration: fall, fill: "forwards" }).onfinish = () => {
          chip.remove();
          badge.animate([{ scale: 1 }, { scale: 1.35, offset: 0.3 }, { scale: 1 }], {
            duration: 260,
            easing: "ease-out",
          });
        };
      }
    }
  }, [items]);

  function share(item: BillItem, id: string) {
    const shared = item.shared.includes(id)
      ? item.shared.filter((other) => other !== id)
      : [...item.shared, id];
    const next = items.map((other) => (other === item ? { ...item, shared } : other));
    onItemsChange(next);
    // A changed amount needs a new request, so that stub rejoins the receipt.
    const after = splitBill(next, people);
    const kept = requested.filter((person) => after.owed[person] === owed[person]);
    if (kept.length !== requested.length) onRequestedChange(kept);
  }

  function toggle(id: string) {
    onRequestedChange(
      requested.includes(id) ? requested.filter((other) => other !== id) : [...requested, id],
    );
  }

  function move(event: PointerEvent, id: string) {
    const held = hold.current;
    if (held?.pointer !== event.pointerId) return;
    held.dx = event.clientX - held.x;
    held.dy = event.clientY - held.y;
    if (!held.moved && Math.hypot(held.dx, held.dy) < 5) return;
    held.moved = true;
    if (!held.loose && held.dy > tear) held.loose = true;
    if (!still()) nodes.current.get(id)?.setAttribute("data-held", "");
    wake();
  }

  function release(id: string, cancelled = false) {
    const held = hold.current;
    if (held?.id !== id) return;
    hold.current = undefined;
    nodes.current.get(id)?.removeAttribute("data-held");
    dragged.current = held.moved;
    // Keep a drag from also counting as a click.
    setTimeout(() => {
      dragged.current = false;
    });
    if (held.moved && !cancelled) {
      const attached = !requested.includes(id);
      const home = held.from.y + held.dy < 10 && Math.abs(held.from.x + held.dx) < 40;
      if (attached ? held.loose && !home : home) toggle(id);
    }
    wake();
  }

  // Turn the theme accent so each person keeps one color in every theme.
  const hue = (i: number) => ({ "--turn": (i * 360) / people.length }) as CSSProperties;
  const badge = (id: string) => {
    const i = people.findIndex((person) => person.id === id);
    return (
      <span
        className="id-bill-badge"
        style={hue(i)}
        data-initial={people[i]?.name[0]}
        aria-hidden="true"
      />
    );
  };

  return (
    <div ref={ref} className={cn("id-bill", className)} {...props}>
      <div className="id-bill-paper">
        <div className="id-bill-head">
          <div className="min-w-0">
            <strong>{label}</strong>
            {detail && <span className="id-note block">{detail}</span>}
          </div>
          <span className="tabular-nums">
            {money(items.reduce((sum, { price }) => sum + price, 0))}
          </span>
        </div>
        <ul className="id-bill-items">
          {items.map((item) => (
            <li key={item.id} data-open={!item.shared.length || undefined}>
              <span className="min-w-0 flex-1">{item.name}</span>
              {/* biome-ignore lint/a11y/useSemanticElements: A fieldset cannot sit in this row layout. */}
              <span
                ref={(node) => {
                  if (node) rows.current.set(item.id, node);
                  else rows.current.delete(item.id);
                }}
                role="group"
                aria-label={`Who shared ${item.name}`}
                className="flex gap-0.5"
              >
                {people.map(({ id, name }, i) => (
                  <button
                    key={id}
                    type="button"
                    className="id-bill-person"
                    style={hue(i)}
                    title={name}
                    aria-label={name}
                    aria-pressed={item.shared.includes(id)}
                    disabled={disabled}
                    onClick={() => share(item, id)}
                  >
                    <span className="id-bill-badge">{name[0]}</span>
                  </button>
                ))}
              </span>
              <span className="id-bill-price">{money(item.price)}</span>
            </li>
          ))}
        </ul>
        <div className="id-bill-foot">
          <div role="status" className="min-w-0 flex-1">
            {unclaimed > 0 ? (
              <>
                <span className="id-note block">Not claimed yet</span>
                <strong className="text-(--id-warning)">{money(unclaimed)}</strong>
              </>
            ) : (
              <>
                <span ref={ownShare} className="id-bill-name">
                  {badge(payer)}
                  Your share
                </span>
                {/* Announce the final amount once instead of every number on the way. */}
                <span aria-hidden="true">
                  <Amount value={owed[payer] ?? 0} format={money} />
                </span>
                <span className="sr-only">{money(owed[payer] ?? 0)}</span>
              </>
            )}
          </div>
          <Button
            variant={waiting.length ? "primary" : "secondary"}
            disabled={locked || !guests.length}
            onClick={() => onRequestedChange(waiting.length ? guests.map(({ id }) => id) : [])}
          >
            {waiting.length
              ? `Request ${money(waiting.reduce((sum, { id }) => sum + (owed[id] ?? 0), 0))}`
              : "Undo"}
          </Button>
        </div>
      </div>
      <div className="id-bill-stubs">
        {guests.map(({ id, name }) => {
          const off = requested.includes(id);
          return (
            <button
              key={id}
              ref={(node) => {
                if (node) nodes.current.set(id, node);
                else nodes.current.delete(id);
              }}
              type="button"
              className="id-bill-stub"
              aria-pressed={off}
              aria-label={`${name} ${money(owed[id] ?? 0)}, request`}
              disabled={locked}
              onClick={(event) => {
                if (event.detail && dragged.current) return;
                toggle(id);
              }}
              onPointerEnter={(event) => {
                if (event.pointerType === "touch") return;
                stub(id).hover = true;
                wake();
              }}
              onPointerLeave={() => {
                stub(id).hover = false;
                wake();
              }}
              onPointerDown={(event) => {
                if (event.button !== 0 || !event.isPrimary) return;
                event.currentTarget.setPointerCapture?.(event.pointerId);
                const box = event.currentTarget.getBoundingClientRect();
                hold.current = {
                  id,
                  pointer: event.pointerId,
                  x: event.clientX,
                  y: event.clientY,
                  dx: 0,
                  dy: 0,
                  hinge: event.clientX < box.left + box.width / 2 ? 1 : -1,
                  moved: false,
                  loose: off,
                  from: { ...stub(id).pose },
                };
              }}
              onPointerMove={(event) => move(event, id)}
              onPointerUp={() => release(id)}
              onPointerCancel={() => release(id, true)}
              onLostPointerCapture={() => release(id, true)}
            >
              <span className="id-bill-name">
                {off ? <CheckIcon size={15} strokeWidth={2.25} motion="off" /> : badge(id)}
                <span className="truncate">{name}</span>
              </span>
              <Amount value={owed[id] ?? 0} format={money} />
            </button>
          );
        })}
      </div>
      <span ref={chips} className="id-bill-chips" aria-hidden="true" />
    </div>
  );
});
