import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "../lib/utils";
import "./theme.css";

export type BreadcrumbsProps = ComponentPropsWithoutRef<"nav"> & {
  items: { label: string; href?: string }[];
};

export const Breadcrumbs = forwardRef<HTMLElement, BreadcrumbsProps>(function Breadcrumbs(
  { className, items, ...props },
  ref,
) {
  return (
    <nav
      ref={ref}
      aria-label="Breadcrumbs"
      className={cn("text-sm text-(--cf-muted)", className)}
      {...props}
    >
      <ol className="flex flex-wrap items-center gap-2">
        {items.map(({ label, href }, i) => (
          <li key={href ?? label} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden="true">/</span>}
            {href ? (
              <a
                href={href}
                aria-current={i === items.length - 1 ? "page" : undefined}
                className="cf-focus hover:underline"
              >
                {label}
              </a>
            ) : (
              <span
                aria-current={i === items.length - 1 ? "page" : undefined}
                className="text-(--cf-fg)"
              >
                {label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
});
