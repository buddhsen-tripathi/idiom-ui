import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "../lib/utils";
import "./theme.css";

export type BannerProps = ComponentPropsWithoutRef<"div"> & {
  tone?: "info" | "success" | "warning" | "danger";
  heading?: string;
};

export const Banner = forwardRef<HTMLDivElement, BannerProps>(function Banner(
  { className, tone = "info", heading, children, ...props },
  ref,
) {
  return (
    <div
      ref={ref}
      role={tone === "danger" ? "alert" : "status"}
      className={cn(
        "flex items-start gap-3 rounded-(--cf-radius) p-3 text-sm",
        tone === "warning"
          ? "bg-(--cf-warning-bg) text-(--cf-warning)"
          : tone === "danger"
            ? "bg-(--cf-danger-bg) text-(--cf-danger)"
            : tone === "success"
              ? "bg-(--cf-success-bg) text-(--cf-success)"
              : "bg-(--cf-info-bg) text-(--cf-info-fg)",
        className,
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className="inline-grid size-5 shrink-0 place-items-center rounded-full border font-bold"
      >
        {tone === "success" ? "✓" : tone === "info" ? "i" : "!"}
      </span>
      <div>
        {heading && <strong className="block">{heading}</strong>}
        {children}
      </div>
    </div>
  );
});
