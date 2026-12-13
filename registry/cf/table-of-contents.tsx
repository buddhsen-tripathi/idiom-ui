import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "../lib/utils";
import "./theme.css";

export type TableOfContentsProps = ComponentPropsWithoutRef<"nav"> & {
  heading?: string;
  links: { label: string; href: string }[];
  current?: string;
};

export const TableOfContents = forwardRef<HTMLElement, TableOfContentsProps>(
  function TableOfContents({ className, heading = "On this page", links, current, ...props }, ref) {
    return (
      <nav
        ref={ref}
        aria-label={heading}
        className={cn(
          "border-l border-(--cf-line) pl-3 min-w-44 text-sm text-(--cf-fg)",
          className,
        )}
        {...props}
      >
        <strong className="mb-1 block px-2 py-1 text-xs text-(--cf-muted)">{heading}</strong>
        <ul>
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                aria-current={current === link.href ? "location" : undefined}
                className="cf-focus block rounded px-2 py-1.5 hover:bg-(--cf-subtle) aria-[current]:bg-(--cf-info-bg) aria-[current]:text-(--cf-link)"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    );
  },
);
