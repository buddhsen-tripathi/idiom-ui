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
import {
  advance,
  card,
  gripAt,
  type Hold,
  type Point,
  push,
  rest,
  settled,
  strapPath,
} from "./internal/pendulum";
import "./theme.css";
import "./membership-pass.css";

export type MembershipPassProps = ComponentPropsWithoutRef<"div"> & {
  label: string;
  detail?: string;
  holder: string;
  /** Printed on the back. */
  facts?: { label: string; value: string }[];
  /** Visits already punched. */
  used: number;
  /** Visits on the pass, from 1 to 10. */
  total?: number;
  onCheckIn: () => void | Promise<void>;
  disabled?: boolean;
};

const home = rest();
const rings = Array.from({ length: 42 }, (_, i) => 4 + i * 3.6);
const bound = (value: number, low: number, high: number) => Math.max(low, Math.min(high, value));
const place = (x: number, y: number, angle: number) =>
  `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px) rotate(${angle.toFixed(4)}rad)`;
const still = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? true;

/** Hole centers, measured from the top left of the pass. */
function slots(total: number): Point[] {
  const columns = Math.min(5, total);
  const rows = Math.ceil(total / 5);
  return Array.from({ length: total }, (_, i) => ({
    x: card.width / 2 + ((i % 5) - (columns - 1) / 2) * 34,
    y: card.height - 26 - (rows - 1 - Math.floor(i / 5)) * 28,
  }));
}

/** Cut the strap slot and every used visit out of a face. */
function cut(holes: Point[], mirrored: boolean): CSSProperties {
  const maskImage = [
    `radial-gradient(ellipse 17px 4.5px at 50% 15px, transparent 94%, #000)`,
    ...holes.map(({ x, y }) => {
      const left = mirrored ? card.width - x : x;
      return `radial-gradient(circle 9px at ${left}px ${y}px, transparent 95%, #000)`;
    }),
  ].join(",");
  return { maskImage, maskComposite: "intersect" };
}

export const MembershipPass = forwardRef<HTMLDivElement, MembershipPassProps>(
  function MembershipPass(
    {
      label,
      detail,
      holder,
      facts = [],
      used,
      total = 10,
      onCheckIn,
      disabled,
      className,
      children,
      ...props
    },
    ref,
  ) {
    const count = bound(Math.floor(total) || 1, 1, 10);
    const punched = bound(Math.floor(used) || 0, 0, count);
    const left = count - punched;
    const marks = slots(count);
    const holes = marks.slice(0, punched);
    const [turned, setTurned] = useState(false);
    const [pending, setPending] = useState(false);
    const [failed, setFailed] = useState(false);

    const stage = useRef<HTMLDivElement>(null);
    const pivot = useRef<HTMLDivElement>(null);
    const swivel = useRef<HTMLDivElement>(null);
    const ribbon = useRef<SVGGElement>(null);
    const chad = useRef<HTMLSpanElement>(null);
    const body = useRef({ ...home });
    const twist = useRef({ angle: 0, speed: 0, target: 0 });
    const hold = useRef<Hold & { id: number; from: Point; moved: boolean }>(undefined);
    const frame = useRef(0);
    const previous = useRef(punched);
    const details = useRef<HTMLButtonElement>(null);
    const pressed = useRef(false);

    function draw() {
      const { x, y, angle } = body.current;
      if (pivot.current) pivot.current.style.transform = place(x, y, angle);
      if (swivel.current) {
        swivel.current.style.transform = `perspective(900px) rotateY(${twist.current.angle.toFixed(2)}deg)`;
        // The two ring patterns slide apart as the pass moves, like a security print.
        const lean = Math.sin((twist.current.angle * Math.PI) / 180) * 26;
        swivel.current.style.setProperty("--shift", `${(angle * 34 + lean).toFixed(2)}px`);
      }
      const path = strapPath(body.current);
      for (const line of ribbon.current?.children ?? []) line.setAttribute("d", path);
    }

    function wake() {
      if (still()) {
        body.current = { ...home };
        twist.current = { angle: twist.current.target, speed: 0, target: twist.current.target };
        return draw();
      }
      if (frame.current) return;
      let last = performance.now();
      let spare = 0;
      const run = (now: number) => {
        // A background tab resumes where it left off.
        const elapsed = bound((now - last) / 1000, 0, 0.05);
        last = now;
        spare = advance(
          body.current,
          spare + elapsed,
          hold.current?.moved ? hold.current : undefined,
        );
        const t = twist.current;
        const goal = t.target + bound(body.current.vx * 0.022, -14, 14);
        // Two half steps keep the swivel steady after a dropped frame.
        for (let i = 0; i < 2; i++) {
          t.speed += ((goal - t.angle) * 78 - t.speed * 11.5) * (elapsed / 2);
          t.angle += t.speed * (elapsed / 2);
        }
        const done =
          !hold.current &&
          settled(body.current) &&
          Math.abs(t.angle - t.target) < 0.2 &&
          Math.abs(t.speed) < 1;
        if (done) {
          body.current = { ...home };
          twist.current = { angle: t.target, speed: 0, target: t.target };
        }
        draw();
        frame.current = done || still() ? 0 : requestAnimationFrame(run);
        if (still() && !done) wake();
      };
      frame.current = requestAnimationFrame(run);
    }

    function turn(direction = 1) {
      twist.current.target += 180 * direction;
      setTurned(!turned);
      push(body.current, { x: 0, y: 0 }, 46 * direction, 0);
      wake();
    }

    function point(event: PointerEvent): Point {
      const box = stage.current?.getBoundingClientRect();
      if (!box) return { x: 0, y: 0 };
      return {
        x: bound(event.clientX - box.left - box.width / 2, -box.width / 2, box.width / 2),
        y: bound(event.clientY - box.top, 0, box.height),
      };
    }

    function release() {
      if (!hold.current) return;
      hold.current = undefined;
      stage.current?.removeAttribute("data-held");
      wake();
    }

    useEffect(
      () => () => {
        cancelAnimationFrame(frame.current);
        frame.current = 0;
      },
      [],
    );

    // biome-ignore lint/correctness/useExhaustiveDependencies: Only a changed count moves the pass.
    useLayoutEffect(() => {
      const mark = marks[punched - 1];
      const change = punched - previous.current;
      previous.current = punched;
      // The last visit removes the focused button.
      if (!left && pressed.current && document.activeElement === document.body)
        details.current?.focus();
      pressed.current = false;
      if (!change || still()) return;
      if (change < 0) {
        // A renewed pass drops in and catches on its strap.
        release();
        body.current = { ...home, y: home.y - 340, angle: 0.12 };
        draw();
        return wake();
      }
      if (!mark) return;
      const side = turned ? -1 : 1;
      push(
        body.current,
        { x: side * (mark.x - card.width / 2), y: mark.y - card.height / 2 },
        side * (mark.x < card.width / 2 ? 90 : -90),
        190,
      );
      twist.current.speed += side * (mark.x - card.width / 2) * 3.2;
      wake();
      const drift = mark.x < card.width / 2 ? -26 : 26;
      chad.current?.animate?.(
        [
          { transform: "none", opacity: 1, easing: "cubic-bezier(.45,0,.9,.55)" },
          { opacity: 1, offset: 0.7 },
          { transform: `translate(${drift}px, 190px) rotate3d(1, .4, .3, 620deg)`, opacity: 0 },
        ],
        { duration: 720 },
      );
    }, [punched]);

    async function checkIn() {
      if (pending || !left || disabled) return;
      pressed.current = true;
      setPending(true);
      setFailed(false);
      try {
        await onCheckIn();
      } catch {
        setFailed(true);
      } finally {
        setPending(false);
      }
    }

    const latest = marks[punched - 1];
    return (
      <div
        ref={ref}
        className={cn("id-panel id-pass gap-0 overflow-hidden p-0", className)}
        {...props}
      >
        <div ref={stage} className="id-pass-stage" data-disabled={disabled || undefined}>
          <svg className="id-pass-strap" aria-hidden="true" width="1" height="1" fill="none">
            <g ref={ribbon}>
              <path d={strapPath(home)} stroke="var(--strap-edge)" strokeWidth="17" />
              <path d={strapPath(home)} stroke="var(--strap)" strokeWidth="14.5" />
              <path
                d={strapPath(home)}
                stroke="var(--strap-thread)"
                strokeWidth="1.5"
                strokeDasharray="5 4"
              />
            </g>
          </svg>
          <div
            ref={pivot}
            className="id-pass-pivot"
            style={{ transform: place(home.x, home.y, home.angle) }}
            onPointerDown={(event) => {
              if (disabled || event.button !== 0 || !event.isPrimary) return;
              event.currentTarget.setPointerCapture(event.pointerId);
              const from = point(event);
              hold.current = {
                id: event.pointerId,
                from,
                target: from,
                grip: gripAt(body.current, from),
                moved: false,
              };
            }}
            onPointerMove={(event) => {
              const held = hold.current;
              if (held?.id !== event.pointerId) return;
              held.target = point(event);
              const distance = Math.hypot(held.target.x - held.from.x, held.target.y - held.from.y);
              if (held.moved || distance < 5) return;
              held.moved = true;
              held.grip = gripAt(body.current, held.from);
              if (!still()) stage.current?.setAttribute("data-held", "");
              wake();
            }}
            onPointerUp={(event) => {
              const held = hold.current;
              if (held?.id !== event.pointerId) return;
              release();
              if (!held.moved) turn(held.grip.x < 0 ? -1 : 1);
            }}
            onPointerCancel={release}
            onLostPointerCapture={release}
          >
            <div
              ref={swivel}
              className="id-pass-swivel"
              style={{ transform: "perspective(900px) rotateY(0deg)" }}
            >
              <div className="id-pass-face" style={cut(holes, false)} inert={turned}>
                <svg
                  aria-hidden="true"
                  className="id-pass-print"
                  viewBox="0 0 188 120"
                  preserveAspectRatio="xMidYMid slice"
                  fill="none"
                >
                  <g>
                    {rings.map((r) => (
                      <circle key={r} cx="88" cy="132" r={r} />
                    ))}
                  </g>
                  <g className="id-pass-ghost">
                    {rings.map((r) => (
                      <circle key={r} cx="100" cy="132" r={r} />
                    ))}
                  </g>
                </svg>
                <div className="px-3 pt-2.5">
                  <strong className="block truncate text-[17px] leading-tight font-semibold tracking-tight">
                    {label}
                  </strong>
                  <span className="id-note block truncate">{holder}</span>
                </div>
                {marks.map(({ x, y }, i) => (
                  <span
                    key={x + y * card.width}
                    aria-hidden="true"
                    className="id-pass-slot"
                    data-next={i === punched || undefined}
                    style={{ left: x, top: y }}
                  />
                ))}
              </div>
              <div className="id-pass-face id-pass-back" style={cut(holes, true)} inert={!turned}>
                <strong className="block truncate text-[13px] font-semibold">{label}</strong>
                {detail && <span className="id-note block">{detail}</span>}
                <dl className="mt-3 grid gap-2">
                  {facts.map((fact) => (
                    <div key={fact.label} className="border-t border-(--id-line) pt-1.5">
                      <dt className="text-[11px] text-(--id-muted)">{fact.label}</dt>
                      <dd className="truncate text-[13px] font-medium">{fact.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
            <svg className="id-pass-clip" aria-hidden="true" viewBox="0 0 28 40" fill="none">
              <path
                d="M14 10v23"
                stroke="var(--metal-edge)"
                strokeWidth="7"
                strokeLinecap="round"
              />
              <path d="M14 10v23" stroke="var(--metal)" strokeWidth="5" strokeLinecap="round" />
              <circle cx="14" cy="21" r="1.25" fill="var(--metal-edge)" />
              <rect
                x="4"
                y="2"
                width="20"
                height="10"
                rx="2.5"
                fill="var(--metal)"
                stroke="var(--metal-edge)"
              />
              <path d="M7.5 5h13" stroke="var(--metal-shine)" strokeWidth="1.5" />
            </svg>
            {latest && (
              <span
                aria-hidden="true"
                className="id-pass-chad"
                style={{ left: turned ? card.width - latest.x : latest.x, top: latest.y }}
              >
                <span ref={chad} />
              </span>
            )}
          </div>
        </div>
        <div className="@container grid gap-2 border-t border-(--id-line) px-4 py-3">
          <div className="id-row">
            <span
              className="mr-auto @max-[250px]:w-full text-[13px] font-medium tabular-nums"
              role="status"
            >
              {pending ? (
                "Checking in…"
              ) : left ? (
                <>
                  {left} <span className="sr-only">of {count}</span>{" "}
                  {left === 1 ? "visit" : "visits"} left
                </>
              ) : (
                "All visits used"
              )}
            </span>
            <button
              ref={details}
              type="button"
              className="id-action @max-[250px]:flex-1"
              aria-pressed={turned}
              disabled={disabled}
              onClick={() => turn()}
            >
              Details
            </button>
            {left ? (
              <Button
                className="h-8 @max-[250px]:flex-1"
                aria-busy={pending}
                aria-disabled={pending}
                disabled={disabled}
                onClick={checkIn}
              >
                {failed ? "Retry" : "Check in"}
              </Button>
            ) : (
              children
            )}
          </div>
          {failed && <p role="alert">Could not check in. Try again.</p>}
        </div>
      </div>
    );
  },
);
