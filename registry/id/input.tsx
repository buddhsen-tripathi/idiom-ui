import { type ComponentPropsWithoutRef, type CSSProperties, forwardRef } from "react";
import { cn } from "../lib/utils";
import "./theme.css";

const sizes = {
  sm: "h-8 px-2 text-sm",
  md: "h-[34px] px-2.5 text-[13px]",
  lg: "h-10 rounded-[calc(var(--id-radius)+2px)] px-4 text-base",
};

export type InputProps = Omit<ComponentPropsWithoutRef<"input">, "size"> & {
  size?: keyof typeof sizes;
};

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { className, size = "md", ...props },
  ref,
) {
  return (
    <input
      ref={ref}
      className={cn(
        "w-full min-w-0 rounded-(--id-radius) border border-(--id-control) bg-(--id-field) font-(family-name:--id-font) text-(--id-fg) id-writing shadow-xs motion-safe:transition-shadow focus:border-(--id-focus) focus:ring-2 focus:ring-(--id-focus)/20 placeholder:text-(--id-muted) focus:outline-none forced-colors:focus:outline-auto aria-invalid:border-(--id-danger) aria-invalid:focus:ring-(--id-danger-bg) disabled:cursor-not-allowed disabled:opacity-50",
        sizes[size],
        className,
      )}
      {...props}
    />
  );
});

export type PixelAvatarProps = ComponentPropsWithoutRef<"div"> & { name: string };
export const PixelAvatar = forwardRef<HTMLDivElement, PixelAvatarProps>(function PixelAvatar(
  { name, className, ...props },
  ref,
) {
  let seed = 2166136261;
  for (const char of name.trim()) seed = Math.imul(seed ^ (char.codePointAt(0) ?? 0), 16777619);
  const colors = [
    "var(--id-series)",
    "color-mix(in srgb,var(--id-series) 64%,var(--id-surface))",
    "var(--id-fg)",
  ];
  return (
    <div
      ref={ref}
      aria-hidden="true"
      {...props}
      className={cn(
        "grid size-16 shrink-0 grid-cols-7 gap-[2px] rounded-[calc(var(--id-radius)+4px)] bg-(--id-subtle) p-2",
        className,
      )}
    >
      {Array.from({ length: 49 }, (_, i) => i).map((i) => {
        const bit = Math.floor(i / 7) * 4 + Math.abs(3 - (i % 7));
        const visible = name.trim() && (seed >>> bit) & 1;
        return (
          <span
            key={i}
            style={
              {
                backgroundColor: colors[((seed >>> (bit % 16)) & 15) % 3],
                "--id-delay": `${bit * 6}ms`,
              } as CSSProperties
            }
            className={cn(
              "rounded-[18%] motion-safe:transition-[scale,background-color] motion-safe:delay-(--id-delay) motion-safe:duration-300",
              !visible && "scale-0",
            )}
          />
        );
      })}
    </div>
  );
});
