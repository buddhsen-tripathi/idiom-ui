import { type ComponentPropsWithoutRef, forwardRef, type ReactNode } from "react";
import { cn } from "../lib/utils";
import "./theme.css";
import "./switch.css";

export type SwitchProps = Omit<ComponentPropsWithoutRef<"input">, "type"> & { label?: ReactNode };

export const Switch = forwardRef<HTMLInputElement, SwitchProps>(function Switch(
  { className, label, ...props },
  ref,
) {
  return (
    <label className="inline-flex items-center gap-2 font-(family-name:--id-font) text-[13px] text-(--id-fg) has-disabled:opacity-60">
      <input
        ref={ref}
        type="checkbox"
        role="switch"
        aria-checked={props.checked}
        className={cn(
          "id-toggle relative h-5 w-9 shrink-0 cursor-pointer appearance-none rounded-full bg-(--id-muted) after:absolute after:inset-y-0.5 after:start-0.5 after:size-4 after:rounded-full after:bg-white after:shadow-sm checked:bg-(--id-primary) checked:after:bg-(--id-on-primary) checked:after:translate-x-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--id-focus) rtl:checked:after:-translate-x-4 disabled:cursor-not-allowed motion-safe:transition-colors motion-safe:after:transition-[transform,translate,background-color,width] motion-safe:after:ease-[cubic-bezier(.25,.75,.25,1)] motion-safe:after:duration-300 forced-colors:appearance-auto forced-colors:after:hidden",
          className,
        )}
        {...props}
      />
      {label}
    </label>
  );
});

export const DayNightSwitch = forwardRef<HTMLInputElement, SwitchProps>(function DayNightSwitch(
  { label, className, ...props },
  ref,
) {
  return (
    <label className={cn("id-sky", className)}>
      <input
        ref={ref}
        type="checkbox"
        role="switch"
        aria-checked={props.checked}
        aria-label={label ? undefined : "Night mode"}
        {...props}
      />
      <span className="id-horizon" aria-hidden="true">
        <span className="id-twilight">
          <svg aria-hidden="true" viewBox="0 0 238 100" fill="#fff">
            {Array.from({ length: 35 }, (_, i) => i).map((i) => (
              <circle
                key={i}
                cx={7 + ((i * 73) % 222)}
                cy={4 + ((i * 37) % 54)}
                r={0.3 + (i % 4) * 0.17}
                opacity={0.5 + (i % 5) * 0.1}
              />
            ))}
            {[
              [47, 27],
              [97, 17],
              [128, 40],
              [25, 49],
            ].map(([x, y]) => (
              <path
                key={x}
                transform={`translate(${x} ${y})`}
                d="M0-4Q0 0 3 0Q0 0 0 4Q0 0-3 0Q0 0 0-4"
              />
            ))}
          </svg>
        </span>
        <svg aria-hidden="true" viewBox="0 0 238 100">
          <g className="id-clouds" fill="#fff" opacity=".87">
            <path d="M100 36a10 10 0 0 1 13-8 15 15 0 0 1 29 1 8 8 0 0 1 11 7zM166 20a7 7 0 0 1 8-5 10 10 0 0 1 19 2 5 5 0 0 1 6 3z" />
            <path
              opacity=".7"
              d="M136 45q3-7 12-5q8-13 18-1q9-1 12 6zM210 40q4-9 10-6q12-22 29 6z"
            />
          </g>
          <g className="id-range" fill="var(--far)">
            <path d="M-6 74L30 49l23 15 39-23 20 15 12-6 19 12 44-33 39 30 42-17v66H-6z" />
            <path
              d="M76 51l16-10 11 8-9-2-1 5-4-6zM164 46l23-17 21 16-17-7-2 6-6-7z"
              fill="#fff"
              opacity=".76"
            />
          </g>
          <path
            className="id-wood"
            d="M0 75Q58 45 100 70T172 61T252 51L298 31V105H0z"
            fill="var(--middle)"
          />
          <g className="id-wood" fill="var(--near)">
            <path d="M0 58Q47 53 93 79T201 76T285 56V108H0z" />
            {Array.from({ length: 58 }, (_, i) => i).map((i) => {
              const x = i * 5;
              const y = 77 - 16 * Math.cos(x / 47);
              return (
                <path
                  key={x}
                  transform={`translate(${x} ${y}) scale(${0.45 + ((i * 13) % 11) * 0.065})`}
                  d="M0-18l4 10H2l4 8H2v6h-4V0h-4l4-8h-2z"
                />
              );
            })}
          </g>
        </svg>
        <span className="id-orb">
          <svg
            aria-hidden="true"
            viewBox="0 0 80 80"
            fill="#7789b2"
            fillOpacity=".43"
            stroke="#fff"
            strokeOpacity=".36"
          >
            <circle cx="22" cy="46" r="11" />
            <circle cx="50" cy="18" r="6.5" />
            <circle cx="56" cy="56" r="8" />
            <circle cx="30" cy="21" r="3" />
            <circle cx="39" cy="63" r="3" />
          </svg>
        </span>
      </span>
      {label}
    </label>
  );
});
